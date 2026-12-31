import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// Simulations drawn from the maintained SwiftUI/Material/Merlin screen structure.
// Data is fictional. Only public UI labels and drawing primitives belong here.
const out = fileURLToPath(new URL('../docs/public/illustrations/', import.meta.url))
let english, points
const translations = JSON.parse(readFileSync(new URL('./illustrations.en.json', import.meta.url), 'utf8'))
let drawingUI = false
let currentScene
const isLuCI = scene => scene.client === 'oixclash' && scene.id.startsWith('openwrt-')
const isMerlin = scene => scene.client === 'oixclash' && !isLuCI(scene)
const isPhoneScene = scene => ['oixflow','shadowrocket'].includes(scene?.client) || ['android','android-vpn','android-dns','android-quick'].includes(scene?.id)
const hasChinese = s => /[\u4e00-\u9fff]/.test(s)
function ui(s) {
 const value = String(s)
 if (!english || !drawingUI || !hasChinese(value)) return value
 const key = `${currentScene.client}-${currentScene.id}`
 const translated = translations.overrides[key]?.[value] ?? translations.ui[currentScene.client]?.[value]
 if (!translated) throw new Error(`Missing English UI text in ${key}: ${value}`)
 return translated
}
function textWidth(s, size) { return [...String(s)].reduce((w,c) => w + (hasChinese(c) ? 1 : /[MW@]/.test(c) ? .85 : /[il.,:;'!| ]/.test(c) ? .3 : .57) * size, 0) }
const E = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const R = (x,y,w,h,c='#fff',r=12,stroke='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}"/>`
const T = (x,y,s,z=20,c='#202124',weight=400,anchor='start',maxWidth) => {
 const original = String(s), text = ui(original)
 const bilingual = english && drawingUI && isMerlin(currentScene) && hasChinese(original)
 const phone = isPhoneScene(currentScene)
 if (english && drawingUI && !maxWidth) maxWidth = anchor === 'start' ? (phone ? 480 : 1060) - x : undefined
 const size = english && maxWidth ? Math.min(z, z * maxWidth / Math.max(1,textWidth(text,z))) : z
 let result = `<text x="${x}" y="${y-(bilingual?6:0)}" font-size="${size}" fill="${c}" font-weight="${weight}" text-anchor="${anchor}">${E(text)}</text>`
 if (bilingual) {
  const width = maxWidth || 1060-x
  const secondarySize = Math.min(10.5, 10.5 * width / Math.max(1,textWidth(original,10.5)))
  result += `<text x="${x}" y="${y+10}" font-size="${secondarySize}" fill="${c}" font-weight="400" text-anchor="${anchor}">${E(original)}</text>`
 }
 return result
}
const L = (x,y,x2,y2,c='#dedee3',w=1) => `<path d="M${x} ${y}H${x2}" stroke="${c}" stroke-width="${w}"/>`
const circ=(x,y,r,c,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
function wrap(s,max=24){let result=[],line='',width=0;for(const token of s.match(/[A-Za-z0-9]+(?:[./_-][A-Za-z0-9]+)*|[^A-Za-z0-9]/g)||[]){let u=[...token].reduce((n,c)=>n+(/[\u2e80-\uffff]/.test(c)?1:.56),0);if(token==='\n'||(width+u>max&&line)){result.push(line.trimEnd());line='';width=0;if(token==='\n')continue}line+=token;width+=u}if(line)result.push(line.trimEnd());return result}
const lines=(x,y,s,size=19,color='#667085',max=24)=>wrap(ui(s),max).map((s,i)=>T(x,y+i*(size*1.55),s,size,color)).join('')
const check=(x,y,c='#007aff')=>`<path d="M${x} ${y}l5 5 11-13" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
const chevron=(x,y,c='#aaa')=>`<path d="M${x} ${y}l5 5-5 5" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`
const toggle=(x,y,on=true,fl=false)=>R(x,y,50,29,on?(fl?'#8a5260':'#34c759'):'#d3d3d8',16)+circ(x+(on?35:15),y+14.5,11,'#fff')
function marker(n) {
 return currentScene.client==='account' && currentScene.id==='tokens' ? 'ABC'[n-1] : String(n)
}
function badge(x,y,n){
 if(drawingUI)points[n]=[x-(currentScene.client==='account' && currentScene.id!=='recovery'?100:0), y]
 return circ(x,y,15,'#c55a18','#fff',2)+T(x,y+5,marker(n),16,'#fff',700,'middle')
}
const mark=(x,y,w,h,n)=>R(x-4,y-4,w+8,h+8,'none',10,'#d27336')+badge(x+w,y,n)
const power=(x,y)=>circ(x,y,40,'#e3edff')+`<path d="M${x-17} ${y-15}a25 25 0 1 0 34 0M${x} ${y-27}v28" fill="none" stroke="#007aff" stroke-width="6" stroke-linecap="round"/>`
const icon=(x,y,label,c='#75808b')=>T(x,y,label,23,c,500,'middle')
const scenes=[]
function add(client,id,title,route,notes,draw){scenes.push({client,id,title,route,notes,draw})}
function ios(title,{tab,back='设置',action='',large=false}={}){
 let s=R(38,121,464,823,'#e6e8ed',39)+R(44,127,452,811,'#f2f2f7',34)+T(72,164,'9:41',17,'#161617',650)+T(456,164,'▮▮▮  ▰',15,'#161617',600,'end')
 if(large){s+=T(67,234,title,37,'#111',700);if(action)s+=T(470,224,action,22,'#007aff',500,'end')}
 else{s+=(back?T(69,215,back==='取消'?'取消':'‹ '+back,18,'#007aff',400,'start',english?270-textWidth(ui(title),21)/2-87:undefined):'')+T(270,215,title,21,'#111',600,'middle');if(action)s+=T(470,215,action,18,'#007aff',600,'end')}
 if(tab){s+=R(49,854,442,63,'#fcfcfd',27,'#e4e4e9');['主页','代理','活动','oixCloud','设置'].forEach((n,i)=>{let x=93+i*87;s+=icon(x,880,['⌂','▤','◴','☁','⚙'][i],n===tab?'#007aff':'#8b8b93')+T(x,900,n,12,n===tab?'#007aff':'#8b8b93',500,'middle')})}
 s+=R(210,924,120,5,'#19191b',3)
 return s
}
function group(y,rows,{title='',w=404,x=68}={}){
 let h=rows.reduce((sum,r)=>sum+(r.sub?68:53),0),s=title?T(x+14,y-12,title,15,'#727279'):''
 s+=R(x,y,w,h,'#fff',14)
 let yy=y
 rows.forEach((r,i)=>{let rh=r.sub?68:53;s+=T(x+16,yy+(r.sub?27:33),r.label,r.labelSize||20,r.disabled?'#a5a5ad':r.danger?'#d23d3d':r.blue?'#007aff':'#202124',r.bold?600:400,'start',english ? w-32-(r.on!==undefined?62:r.value?Math.min(190,textWidth(ui(r.value),r.valueSize||18)+28):r.chev?20:0) : undefined);if(r.sub)s+=T(x+16,yy+51,r.sub,14,'#85858d',400,'start',english?w-36:undefined);if(r.value)s+=T(x+w-(r.chev?28:16),yy+33,english&&currentScene.client==='oixflow'&&r.value==='代理'?'Proxy':r.value,r.valueSize||18,'#85858d',400,'end');if(r.chev)s+=chevron(x+w-18,yy+23);if(r.on!==undefined)s+=toggle(x+w-66,yy+12,r.on);if(i<rows.length-1)s+=L(x+16,yy+rh,x+w,yy+rh);if(r.n)s+=mark(x+4,yy+4,w-8,rh-8,r.n);yy+=rh})
 return s
}
function segmented(x,y,w,labels,sel=0,fl=false){let s=R(x,y,w,39,fl?'#f7edef':'#e4e4e9',fl?20:8,fl?'#a8959a':'none');labels.forEach((l,i)=>{let iw=w/labels.length;if(sel===i)s+=R(x+i*iw+3,y+3,iw-6,33,fl?'#f0d9df':'#fff',fl?17:6);s+=T(x+iw*(i+.5),y+25,l,16,fl?'#593c44':'#222',i===sel?600:400,'middle')});return s}
function field(x,y,w,label,value,{n,fl=true}={}){return R(x,y,w,58,'#fffbfc',7,'#9d8d92')+R(x+10,y-9,(english?textWidth(ui(label),14)+14:label.length*15+14),18,'#fffbfc',0)+T(x+17,y+4,label,14,'#756067')+T(x+17,y+38,value,19,'#2f272a')+(n?mark(x,y,w,58,n):'')}
function material(title,active='工具'){
 let s=R(28,128,1064,657,'#e3dbde',16)+R(30,130,1060,653,'#fffbfc',15)
 s+=R(30,130,1060,35,'#f2eaed',15)+circ(49,148,5,'#df8e94')+circ(66,148,5,'#e7c87c')+circ(83,148,5,'#95bda4')+T(560,152,'FlClash for oixCloud',14,'#68575e',500,'middle')
 s+=R(31,165,90,617,'#f7f0f2',0)
 ;['仪表盘','代理','请求','配置','oixCloud','工具'].forEach((n,i)=>{let y=191+i*72,c=n===active?'#754651':'#72676b';if(n===active)s+=R(40,y,71,35,'#edd9df',18);s+=icon(76,y+24,['▦','▤','≡','▱','☁','⚒'][i],c)+T(76,y+51,n,12,c,500,'middle')})
 s+=T(153,205,title,27,'#2d2528',500)
 return s
}
function mrow(y,label,{sub='',value='',on,n,x=154,w=898}={}){let h=sub?70:59,vw=Math.max(106,Math.min(270,english?textWidth(ui(value),16)+32:value.length*12+32)),s=T(x+16,y+29,label,20,'#332b2e');if(sub)s+=T(x+16,y+53,sub,15,'#7e7176');if(value)s+=R(x+w-vw-16,y+9,vw,37,'#f0dce2',20)+T(x+w-vw/2-16,y+33,value,16,'#784f5b',500,'middle');if(on!==undefined)s+=toggle(x+w-67,y+13,on,true);s+=L(x,y+h,x+w,y+h,'#ede5e8');if(n)s+=mark(x,y+2,w,h-6,n);return s}
const mhead=(y,t)=>T(166,y,t,16,'#885461',600)
const button=(x,y,w,label,n)=>R(x,y,w,43,'#8a5260',23)+T(x+w/2,y+28,label,17,'#fff',500,'middle',english?w-22:undefined)+(n?mark(x,y,w,43,n):'')
function modal(title,w=490,h=410){let x=(1120-w)/2,y=235;return {x,y,w,s:R(30,165,1060,618,'#00000044',0)+R(x,y,w,h,'#fff6f8',27,'#ddcbd2')+(title?T(560,y+48,title,26,'#332b2e',500,'middle'):'')}}
const sheetHead=(m,title,saveMark)=>T(m.x+24,m.y+42,'‹',26,'#8a5260')+T(m.x+m.w/2,m.y+43,title,23,'#332b2e',600,'middle',english?m.w-110:undefined)+T(m.x+m.w-28,m.y+43,'✓',24,'#8a5260',600,'end')+(saveMark?badge(m.x+m.w-13,m.y+18,saveMark):'')

function chips(x,y,names,selected=0,fl=false){const selectedSet=new Set(Array.isArray(selected)?selected:[selected]);return names.map((v,i)=>{const active=selectedSet.has(i);return R(x+i*123,y,113,36,active?(fl?'#f0d9df':'#dfebff'):'#f4f5f8',18,active?(fl?'#bd8d9b':'#8db7ff'):'#dbdce2')+T(x+i*123+56,y+24,v,15,active?(fl?'#794c59':'#0068d8'):'#646771',500,'middle')}).join('')}

add('oixflow','login','登录账户','oixCloud → 登录',[
 ['填写邮箱和密码','已有账户也可以使用 Google 登录'],['点登录','登录后即可获取托管节点，账户会收到新设备提醒'],['或改用令牌登录','已有 Access Token 时，从页面底部切换登录方式']
],()=>ios('oixCloud',{large:true,tab:'oixCloud'})
 +group(288,[{label:'reader@example.com',n:1},{label:'••••••••'},{label:'忘记密码？',blue:true}])
 +R(68,472,403,51,'#007aff',13)+T(270,505,'登录',18,'#fff',600,'middle')+badge(468,472,2)
 +L(68,556,244,556)+T(270,561,'或',15,'#82828a',400,'middle')+L(296,556,471,556)
 +R(68,586,403,51,'#fff',13,'#adb4bf')+T(270,619,'使用 Google 登录',18,'#17191b',500,'middle')
 +T(74,690,'创建账号',17,'#007aff',500)+T(455,690,'Access Token',17,'#007aff',500,'end')+badge(465,664,3))

add('oixflow','connect','主页连接与节点选择','主页 → 当前节点卡片',[
 ['点节点选择卡片','打开节点列表；预设指定出口时先调整网络预设'],['选择规则模式','连接前核对当前模式'],['点电源按钮','首次使用允许系统添加 VPN 配置，连接后用新请求核对出口']
],()=>ios('主页',{large:true,tab:'主页'})+R(67,264,406,227,'#fff',22)+T(89,297,'状态',17,'#727279',600)+R(149,278,88,27,'#eeeef2',14)+T(193,297,'未连接',14,'#727279',500,'middle')+T(89,342,'已运行',15,'#85858d')+T(89,375,'—',24,'#333',600)+T(221,342,'连接数',15,'#85858d')+T(221,375,'—',24,'#333',600)+power(406,353)+badge(450,279,3)+T(89,433,'↑  —     上传',16,'#85858d')+T(265,433,'↓  —     下载',16,'#85858d')+group(515,[{label:'香港 · 示例 A',sub:'oixCloud',chev:true,n:1}])+segmented(69,618,402,['规则','全局','直连'],0)+badge(467,618,2)+group(704,[{label:'自动优选',value:'延迟优先',chev:true},{label:'兜底路由',value:'代理',chev:true}]))

add('oixflow','proxies','选择节点与自动优选','主页 → 当前节点卡片 → 搜索',[
 ['搜索节点','在主页卡片展开的列表中点搜索，按节点名查找'],['自动优选或策略组','点组名即可把该组设为主页出口'],['选择一个节点','点节点后会回到主页，用新请求核对出口']
],()=>ios('节点',{back:'',action:'完成'})+R(68,243,403,41,'#e5e5ea',11)+T(84,269,'⌕  搜索',18,'#94949c')+badge(466,245,1)+group(310,[{label:'ϟ  自动优选',blue:true,n:2},{label:'工作'}])+group(470,[{label:'香港 · 示例 A',value:'28 ms',n:3},{label:'日本 · 示例 B',value:'42 ms'},{label:'新加坡 · 示例 C',value:'56 ms'}],{title:'oixCloud'})+check(311,494)+group(679,[{label:'＋ 添加',blue:true}]))

add('oixflow','filter','筛选线路、地区与名称','oixCloud → 节点筛选',[
 ['点选筛选条件','线路与地区可切换不筛选、仅保留、排除；标签随账户变化'],['检查节点预览','名称支持正则；预览搜索只查找，不改变条件'],['点保存并等待刷新','恢复默认也要保存，然后回主页选择节点']
],()=>ios('节点筛选',{back:'oixCloud',action:'保存'})+badge(477,241,3)+T(82,266,'○ 不筛选  →  ✓ 仅保留  →  ⊖ 排除',14,'#697384')+T(81,312,'线路',15,'#767982')+chips(76,328,['Edge','CIA','IXP'],-1)+chips(76,375,['Fusion','GIA','ISP'],[0,2])+badge(468,327,1)+T(81,440,'地区',15,'#767982')+chips(76,455,['香港','日本','新加坡'],[0,1])+group(517,[{label:'名称包含',value:'香港|日本',valueSize:16},{label:'名称排除',value:'测试|维护',valueSize:16}])+T(83,656,'节点预览',18,'#202124',600)+badge(467,647,2)+group(677,[{label:'⌕  搜索节点',disabled:true},{label:'香港 · 示例 A',value:'✓'},{label:'日本 · 示例 B',value:'✓'}])+T(83,876,'恢复默认',17,'#007aff')+T(468,876,'保留 2 / 12 个节点',15,'#727279',400,'end'))

add('oixflow','policies','创建策略组','代理 → 策略 → 添加策略组',[
 ['填写名称与类型','按用途选择手动、自动测速、故障转移、负载均衡或智能'],['加入成员并核对底层代理','示例使用两个节点；不需要中继时保留未选择'],['保存并选用','要切换整组，在主页点当前节点卡片并选组名']
],()=>ios('工作',{back:'取消',action:'保存'})+badge(476,241,3)+group(266,[{label:'名称',value:'工作'},{label:'类型',value:'URL Test',chev:true,n:1}])+group(425,[{label:'香港 · 示例 A'},{label:'日本 · 示例 B'},{label:'＋ 添加成员',blue:true,n:2}],{title:'成员'})+group(621,[{label:'底层代理',value:'无',chev:true}])+group(735,[{label:'测试 URL',value:'https://example.com',valueSize:13},{label:'预期 HTTP 状态',value:'200',valueSize:16}],{title:'健康检查'}))

add('oixflow','chains','按顺序创建代理链','代理 → 链式代理 → 添加',[
 ['填写链的名称','先准备两个节点，再在链式代理页点加号命名'],['按转发顺序放置成员','点添加代理，先选入口再选出口，可拖动调整'],['保存后选择代理链','路线预览核对方向；在主页或规则中选用保存的链']
],()=>ios('新建链式代理',{back:'取消',action:'✓'})+badge(475,241,3)+group(276,[{label:'名称',value:'工作代理链',n:1}])+group(390,[{label:'香港 · 示例 A',sub:'入口',value:'≡',n:2},{label:'工作',sub:'URL Test',value:'≡'},{label:'＋ 添加代理',blue:true}],{title:'代理'})+T(83,625,'任意一跳都可使用策略组',15,'#85858d')+T(83,650,'后续跳组在其他地方也经前置路径',15,'#85858d')+group(707,[{label:'香港 · 示例 A'},{label:'↓  工作'}],{title:'路由预览'}))

add('oixflow','rules','为网站添加路由规则','路由规则 → ＋ → 添加规则',[
 ['选择域名尾缀','输入 example.com，不带协议或路径'],['选择实际目标','示例选用已有的「工作」策略组'],['点添加','保存后重新访问网站，在请求详情核对规则和出口']
],()=>ios('路由规则',{back:'策略'})+R(45,234,450,688,'#00000022',20)+R(45,364,450,574,'#f2f2f7',26)+R(238,374,65,5,'#c6c6ce',3)+T(71,416,'取消',18,'#007aff')+T(270,416,'添加规则',21,'#111',600,'middle')+T(467,416,'添加',18,'#007aff',600,'end')+badge(483,389,3)+group(454,[{label:'类型',value:'域名尾缀',chev:true,n:1},{label:'example.com'},{label:'扩展匹配',on:false}])+group(668,[{label:'路由到',value:'工作',chev:true,n:2}]))
add('oixflow','dns','添加分流 DNS 规则','设置 → DNS → 新增 DNS 规则',[
 ['选匹配方式','示例使用后缀，匹配一个内部域名'],['选分流 DNS','仅将匹配的域名交给指定服务器解析'],['确认服务器可达','图中 192.0.2.53 是文档示例地址，需换成你可达的 DNS']
],()=>ios('DNS 规则',{back:'DNS',action:'保存'})+group(260,[{label:'已启用',on:true}])+T(82,366,'匹配方式',15,'#747780')+segmented(79,383,382,['精确','后缀','通配符'],1)+badge(467,379,1)+group(438,[{label:'corp.example.com'}])+group(544,[{label:'操作',value:'分流 DNS',chev:true,n:2},{label:'192.0.2.53',n:3}])+lines(84,698,'此规则只用于匹配的域名；其他请求继续按原有设置解析',16,'#85858d',22))
add('oixflow','networks','为特定网络应用预设','设置 → 网络预设 → 网络名称',[
 ['核对网络名称','Wi-Fi 按准确 SSID 匹配，蜂窝网络单独设置'],['区分模式与兜底路由','直连模式与只有未匹配流量直连，作用不同'],['保存后验证','DNS 留空表示继承；路由规则与 IPv6 可分别继承']
],()=>ios('Home Wi-Fi',{back:'网络预设',action:'保存'})+group(270,[{label:'网络',value:'Home Wi-Fi',n:1}],{title:'网络'})+group(377,[{label:'模式',value:'规则',chev:true,n:2},{label:'兜底路由',value:'继承',chev:true}])+T(83,536,'路由规则',15,'#727279')+segmented(78,552,384,['继承','自定义'],0)+badge(468,552,3)+group(660,[{label:'继承',disabled:true}],{title:'DNS'})+group(770,[{label:'IPv6',value:'继承',chev:true},{label:'自动连接',on:false}]))

add('oixflow','mitm','安装本机 MITM 证书','设置 → MITM → MITM 证书',[
 ['核对此设备的证书','本图展示已生成证书、尚未登录账户的状态'],['安装信任描述文件','安装后到 iOS 设置完成安装与完全信任'],['账户证书另行管理','未登录时账户操作不可用；不要随意替换本机证书']
],()=>ios('MITM 证书',{back:'MITM'})+group(281,[{label:'oixFlow CA',sub:'根证书',n:1},{label:'安装信任描述文件',blue:true,n:2},{label:'导出公钥证书',blue:true},{label:'替换此设备上的证书',blue:true},{label:'从此设备删除',danger:true}],{title:'此设备'})+T(83,595,'此处的更改仅影响此设备',15,'#85858d')+group(662,[{label:'状态',value:'尚未登录'},{label:'创建并用于此设备',disabled:true},{label:'将 PKCS#12 导入账号',disabled:true}],{title:'oixCloud'})+badge(468,662,3))

add('oixflow','modules','导入、更新与排列模块','代理 → 策略 → 模块',[
 ['选择导入或订阅','新建、文件导入、订阅与可莉插件中心是不同入口'],['核对模块状态','名称与内容均为虚构；按用途启用，长按可查看操作'],['检查生效顺序','多个模块影响相同域名时，在生效顺序中调整']
],()=>ios('模块',{back:'策略'})+group(267,[{label:'新建模块',blue:true},{label:'导入模块',blue:true,n:1},{label:'订阅模块',blue:true},{label:'可莉插件中心',blue:true}])+group(528,[{label:'示例规则模块',sub:'订阅 · 上次更新：刚刚',on:true,n:2},{label:'示例脚本模块',sub:'文件 · 已停用',on:false}])+group(717,[{label:'生效顺序',chev:true,n:3}])+group(819,[{label:'模块说明',chev:true}]))

add('oixflow','sync','选择 iCloud 同步内容','设置 → iCloud 同步',[
 ['核对同步状态','设置主页先开启同步；这里查看状态并立即同步'],['按类别选择','MITM 同步规则集；本机证书不随此开关同步'],['电视单独开启','两端使用同一个 Apple 账户，电视端确认接收']
],()=>ios('iCloud 同步',{back:'设置'})+group(267,[{label:'上次同步',value:'刚刚'},{label:'立即同步',blue:true,n:1}])+group(416,[{label:'代理',sub:'节点、订阅、链式代理、策略组与文件夹',on:true,n:2},{label:'规则',on:false},{label:'模块',on:false},{label:'MITM',sub:'规则集；每台设备保留自己的证书',on:false},{label:'自动化',on:false},{label:'设置',on:false},{label:'账户',on:true}])+group(864,[{label:'同步到 Apple TV',on:true,n:3}]))

add('oixflow','tailscale','添加并授权 Tailscale 网络','设置 → Tailscale → 添加网络',[
 ['设置网络与设备名称','名称用于识别本网络和这台设备'],['保留交互式登录','点保存并登录后，在授权页批准此设备'],['核对自动路由与出口','自动路由处理设备和获批子网；互联网出口需要单独选择']
],()=>ios('添加网络',{back:'Tailscale',action:'保存'})+group(269,[{label:'网络名称',value:'Tailnet',n:1},{label:'设备名称',value:'My iPhone'},{label:'登录',value:'交互式登录',chev:true}])+group(470,[{label:'自动路由',on:true,n:3}])+group(570,[{label:'出口节点',value:'none'}])+group(674,[{label:'高级',chev:true}])+group(782,[{label:'保存并登录',blue:true,n:2}]))
add('oixflow','automation','设置脚本触发方式','设置 → 自动化 → 新增脚本',[
 ['核对来源与客户端','选择脚本针对的客户端；名称填写后会显示在页标题'],['按需设置触发器','先选手动验证，再开启定时或网络事件'],['填写代码后再运行','JavaScript 与立即运行在触发器下方，向下滚动查看']
],()=>ios('示例任务',{back:'取消',action:'保存'})+group(267,[{label:'示例任务',n:1},{label:'客户端',value:'Surge',chev:true},{label:'参数',value:'可选'},{label:'超时',value:'10 秒'}])+group(534,[{label:'手动',on:true,n:2},{label:'间隔',on:false},{label:'Cron 定时',on:false},{label:'oixFlow 已启动',on:false},{label:'网络已更改',on:false}],{title:'触发器'})+T(83,858,'JavaScript',15,'#727279')+R(68,872,404,32,'#fff',12)+T(84,895,'// 示例脚本代码…',14,'#85858d')+badge(468,872,3))

add('oixflow','requests','查看请求的路由判定','活动 → 请求 → 一条请求',[
 ['先找到目标域名','图中 example.com 为虚构请求'],['核对路由结果','查看该请求使用的路线与判定原因'],['检查匹配规则','修改规则后重新建立连接，再核对规则与出口']
],()=>ios('请求',{back:'请求'})+group(270,[{label:'主机',value:'example.com',n:1},{label:'端口',value:'443'},{label:'协议',value:'HTTPS'},{label:'时间',value:'09:41:00'}],{title:'连接'})+group(536,[{label:'结果',value:'代理',n:2},{label:'路由',value:'香港 · 示例 A'},{label:'原因',value:'规则匹配'},{label:'匹配规则',sub:'DOMAIN-SUFFIX,example.com',n:3}],{title:'判定'}))
add('oixflow','mitm-generate','首次生成 MITM 证书','设置 → MITM → MITM 证书',[
 ['检查此设备','没有本机证书时显示生成入口'],['点生成证书','生成后才出现安装信任描述文件等操作'],['继续安装与信任','安装本机描述文件，再到 iOS 设置完成完全信任']
],()=>ios('MITM 证书',{back:'MITM'})+group(287,[{label:'生成证书',blue:true,n:2}],{title:'此设备'})+badge(227,265,1)+T(83,377,'此处的更改仅影响此设备',15,'#85858d')+group(454,[{label:'状态',value:'尚未登录'},{label:'创建并用于此设备',disabled:true},{label:'将 PKCS#12 导入账号',disabled:true}],{title:'oixCloud'})+T(83,661,'示例：尚未登录，账户证书操作不可用',15,'#85858d'))

add('flclash','login','登录账户','侧栏 oixCloud → 登录',[
 ['填写邮箱和密码','默认使用邮箱登录，忘记密码时可从表单重设'],['点登录','已有账户也可选择 Google 登录'],['或改用令牌登录','已有 Access Token 时，从表单底部切换']
],()=>{
 const m=modal('登录',548,450)
 return material('oixCloud','oixCloud')+m.s
  +field(m.x+28,m.y+85,492,'邮箱','reader@example.com',{n:1})+field(m.x+28,m.y+170,492,'密码','••••••••')
  +T(m.x+28,m.y+266,'忘记密码？',17,'#8a5260')
  +button(m.x+28,m.y+297,230,'登录',2)+R(m.x+270,m.y+297,250,43,'#fff6f8',22,'#a8959a')+T(m.x+395,m.y+325,'使用 Google 登录',17,'#784f5b',500,'middle')
  +T(m.x+135,m.y+399,'注册',17,'#8a5260',500,'middle')+T(m.x+392,m.y+399,'Access Token',17,'#8a5260',500,'middle')+badge(m.x+468,m.y+374,3)
})

add('flclash','connect','仪表盘启动与接管','仪表盘 → 状态卡片',[
 ['确认接管方式','桌面端按需求启用系统代理或虚拟网卡'],['选择规则模式','节点在代理页对应策略组中选择'],['点状态卡片的播放按钮','启动按钮已移入状态卡片，不再固定在页面右下角']
],()=>{let s=material('仪表盘','仪表盘');s+=R(151,243,438,202,'#f5e8ee',25)+T(175,277,'状态  ·  未连接',20,'#6e555f')+T(175,334,'—',31,'#493740')+T(175,408,'运行时间  —',16,'#8e7b83')+R(486,292,72,72,'#efd4df',28)+T(522,340,'▶',29,'#6b4150',600,'middle')+badge(558,292,3);s+=R(607,243,445,202,'#f7edf1',24)+T(633,278,'网络速度',20)+T(633,338,'↑  —',29,'#71515d')+T(633,399,'↓  —',29,'#71515d');s+=R(151,465,901,69,'#f7edf1',20)+T(174,507,'出站',20)+segmented(451,478,582,['规则','全局','直连'],0,true)+badge(1036,476,2);s+=R(151,554,438,81,'#f7edf1',22)+T(176,603,'系统代理',21)+toggle(510,578,true,true)+R(607,554,445,81,'#f7edf1',22)+T(633,603,'虚拟网卡',21)+toggle(972,578,false,true)+badge(577,566,1);s+=R(151,655,901,91,'#f7edf1',22)+T(175,691,'配置',19)+T(175,724,'oixCloud  ·  示例托管配置',18,'#8a6a78');return s})

add('flclash','proxies','在策略组中选择节点','代理 → 目标策略组',[
 ['展开手动策略组','从请求中找到网站使用的组，再打开该组'],['点选节点卡片','手选组点节点即切换；选到子组时再打开子组选成员'],['自动组的首选','自动测速或故障转移组可点节点设为首选，再点取消']
],()=>{let s=material('代理','代理')+R(152,241,899,48,'#f6ebef',14)+T(172,273,'⌕  搜索',18,'#93848b')+T(168,330,'⌄  节点选择',21,'#382b32',600)+T(1030,330,'测速',17,'#8a5260',500,'end')+badge(english?400:325,318,1);['香港 · 示例 A','日本 · 示例 B','新加坡 · 示例 C','台湾 · 示例 D'].forEach((n,i)=>{let x=153+i%2*458,y=362+Math.floor(i/2)*132;s+=R(x,y,438,112,i===0?'#efd7e1':'#f5eff2',18,i===0?'#b6778e':'none')+T(x+23,y+38,n,21)+T(x+23,y+82,['28 ms','42 ms','56 ms','49 ms'][i],17,i===0?'#855062':'#88818a');if(i===0)s+=badge(x+421,y+12,2)+check(x+387,y+36,'#8a5260')})
 return s+T(168,665,'⌄  URLTest',21,'#382b32',600)+R(154,685,897,58,'#f5eff2',14)
  +T(174,722,'日本 · 示例 B',20,'#382b32',500)+R(791,671,247,55,'#fff9fb',12,'#cdbac3')
  +check(811,690,'#8a5260')+T(843,706,'首选',17,'#664657',600)+badge(1040,677,3)})
add('flclash','import-link','导入普通订阅网址','配置 → 添加配置 → 链接',[
 ['复制完整订阅网址','oixCloud 用户在订阅地址选 Clash / Stash，复制「完整配置」'],
 ['粘贴并保存','名称可自定，在链接栏粘贴后点右上角的勾'],
 ['选中导入的配置','在代理页选节点，以后从这份配置的菜单点同步']
],()=>material('配置','配置')
 +R(213,242,810,416,'#fff8fb',23,'#d8cbd3')
 +T(251,299,'从链接导入',26,'#48323f',650)+T(977,299,'✓',24,'#894d69',600,'end')+badge(988,263,2)
 +field(252,360,728,'名称','个人订阅（示例）')
 +field(252,459,728,'链接','https://example.com/subscription',{n:1})
 +field(252,558,728,'age 私钥',''))

add('flclash','profiles','更新与管理配置','侧栏 → 配置 → 普通订阅操作菜单',[
 ['选中网址订阅','找到要更新的普通订阅，打开它的菜单'],['点同步','等待下载完成，再到代理页检查新节点'],['更新托管配置','托管节点在 oixCloud 账户页点刷新节点']
],()=>{let s=material('配置','配置')+R(154,249,896,120,'#f4e2e9',22)+T(180,288,'个人订阅（示例）',23,'#493039',600)+T(180,320,'远程',16,'#95717e')+T(947,286,'刚刚',15,'#95717e')+check(1015,276,'#8a5260')+badge(513,265,1)+R(154,391,896,109,'#f6f0f3',22)+T(179,431,'oixCloud',22)+T(179,466,'托管配置',16,'#92818b')+R(770,294,268,370,'#fff8fb',14,'#decbd4');['编辑','覆写','同步','链式代理','更多  ›','删除'].forEach((n,i)=>s+=T(794,335+i*54,n,19,n==='删除'?'#b14551':'#54424d'));return s+mark(779,411,243,50,2)+badge(513,407,3)})

add('flclash','filter','可视化节点筛选','oixCloud → 节点筛选',[
 ['设置线路与地区','示例同时保留 Fusion 与 ISP；标签随账户变化'],['核对节点预览','右侧预览按条件更新；搜索只查找'],['点右上角的勾保存','点底部恢复默认后也要保存，再等托管节点刷新']
],()=>{let s=material('节点筛选','oixCloud')+T(1037,205,'✓',26,'#8a5260',600,'end')+badge(1052,177,3)+R(153,241,485,479,'#fbf6f8',20,'#e7dce2')+R(657,241,395,479,'#fbf6f8',20,'#e7dce2')+T(175,278,'○ 不筛选 → ✓ 仅保留 → ⊖ 排除',16,'#796570')+T(177,337,'线路',18)+chips(177,354,['Edge','CIA','IXP'],-1,true)+chips(177,399,['Fusion','GIA','ISP'],[0,2],true)+badge(620,335,1)+T(177,479,'地区',18)+chips(177,495,['香港','日本','新加坡'],[0,1],true)+field(176,563,438,'名称包含','香港|日本')+field(176,647,438,'名称排除','测试|维护');s+=T(681,282,'节点预览',21)+T(681,319,'保留 2 / 12 个节点',16,'#8a5260')+badge(1032,275,2)+R(680,344,347,41,'#f0e7ec',10)+T(696,371,'⌕ 搜索节点',17,'#a08c95');['香港 · 示例 A','日本 · 示例 B'].forEach((n,i)=>s+=T(684,437+i*62,n,20)+check(988,430+i*62,'#8a5260'));return s+R(150,730,900,40,'#f5edf1',9)+T(170,756,'保留 2 / 12 个节点',16,'#795765')+T(1023,756,'恢复默认',16,'#8a5260',600,'end')})

add('flclash','chains','编辑代理链顺序','配置 → 链式代理 → 添加',[
 ['先命名，再选择成员','订阅用配置菜单，自定义配置用编辑 → 更多 → 链式代理'],['检查入口到出口顺序','在代理链区域排序；各跳延迟不代表完整链路'],['保存后选择链名','应用成功后在代理列表或规则目标选链名；原节点保留原路线']
],()=>material('链式代理','配置')+T(1037,205,'✓',26,'#8a5260',600,'end')+badge(1052,177,3)+R(155,242,895,60,'#f6e4e9',15)+T(176,278,'请确认各跳可用，链越长不代表越快',18,'#8a5260')+field(170,325,864,'名称','工作代理链',{n:1})+mhead(423,'代理链')+button(911,397,126,'新增')+mrow(448,'香港 · 示例 A',{sub:'入口  ·  拖动排序',value:'≡',n:2})+mrow(531,'日本 · 示例 B',{sub:'出口  ·  拖动排序',value:'≡'})+mhead(657,'可用节点与策略组')+mrow(678,'节点选择',{sub:'策略组',value:'＋'}))

add('flclash','override','选择配置覆写模式','配置菜单 → 覆写',[
 ['按需求选择模式','保留订阅并加例外时选择叠加'],['打开规则或代理组','叠加设置在当前覆写页，可给这份配置添加规则和组'],['检查并应用','顶部检查配置与待应用时的立即应用，负责验证和应用']
],()=>material('覆写','配置')+button(771,176,139,'立即应用',3)+T(950,205,'预览',16,'#8a5260')+T(1033,205,'✓',24,'#8a5260')+mhead(268,'覆写模式')+segmented(162,292,878,['标准','叠加','自定义'],1,true)+badge(1046,294,1)+R(162,362,878,94,'#f4e7ed',17)+T(182,400,'保留订阅规则和策略组，再叠加个人设置',21,'#654554')+T(182,430,'个人规则优先于订阅规则，已有附加规则保持优先',17,'#876675')+mhead(502,'链式代理')+mrow(536,'代理组')+mrow(610,'规则',{n:2}))

add('flclash','rules','添加域名后缀规则','配置 → 覆写 → 叠加 → 规则 → 添加',[
 ['使用表单编辑','表单与规则文本均可输入域名匹配条件'],['填写内容并选目标','基本信息中依次选择规则类型、内容与已有目标'],['右上角勾号保存','下方有规则预览；保存后检查并应用，再验证新请求']
],()=>{let m=modal('',608,503);return material('规则','配置')+m.s+sheetHead(m,'添加规则',3)+segmented(m.x+24,m.y+73,560,['表单','规则文本'],0,true)+badge(m.x+590,m.y+73,1)+T(m.x+35,m.y+150,'基础信息',16,'#885461')+mrow(m.y+164,'规则类型',{value:'DOMAIN-SUFFIX',x:m.x+25,w:558})+mrow(m.y+230,'内容',{sub:'example.com',n:2,x:m.x+25,w:558})+mrow(m.y+313,'规则目标',{value:'工作',x:m.x+25,w:558})+T(m.x+35,m.y+410,'预览',16,'#885461')+T(m.x+35,m.y+448,'DOMAIN-SUFFIX,example.com,工作',17,'#715564')})

add('flclash','capture','设置桌面接管方式','macOS → 工具 → 进阶配置 → 网络',[
 ['开启系统代理','打开新网页，在请求列表确认该应用的访问记录'],['开启虚拟网卡','完成授权后，用忽略系统代理的应用新建连接'],['macOS 的系统 DNS','TUN 运行时可调整系统 DNS；内核上游在 DNS 页设置']
],()=>material('网络','工具')+mhead(261,'系统')+mrow(277,'系统代理',{on:true,n:1})+mrow(341,'排除域名',{value:'编辑'})+T(171,433,'排除域名仅在系统代理启用时生效',15,'#8e727f')+mhead(493,'选项')+mrow(510,'虚拟网卡',{on:false,n:2})+mrow(574,'自动设置系统DNS',{on:true,n:3})+mrow(638,'栈模式',{value:'mixed'}))

add('flclash','dns','配置 DNS 覆写','工具 → 进阶配置 → DNS',[
 ['点加号选择字段','选域名服务器；已有这一项时直接编辑'],['填写可达的服务器','此字段用于普通目标，节点域名可使用单独的解析器'],['在请求页切到 DNS','访问一个新域名，点开查询记录核对上游']
],()=>material('DNS','工具')+T(976,205,'＋',25,'#8a5260')+T(1035,205,'✎',25,'#8a5260')+badge(957,184,1)+mhead(253,'选项')+mrow(278,'⊖  状态',{on:true})+mrow(343,'⊖  遵守规则',{on:false})+mrow(408,'⊖  DNS模式',{value:'fake-ip'})+mhead(516,'域名服务器')+mrow(537,'⊖  域名服务器',{sub:'https://resolver.example.com/dns-query',n:2})+mrow(622,'⊖  代理域名服务器',{sub:'192.0.2.53'})+badge(110,349,3))

add('flclash','backup','备份与恢复入口','工具 → 备份与恢复',[
 ['先备份本机数据','重大调整或恢复另一份备份前保留当前状态'],['核对恢复策略','兼容可能更新同 ID 配置，覆盖会删除备份中没有的项目'],['再选择恢复范围','按需选择部分项目、保留设置或恢复全部']
],()=>material('备份与恢复','工具')+mhead(264,'远程')+mrow(282,'暂无信息',{sub:'请绑定WebDAV',value:'绑定'})+mhead(403,'本地')+mrow(421,'备份',{sub:'备份数据到本地',n:1})+mrow(503,'恢复',{sub:'通过文件恢复数据',n:3})+mhead(626,'选项')+mrow(646,'恢复策略',{value:'兼容',n:2}))

add('flclash','restore','选择恢复范围','备份与恢复 → 恢复',[
 ['选择性恢复','只合并勾选项目，始终使用兼容策略'],
 ['保留应用设置','按所选策略恢复其余数据'],
 ['恢复所有数据','连同应用和网络设置一起恢复，先检查变更']
],()=>{
 const m=modal('恢复',612,314)
 return material('备份与恢复','工具')+m.s+['选择性恢复','恢复应用设置以外的所有数据','恢复所有数据'].map((label,i)=>{
  const y=m.y+110+77*i
  return T(m.x+34,y,label,21)+badge(m.x+574,y-6,i+1)+(i<2?L(m.x+25,y+30,m.x+587,y+30):'')
 }).join('')
})
add('flclash','webdav','绑定 WebDAV 备份位置','工具 → 备份与恢复 → 绑定',[
 ['使用完整服务地址','填写自己的 WebDAV 服务地址，优先 HTTPS'],['填写账户凭据','密码不写入便携备份，新设备需要重填'],['右上角勾号保存','返回后执行手动备份，确认远程记录出现']
],()=>{let m=modal('',608,424);return material('备份与恢复','工具')+m.s+sheetHead(m,'WebDAV配置',3)+mrow(m.y+92,'地址',{sub:'https://dav.example.com/backup/',n:1,x:m.x+24,w:560})+mrow(m.y+184,'账号',{sub:'reader',n:2,x:m.x+24,w:560})+mrow(m.y+276,'密码',{sub:'••••••••',x:m.x+24,w:560})})

add('flclash','tailscale','授权 Tailscale 网络','工具 → Tailscale → 添加网络',[
 ['填写网络与设备名称','每台设备需要单独授权'],['选择交互式登录','当前登录方式用分段选项选择，不是下拉菜单'],['保存并登录在下方','自动路由、出口和高级设置之后，向下滚动完成授权']
],()=>material('添加网络','工具')+T(1037,205,'✓',26,'#8a5260',600,'end')+mhead(258,'Tailnet')+mrow(274,'网络名称',{sub:'Tailnet',n:1})+mrow(357,'设备名称',{sub:'my-desktop'})+mhead(472,'登录方式')+segmented(170,490,865,['交互式登录','认证密钥'],0,true)+badge(1038,490,2)+mrow(554,'自动路由',{on:true})+mrow(620,'出口节点',{sub:'留空'})+mhead(744,'高级')+badge(1038,720,3))

add('flclash','android','选择进入 VPN 的应用','Android → 工具 → 访问控制',[
 ['在更多菜单开启','右上角更多菜单选择开启或关闭访问控制'],['设置中选择模式','更多 → 设置 → 模式；白名单只允许所选应用进入 VPN'],['勾选后保存','右上角勾号保存；底部状态栏提示当前模式与选择数']
],()=>R(42,127,454,810,'#fffbfc',32,'#e4d8df')+T(69,164,'9:41',17,'#332b2e',600)+T(75,217,'‹',28,'#875366')+T(114,217,'应用访问控制',24)+T(426,217,'✓',24,'#875366',600)+T(466,217,'⋮',26,'#875366')+badge(482,190,1)+R(73,250,395,43,'#f4e9ef',22)+T(91,279,'⌕ 搜索',18,'#a58c99')+group(327,[{label:'示例浏览器',value:'☑'},{label:'示例工作应用',value:'☑'},{label:'示例播放器',value:'□'}])+R(191,510,280,210,'#fff5f8',16,'#dfcad4')+T(215,549,'开启  ✓',18,'#875366')+T(215,592,'关闭',18,'#6b5b63')+T(215,635,'刷新',18,'#6b5b63')+T(215,681,'设置  ›  白名单模式',17,'#875366')+badge(468,658,2)+R(72,819,400,82,'#f3e3ea',20)+T(91,852,'只允许选中应用进入VPN',16,'#7f5c6b')+T(91,881,'已选 2',15,'#8a5260')+badge(467,819,3)+R(213,923,112,5,'#493f45',3))

add('flclash','diagnostics','运行网络自检','Windows / macOS → 工具 → 网络自检',[
 ['从顶部开始自检','在标题栏使用自检按钮；旁边可复制诊断报告'],['按检查项看结果','区分配置、内核、本地入口、系统接管与 DNS'],['结果仅为当次抽查','后续 DNS、HTTPS 检查在下方，不代表全部应用或节点']
],()=>material('网络自检','工具')+T(974,205,'⧉',25,'#8a5260')+T(1034,205,'↻',25,'#8a5260')+badge(1051,177,1)+R(158,241,887,89,'#f5e5ed',19)+T(180,275,'检查当前连接并进行少量抽查',20,'#74525f')+T(180,307,'系统网络路径也可能经过虚拟网卡',16,'#8e727f')+badge(1034,244,3)+['已应用配置','内核响应','本地代理入口','系统代理','虚拟网卡与路由','内核 DNS'].map((v,i)=>mrow(345+i*62,v,{value:i===5?'需要关注':'通过',n:i===5?2:undefined})).join(''))

function helperDesktop(){return R(30,130,1060,653,'#dfe7f3',15)+R(30,130,1060,34,'#f5f6f9',14)+T(53,153,'●   Finder   文件   编辑   显示   前往   窗口',15,'#384052')+T(1049,153,'☁    09:41',15,'#384052',500,'end')}
function helperMenu(x,y,w,items){let s=R(x,y,w,items.length*37+18,'#fbfbfdee',10,'#c8ced8');items.forEach((item,i)=>{let yy=y+10+i*37;const active=item.active;s+=active?R(x+5,yy,w-10,34,'#2676df',6):'';s+=T(x+18,yy+24,item.label,17,active?'#fff':item.muted?'#89909b':'#303946',400,'start',english?w-52:undefined);if(item.sub)s+=chevron(x+w-24,yy+13,active?'#fff':'#6e7885');if(item.n)s+=badge(x+w-8,yy,item.n)});return s}
add('helper','surge','在控制面板接入 Surge','左键点按菜单栏 oixCloud → 接入',[
 ['选择接入模式','默认使用本地多端口映射，在 Surge 中选择出口'],
 ['首次手动接入','点接入 Surge，再确认 Surge 已选中生成的配置'],
 ['按需开启自动接入','默认关闭，开启后节点变化会重新写入 Surge']
],()=>helperDesktop()+R(272,172,576,596,'#f8f9fc',18,'#c4cedd')
 +T(301,210,'oixCloud Helper',20,'#1c293b',650)+T(807,210,'⋯     ⚙',20,'#384052',500,'end')
 +segmented(294,228,532,['概览','节点','活动','接入','账户'],3)
 +R(294,283,532,98,'#eef3fe')+segmented(310,299,500,['本地多端口映射','单端口'])
 +T(314,363,'每个节点独立端口，在 Surge 或 OpenSurge 选节点',15,'#64748b')+mark(310,299,500,39,1)
 +R(294,395,532,134,'#fff',12,'#dde2eb')
 +T(317,424,'接入 Surge',17,'#1664c4',600)+mark(308,402,492,29,2)
 +T(317,469,'导出 OpenSurge 配置',17,'#384052')+T(317,512,'复制本机节点列表 URL',17,'#384052')
 +R(294,545,532,137,'#fff',12,'#dde2eb')
 +['节点更新后自动接入 Surge','精简规则','MITM 证书'].map((label,i)=>T(318,575+i*44,label,16,'#384052')+toggle(750,554+i*44,false)).join('')
 +mark(308,553,496,33,3)+L(295,708,825,708)+T(302,744,'复制终端代理',16,'#384052')+T(655,744,'诊断',16,'#384052')+T(808,744,'↻     ⏻',20,'#384052',500,'end'))

add('helper','lan','设置本地端口与局域网访问','右键点按菜单栏 oixCloud → 设置',[
 ['先核对端口用途','配置服务与代理各有自己的端口'],
 ['先设置鉴权','为局域网访问填写专用用户名与密码'],
 ['再开启局域网访问','其他设备填写这台 Mac 的局域网 IP']
],()=>helperDesktop()
 +helperMenu(85,187,242,[{label:'oixCloud',muted:true},{label:'节点',sub:true},{label:'客户端接入',sub:true},{label:'账户',sub:true},{label:'设置',sub:true,active:true},{label:'工具',sub:true}])
 +helperMenu(333,345,642,[{label:'SOCKS5 + HTTP  127.0.0.1:7100',muted:true},{label:'接入模式 · 单端口',sub:true},{label:'本地端口…',n:1},{label:'允许局域网访问',n:3},{label:'局域网访问鉴权…（已开启）',active:true,n:2},{label:'开机启动'},{label:'菜单栏显示网速'}]))

// Merlin software-center sections, checked against the maintained oixClash page.
function merlin(section) {
 let s=R(30,130,1060,653,'#20333e',15)+R(220,149,849,611,'#4d595d',4)
 s+=T(48,174,'ASUSWRT',20,'#d5e4e8',700)+T(241,181,'软件中心 - oixClash',24,'#fff',600)
 ;['网络地图','AiMesh','访客网络','流量分析','软件中心','无线网络','内部网络','外部网络','IPv6','系统管理'].forEach((n,i)=>{const y=205+i*51;s+=R(43,y,164,46,n==='软件中心'?'#387aa0':'#354247',3)+T(60,y+29,n,17,'#f2f6f8',n==='软件中心'?600:400,'start',english?137:undefined)})
 s+=T(243,216,section,17,'#dbe7eb')
 return s
}
const oxHead=(y,label)=>R(239,y,811,33,'#73838a',0)+T(252,y+(english?20:23),label,english?15:17,'#fff',600)
const oxRow=(y,label,h=53)=>R(239,y,811,h,'#465960',0,'#293b44')+R(239,y,164,h,'#2e3b41',0,'#293b44')+T(252,y+32,label,17,'#f4f6f8',400,'start',english?139:undefined)
const oxButton=(x,y,w,label,n)=>R(x,y,w,36,'#17272e',7,'#637980')+T(x+w/2,y+24,label,16,'#fff',600,'middle',english?w-14:undefined)+(n?mark(x,y,w,36,n):'')
const oxCheck=(x,y,on=true)=>R(x,y,17,17,on?'#2ba5d0':'#fff',2)+(on?`<path d="M${x+3} ${y+9}l4 4 7-10" fill="none" stroke="#fff" stroke-width="2"/>`:'')

add('oixclash','login','登录 oixCloud 账号','软件中心 → oixClash → 配置来源',[
 ['选择登录方式','用邮箱、令牌或 Google 登录'],
 ['粘贴完整令牌','可使用个人或团队 Token，不要分享'],
 ['先核对套餐','用网站账号加入团队时取消自动启用，点仅登录']
],()=>merlin('oixCloud')+oxHead(239,'配置来源')
 +oxRow(272,'登录方式',71)+circ(425,308,8,'#fff')+T(445,314,'邮箱和密码',18,'#fff')+circ(672,308,8,'#fff')+circ(672,308,4,'#169ccb')+T(691,314,'登录令牌',18,'#fff')+mark(414,284,451,48,1)
 +oxRow(343,'登录令牌',82)+R(420,359,600,48,'#263941',3,'#8ba1a9')+T(434,390,'粘贴个人或团队 Access Token',18,'#cfdae0')+mark(420,359,600,48,2)
 +oxRow(425,'',150)+oxCheck(425,451)+T(456,467,'登录后自动启用，按已保存的设置接管局域网',17,'#fff',400,'start',552)+mark(418,440,601,47,3)
 +oxButton(422,510,209,'登录并启用')+oxButton(659,510,190,'Google 登录')
 +T(422,626,'Google 登录仅限已注册的 oixCloud 账号',17,'#cfdae0'))

add('oixclash','filter','筛选后更新路由器节点','软件中心 → oixClash → 配置来源',[
 ['打开节点筛选','在账号旁打开网站，预览要保留的节点并保存'],
 ['回插件更新节点','运行时点页面底部的更新节点，未运行时下次开启会获取'],
 ['区分账号刷新','账号旁的刷新只更新套餐与流量']
],()=>merlin('登录后，主局域网设备使用 oixCloud 的节点和分流规则')
 +oxHead(246,'配置来源')+oxRow(279,'账号',78)+T(422,325,'reader@example.com',19,'#fff')
 +T(655,324,'刷新',17,'#8bddf2')+badge(709,299,3)+T(754,324,'节点筛选',17,'#8bddf2')+badge(870,299,1)
 +oxRow(357,'套餐')+T(422,391,'Pass Silver',18,'#fff')+oxRow(410,'流量')+T(422,444,'18 GB / 200 GB',18,'#fff')
 +T(640,530,'⋮',31,'#c8d7dd',500,'middle')+oxButton(361,599,185,'保存并应用')+oxButton(568,599,173,'更新节点',2)+oxButton(762,599,132,'自检'))

add('oixclash','running','开启代理与内存优化','软件中心 → oixClash → 运行 / 高级设置',[
 ['启用已保存的设置','确认运行中，再用局域网设备验证'],
 ['测试主策略','点切换节点打开控制面板'],
 ['按需开启内存优化','在高级设置调整后点保存并应用']
],()=>merlin('oixCloud')+oxHead(239,'运行')
 +oxRow(272,'开启',64)+toggle(421,291,true)+mark(415,281,86,45,1)
 +oxRow(336,'运行状态',63)+T(421,375,'运行中',18,'#b7e46e',600)
 +oxRow(399,'主策略',77)+T(422,443,'Proxy  ·  Auto',18,'#fff')+oxButton(630,419,173,'测试连接')+oxButton(831,419,173,'切换节点')+mark(620,409,394,55,2)
 +oxHead(500,'高级设置 · 代理、DNS 与规则')
 +oxRow(533,'仅代理常用端口')+oxCheck(421,551)
 +oxRow(586,'UDP 转发')+oxCheck(421,604,false)
 +oxRow(639,'内存优化',75)+oxCheck(421,665)+T(457,680,'本机内存 256MB  ·  内核在 JFFS 上运行',16,'#b7e46e')+mark(413,650,580,53,3))

add('oixclash','rules','读取并保存账号规则','软件中心 → oixClash → 自定义规则',[
 ['先读取面板规则','读取会替换未保存的草稿，先保留需要的内容'],['每行一条规则','具体域名排在域名后缀之前，先匹配的规则生效'],['保存并检查结果','保存影响同账号其他客户端，再验证新连接']
],()=>merlin('账号规则与网站共用，排在面板默认规则之前')+oxHead(239,'自定义规则')+oxRow(272,'账号规则',385)+R(420,289,609,180,'#22343d',0,'#8fa3ad')+T(435,324,'DOMAIN,ads.example.com,REJECT',19,'#e6edf2')+T(435,360,'DOMAIN-SUFFIX,example.com,DIRECT',19,'#e6edf2')+badge(1018,286,2)+T(420,english?496:500,'每行一条，无需 rules: 或行首短横线',16,'#e2ecf0')+T(420,531,'留空并保存可清除面板账号规则',16,'#ffce55')+T(420,english?566:562,'管理面板账号规则',17,'#41b6d5')+oxButton(420,589,166,'读取面板规则',1)+oxButton(613,589,211,'保存到面板并更新',3)+T(421,648,'已读取面板规则，可编辑后保存',16,'#b7e46e')+T(242,705,'示例域名不对应真实服务；请按实际需求填写',16,'#c8d7dd')+T(242,737,'保存成功后，检查日志并在控制面板核对规则命中',16,'#c8d7dd'))


// Additional interface simulations: public labels and fictional values only.
// Sources: maintained AddProxyView/LocalControlSettingsView, TVSettingsViewController,
// FlClash GeneralView/ProfileProxyEditView, panel user templates and OpenClash status view.
function website(title) {
 return R(28,128,1064,657,'#e3e8f1',16)+R(30,130,1060,653,'#f7f9fc',15)+R(30,130,1060,40,'#e9edf5',15)+T(560,156,'oixcloud.com',15,'#66768b',500,'middle')+R(30,170,1060,55,'#fff',0)+T(54,205,'oixCloud',25,'#344b70',700)+T(276,203,'我的 ▾',17,'#65768e')+T(413,203,'使用 ▾',17,'#65768e')+T(550,203,'交易 ▾',17,'#65768e')+T(687,203,'帮助 ▾',17,'#65768e')+T(1060,203,'示例账户',16,'#7a879b',500,'end')+T(146,272,title,27,'#2b405e',650)+'<g transform="translate(-100 0)">'
}
const webButton=(x,y,w,label,n)=>R(x,y,w,40,'#4c74d8',7)+T(x+w/2,y+26,label,16,'#fff',600,'middle',w-20)+(n?mark(x,y,w,40,n):'')
function webField(x,y,w,label,value,n){return T(x,y,label,16,'#596b85',600)+R(x,y+12,w,45,'#fff',7,'#d5deea')+T(x+13,y+41,value,17,'#445a77',400,'start',w-24)+(n?mark(x,y+12,w,45,n):'')}

add('oixflow','add-node','从链接添加自己的节点','代理 → 服务器 → 添加 → 链接',[
 ['选择添加方式','订阅网址选链接，设备上的节点文件选文件'],['粘贴完整节点链接','不要填账户 Access Token；图中地址与凭据均为示例'],['继续并预览','核对预览后点导入，再到主页选择新节点']
],()=>{let s=ios('代理',{large:true})+R(45,245,450,693,'#00000022',25)+R(45,319,450,619,'#fff',27)+R(240,329,60,5,'#d5d5dc',3)+T(70,377,'添加代理',23,'#202124',650)+circ(460,367,16,'#f0f0f4')+T(460,373,'×',23,'#727279',500,'middle');['二维码','链接','文件','手动','oixCloud'].forEach((label,i)=>{let y=408+i*36;s+=T(78,y,['▦','↗','▤','✎','☁'][i],25,'#007aff')+T(121,y,label,20,'#202124',600)+circ(457,y-7,12,i===1?'#007aff':'#ededf1');if(i===1)s+=check(450,y-14,'#fff')});return s+mark(67,382,405,184,1)+R(69,584,402,50,'#f3f3f7',12)+T(83,615,'trojan://example@proxy.example.com:443',13,'#202124')+mark(69,584,402,50,2)+lines(83,660,'支持代理链接和 Clash、Surge 或 sing-box 订阅',14,'#85858d',29)+T(83,713,'Remnawave HWID',18,'#202124')+toggle(407,691,false)+lines(83,753,'通过 HTTPS 向此订阅发送此设备的标识',13,'#85858d',30)+R(69,850,402,46,'#007aff',23)+T(270,880,'继续',20,'#fff',650,'middle')+mark(69,850,402,46,3)})

add('oixflow','local-control','开启局域网控制并找到地址','设置 → 局域网控制',[
 ['开启局域网访问','保持 oixFlow 已连接，另一设备须在同一网络'],['打开列出的 HTTPS 地址','使用当前设备地址；图中仅为示例'],['核对指纹后使用密钥','复制本设备的访问密钥；完成后关闭访问']
],()=>ios('局域网控制',{back:'设置',action:'应用'})+group(275,[{label:'允许局域网访问',on:true,n:1},{label:'端口',value:'9091'},{label:'状态',value:'就绪'}])+group(488,[{label:'https://192.0.2.10:9091',n:2}],{title:'局域网地址'})+group(612,[{label:'复制访问密钥',blue:true,n:3},{label:'重置访问密钥',danger:true},{label:'证书指纹',sub:'SHA-256 · 示例指纹，不用于连接'}],{title:'安全访问'}))

add('apple-tv','sync','在电视设置中打开同步','Apple TV → 设置 → iCloud 同步',[
 ['先在手机开启电视同步','手机的设置 → iCloud 同步 → 同步到 Apple TV'],['确认后开启电视同步','两端使用同一 Apple 账户，电视本地节点会被替换'],['区分个人与团队','个人配置在手机更新，团队席位在电视单独选择']
],()=>{let s=R(30,130,1060,653,'#edf0f5',15)+T(90,212,'设置',39,'#25354d',650);['模式','代理服务','局域网控制台','允许不安全','iCloud 同步'].forEach((label,i)=>{let y=287+i*78;let selected=i===4;s+=R(78,y-35,962,61,selected?'#fff':'#e3e7ef',12)+T(102,y+5,label,25,'#2d3e58',selected?600:400)+T(1010,y+5,i===0?'规则':i===4?'开启':'关闭',22,'#6a7e98',500,'end');if(selected)s+=mark(78,y-35,962,61,2)});return s+T(90,738,'接收来自 iPhone / iPad 的配置',20,'#64748b')})

add('flclash','lan','找到局域网代理与端口','工具 → 常规 → 入站',[
 ['先检查端口','打开端口查看混合端口，另一设备使用同一端口'],['开启局域网代理','另一设备填写这台电脑的局域网 IP，不是 127.0.0.1'],['需要时开启本地认证','另一设备填写相同账户与密码，限制可信网络访问']
],()=>material('常规','工具')+T(170,240,'入站',16,'#8a5260',600)+mrow(252,'端口',{sub:'混合端口  7890',value:'›',n:1})+mrow(343,'局域网代理',{on:true,n:2})+mrow(420,'外部控制器',{on:false})+mrow(497,'本地代理认证',{on:true,n:3})+mrow(574,'账户',{value:'example-user'})+mrow(651,'密码',{value:'••••••••'}))

add('flclash','custom-node','在当前配置添加自定义节点','配置菜单 → 链式代理 → 自定义节点 → 新增',[
 ['选输入方式','URI 为分享链接；快速编辑或 YAML 按资料填写'],['粘贴单个节点链接','使用独立名称，避免替换配置中的同名节点'],['保存后启用并选用','应用当前配置，在代理手选组选择节点；无需开启代理链']
],()=>{let m=modal('',810,440);return material('链式代理','配置')+m.s+sheetHead(m,'自定义节点',3)+segmented(m.x+28,m.y+80,754,['URI','快速编辑','YAML'],0,true)+mark(m.x+28,m.y+80,754,39,1)+R(m.x+28,m.y+168,754,143,'#fffbfc',7,'#9d8d92')+T(m.x+45,m.y+198,'URI',15,'#756067')+T(m.x+45,m.y+237,'trojan://example@proxy.example.com:443',19,'#2f272a')+mark(m.x+28,m.y+168,754,143,2)+T(m.x+28,m.y+350,'示例链接，不能直接使用',17,'#897181')+T(m.x+28,m.y+390,'支持的协议以输入提示与检查结果为准',17,'#897181')})

add('flclash','provider-members','把第三方提供者加入自己的组','托管配置 → 覆写 → 叠加 → 代理组 → 成员',[
 ['先在资源库添加提供者','示例来源叫 ThirdParty；继续保留托管配置'],['在成员中勾选提供者','在代理提供者分类中选择已保存的第三方来源'],['保存并设置规则目标','个人规则指向此组，应用后在代理页选择实际节点']
],()=>{let m=modal('',770,435);return material('覆写','配置')+m.s+sheetHead(m,'选择代理',3)+R(m.x+25,m.y+80,720,42,'#f3e8ee',10)+T(m.x+44,m.y+108,'⌕ 搜索',18,'#93818b')+T(m.x+31,m.y+168,'代理提供者',17,'#895b70',600)+R(m.x+26,m.y+191,718,65,'#f0dce7',13)+T(m.x+52,m.y+232,'ThirdParty',22,'#493241',600)+check(m.x+685,m.y+224,'#8a5260')+mark(m.x+26,m.y+191,718,65,2)+T(m.x+31,m.y+306,'策略组',17,'#895b70',600)+T(m.x+52,m.y+354,'节点选择',21,'#51414b')+R(m.x+667,m.y+332,23,23,'#fff',3,'#b7a2ae')})

add('account','top-up','选择支付方式并核对充值金额','网站 → 收银台',[
 ['选择可用渠道','图中渠道仅为示例，以当前页面提供的方式为准'],
 ['核对输入币种','示例输入 CNY；USD 需先确认人民币订单金额'],
 ['按订单完成付款','使用当次二维码或链接，付款后再查充值记录']
],()=>website('收银台')+R(245,304,808,445,'#fff',12,'#d5deea')+T(267,341,'选择支付方式',22,'#405675',600)+R(267,361,358,62,'#edf3fd',8,'#4c74d8')+T(290,400,'示例渠道',20,'#405675',600)+check(590,391,'#4c74d8')+mark(263,357,366,70,1)+T(267,474,'充值金额 · CNY',18,'#596b85',600)+segmented(811,448,219,['USD','CNY'],1)+mark(807,444,227,47,2)+R(267,503,553,50,'#fff',7,'#d5deea')+T(284,536,'100.00',22,'#445a77')+webButton(845,508,185,'支付',3)+T(267,602,'订单充值金额',18,'#596b85')+T(1030,602,'CNY 100.00',23,'#405675',650,'end')+lines(267,652,'实际以人民币充值，美元金额仅供参考',17,'#657b97',62))

add('account','top-up-records','使用充值码并核对到账记录','网站 → 在线充值',[
 ['在线付款从收银台进入','付款后返回此页，核对实际入账金额与时间'],
 ['已有充值码再填写','示例代码不可使用，不填写 Access Token 或订阅地址'],
 ['核对记录后检查套餐','入账不等于套餐生效，也需核对购买或自动扣款结果']
],()=>website('在线充值')+R(245,304,390,191,'#fff',12,'#d5deea')+T(267,344,english?'Online Payment':'在线充值',22,'#405675',600)+webButton(267,390,344,'前往收银台',1)+R(655,304,398,191,'#fff',12,'#d5deea')+T(677,344,'充值码',22,'#405675',600)+R(677,365,354,43,'#fff',7,'#d5deea')+T(690,393,'EXAMPLE-CODE',19,'#7a8ca4')+webButton(677,429,354,'兑换',2)+R(245,521,808,220,'#fff',12,'#d5deea')+T(267,558,'充值记录',22,'#405675',600)+R(245,580,808,44,'#edf2fa',0)+T(267,609,'充值金额',17,'#5c6e89',600)+T(511,609,'充值时间',17,'#5c6e89',600)+T(878,609,'账单',17,'#5c6e89',600)
 +T(267,668,'CNY 100.00',21,'#38836e',600)+T(511,668,'2026-12-13 10:00',19,'#445a77')+R(849,643,148,41,'#fff',6,'#4c74d8')+T(923,670,'查看账单',16,'#4c74d8',600,'middle')+mark(259,638,771,49,3))

add('account','purchase','选择计费周期后核对购买订单','网站 → 购买套餐 → 确认购买',[
 ['先选周期再确认','先核对周期总价与总流量，再进入确认窗口'],
 ['核对折扣后的实付金额','有折扣代码时先验证；示例没有使用折扣'],
 ['阅读条款并确认','余额不足按提示补款，完成后检查套餐记录']
],()=>website('购买套餐')+R(245,303,808,450,'#fff',12,'#d5deea')+T(267,340,'确认购买',24,'#405675',600)+T(267,384,'套餐',18,'#657b97')+T(1030,384,'示例套餐 A',20,'#405675',600,'end')+T(267,426,'周期与金额',18,'#657b97')+T(1030,426,'¥ 100.00 · 季付',20,'#405675',600,'end')+mark(259,399,779,42,1)+T(267,477,'折扣代码',18,'#596b85')+R(267,491,580,43,'#fff',7,'#d5deea')+webButton(870,492,160,'验证')+T(267,582,'实付金额',20,'#596b85',600)+T(1030,582,'CNY 100.00',24,'#405675',600,'end')+mark(259,552,779,44,2)+T(267,633,'购买条款',18,'#596b85',600)+R(267,653,20,20,'#4c74d8',3)+check(269,655,'#fff')+T(302,670,'我已阅读并同意以上所有条款',16,'#596b85')+webButton(805,697,225,'确认购买',3))

add('account','coupon-use','购买时验证折扣并核对续费报价','网站 → 购买套餐 → 确认购买 → 验证',[
 ['完整输入一个代码','保留大小写，换套餐或周期后重新验证'],
 ['核对类型与续费报价','一次性与循环不同；20% 优惠是支付 80%'],
 ['核对实付后再购买','验证不等于购买，也不会自动开启续费']
],()=>website('购买套餐')+R(245,303,808,450,'#fff',12,'#d5deea')+T(267,340,'确认购买',24,'#405675',600)+T(267,382,'示例套餐 A · 季付',20,'#405675',600)+T(267,430,'折扣代码',17,'#596b85')+R(267,445,560,43,'#fff',7,'#d5deea')+T(282,474,'EXAMPLE-CODE',18,'#445a77')+webButton(850,446,180,'验证',1)+T(267,531,'✓ 循环折扣代码',19,'#3b846c',600)+T(267,566,'20%（节省 ¥20.00）',18,'#657b97')+T(267,601,'当前续费 ¥80.00（最低为当期套餐售价的 70%）',18,'#657b97',400,'start',763)+mark(259,505,779,109,2)+T(267,660,'实付金额',20,'#596b85',600)+T(1030,660,'CNY 80.00',24,'#405675',600,'end')+webButton(750,697,280,'确认购买',3))

add('account','coupon-bind','购买后绑定前核对补退差价','网站 → 套餐管理 → 绑定折扣 → 验证',[
 ['从原购买记录进入','通常首次购买后 3 天内；升级不重算期限'],
 ['先验证再核对补退方向','图中退还 ¥20；实际也可能要求补款'],
 ['确认后检查余额与续费','循环代码更新续费价，开关保持原设置']
],()=>website('套餐管理')+R(245,303,808,96,'#fff',12,'#d5deea')+T(267,342,'示例套餐 A · 待激活',22,'#405675',600)+webButton(830,333,200,'绑定折扣',1)+R(245,421,808,333,'#fff',12,'#d5deea')+T(267,461,'绑定折扣代码',23,'#405675',600)+R(267,485,560,42,'#fff',7,'#d5deea')+T(282,513,'EXAMPLE-CODE',18,'#445a77')+webButton(850,486,180,'验证')+T(267,566,'折扣后价格：',18,'#596b85')+T(1030,566,'CNY 80.00',21,'#405675',600,'end')+T(267,608,'退还差价：',18,'#596b85')+T(1030,608,'CNY 20.00',21,'#3b846c',600,'end')+mark(259,538,779,85,2)+T(267,662,'✓ 循环折扣代码',18,'#3b846c')+webButton(750,697,280,'确认绑定',3))

add('account','coupon-recurring','核对循环代码与自动续费设置','网站 → 套餐管理 → 折扣代码与自动续费',[
 ['核对对应购买记录','优惠随记录沿用，不是无限次重新用码'],
 ['核对续费价格','首购价可能更低，续费仍受最低价格限制'],
 ['按需加入续费队列','图中记录已入队，循环优惠本身不会将记录入队']
],()=>website('套餐管理')+R(245,303,808,451,'#fff',12,'#d5deea')+T(267,344,'示例套餐 A',24,'#405675',600)+T(1030,344,'使用中',18,'#3b846c',600,'end')+T(267,403,'折扣代码',18,'#657b97')+T(1030,403,'EXAMPLE-CODE',20,'#405675',600,'end')+mark(259,373,779,45,1)+T(267,465,'续费价格',20,'#596b85',600)+T(1030,465,'CNY 80.00',24,'#405675',600,'end')+mark(259,434,779,45,2)+L(267,500,1030,500)+T(267,551,'续费队列',20,'#405675',600)+toggle(977,527,true)+mark(259,518,779,46,3)+T(267,621,'剩余时间',18,'#657b97')+T(1030,621,'20 天',23,'#405675',600,'end')+T(267,691,'剩余流量',18,'#657b97')+T(1030,691,'50 GiB',23,'#405675',600,'end'))

add('account','plans','购买后在这里核对生效状态','网站 → 套餐管理',[
 ['先找使用中的记录','这份套餐决定当前线路权限、到期时间与可用流量'],
 ['再看待激活记录','下一份已购买，可以等待自动接续。提前激活前先核对切换损耗'],
 ['核对剩余时间与流量','示例数值不代表售卖额度，实际以账户记录为准']
],()=>website('套餐管理')+T(267,334,'我的套餐',23,'#405675',600)+webButton(863,306,190,'购买套餐')+R(245,370,390,354,'#fff',12,'#d5deea')+T(267,410,'示例套餐 A',23,'#405675',600)+T(267,447,'使用中',18,'#3b967b',600)+mark(259,420,130,38,1)+T(607,447,'季付',16,'#657b97',400,'end')+T(267,505,'剩余时间',17,'#657b97')+T(467,505,'剩余流量',17,'#657b97')+T(267,542,'20 天',22,'#405675',600)+T(467,542,'50 GiB',22,'#405675',600)+mark(259,480,356,76,3)+L(267,574,610,574)+T(267,615,'续费价格',17,'#657b97')+T(267,650,'—',20,'#405675')+R(655,370,398,354,'#fff',12,'#d5deea')+T(677,410,'示例套餐 B',23,'#405675',600)+T(677,447,'待激活',18,'#af8a39',600)+mark(669,422,145,38,2)+T(1030,447,'季付',16,'#657b97',400,'end')+T(677,505,'剩余时间',17,'#657b97')+T(877,505,'剩余流量',17,'#657b97')+T(677,542,'90 天',22,'#405675',600)+T(877,542,'100 GiB',22,'#405675',600)+L(677,574,1030,574)+T(677,615,'续费价格',17,'#657b97')+T(677,650,'—',20,'#405675')+webButton(862,666,168,'激活'))

add('account','dashboard-subscription','在用户中心复制完整配置','用户中心 → 订阅地址',[
 ['展开订阅地址','有生效套餐时显示，专用客户端登录账户即可，不需要这里的地址'],
 ['选中客户端','以 Clash / Stash 为例，每页只列这个客户端用得到的地址'],
 ['复制完整配置','粘贴到客户端的远程订阅栏，也可以点「导入」直接打开客户端']
],()=>{
 let s=website('用户中心')+R(245,305,808,418,'#fff',12,'#d5deea')
 s+=T(270,354,'订阅地址',23,'#405675',650)+mark(261,320,textWidth(ui('订阅地址'),23)+20,48,1)+T(1028,352,'仅在使用第三方客户端时需要',15,'#7a8ca4',400,'end')
 let x=270
 for(const name of ['Shadowrocket','Quantumult X','Loon','Clash / Stash','Surge']){
  const w=Math.round(textWidth(name,16)+38),on=name==='Clash / Stash'
  s+=R(x,382,w,40,on?'#edf3fd':'#fff',20,on?'#4c74d8':'#d5deea')+T(x+w/2,408,name,16,on?'#3556b8':'#405675',on?600:500,'middle')
  if(on)s+=mark(x,382,w,40,2)
  x+=w+10
 }
 const entry=(y,title,desc)=>T(292,y,title,18,'#405675',650)+T(306+textWidth(ui(title),18),y,desc,15,'#657b97')
 s+=R(270,442,758,250,'#fff',10,'#d5deea')+L(270,567,1028,567,'#e3e8f1')
 s+=entry(477,'完整配置','节点、分流规则和策略组都有，导入就能用')
 s+=R(292,494,436,44,'#f7f9fc',7,'#d5deea')+T(309,523,'••••••••••••',19,'#657b97')
 s+=R(740,494,82,44,'#fff',7,'#4c74d8')+T(781,522,'复制',16,'#4c74d8',600,'middle')
 s+=R(830,494,96,44,'#fff',7,'#d5deea')+T(878,522,'二维码',16,'#596b85',500,'middle')
 s+=R(934,494,82,44,'#4c74d8',7)+T(975,522,'导入',16,'#fff',600,'middle')+mark(284,454,740,92,3)
 s+=entry(602,'节点列表','只有节点，在自己的配置里引用')
 s+=R(292,619,632,44,'#f7f9fc',7,'#d5deea')+T(309,648,'••••••••••••',19,'#657b97')
 return s+R(934,619,82,44,'#fff',7,'#4c74d8')+T(975,647,'复制',16,'#4c74d8',600,'middle')
})

function trafficResetSettings() {
 return website('套餐管理')+R(245,303,808,445,'#fff',12,'#d5deea')+T(267,344,'示例套餐 A',24,'#405675',600)+T(1030,344,'使用中',18,'#3b967b',600,'end')+mark(259,314,779,44,1)+T(267,398,'剩余时间',17,'#657b97')+T(665,398,'剩余流量',17,'#657b97')+T(267,437,'20 天',24,'#405675',600)+T(665,437,'0 GiB',24,'#c55a18',600)+L(267,465,1030,465)+T(267,504,'续费价格',18,'#657b97')+T(1030,504,'—',22,'#405675',600,'end')+T(267,566,'续费队列',20,'#405675',600)+toggle(977,542,false)+T(267,637,'自动重置流量',20,'#405675',600)+toggle(977,613,false)+T(267,673,'每次 ¥60.00',17,'#657b97')+mark(259,608,779,80,2)+mark(259,374,213,76,3)
}
add('account','renewal','设置续费顺序与首选记录','网站 → 套餐管理 → 续费队列',[
 ['加入要续的购买记录','符合条件的同类、同周期套餐可以一起排队'],
 ['调整续费顺序','拖动调整顺序，或按续费价从低到高排序并保存'],
 ['到期前检查首选','先用待激活套餐，再尝试第一份有资格的续费记录']
],()=>{
 let s=website('套餐管理')+R(245,299,808,100,'#fff',12,'#d5deea')
 s+=T(273,342,'示例套餐 A',22,'#405675',600)+T(273,373,'使用中',17,'#3b846c')
 s+=T(781,353,'续费队列',19,'#405675',600)+toggle(957,328,true)+mark(766,317,255,54,1)
 s+=R(245,423,808,310,'#fff',12,'#d5deea')+T(273,467,'续费队列',24,'#405675',600)
 // Center the mobile detail view on the full label of this wide button.
 s+=webButton(721,442,296,'按续费价从低到高排序并保存')+R(717,438,304,48,'none',10,'#d27336')+badge(869,438,2)
 const records=[['#101','季付 · ¥100.00','首选'],['#102','季付 · ¥80.00','备选']]
 records.forEach(([id,price,state],index)=>{
  const y=500+index*100
  s+=R(265,y,762,82,index?'#f7f9fc':'#eff6ff',8)+T(287,y+49,'≡  '+(index+1),19,'#596b85')
  s+=T(363,y+33,'示例套餐 A',20,'#405675',600)+T(363,y+62,id,16,'#657b97')
  s+=T(477,y+62,price,17,'#596b85')+T(813,y+47,state,19,'#405675',600)+T(989,y+47,'移出',16,'#657b97',500,'end')
  if(!index)s+=mark(800,y+10,100,57,3)
 })
 return s
})

add('account','traffic-reset','开启自动重置前核对每次费用','网站 → 套餐管理 → 自动重置流量',[
 ['确认当前生效记录','待激活套餐的设置在激活后才适用'],
 ['核对每次费用再开启','图中尚未开启；流量已用完时注意开启并扣款提示'],
 ['到期时间保持不变','这是付费重置，不是续期；再次耗尽可能再次扣款']
],()=>trafficResetSettings())

add('account','crypto-top-up','核对虚拟货币订单再转账','网站 → 收银台 → 虚拟货币订单',[
 ['核对金额与转账网络','保留订单全部小数位，使用订单指定的币种和网络'],
 ['使用当次收款地址','二维码只含地址；图中地址无效，不可用于转账'],
 ['检查提现手续费','实收需符合订单要求；付款后等确认，不重复转账']
],()=>website('收银台')+R(245,303,808,451,'#fff',12,'#d5deea')+T(267,338,'转账付款 → 链上确认 → 充值到账',18,'#405675',600)+T(1030,375,'付款剩余 45:00',17,'#657b97',400,'end')+T(267,402,'需到账金额',18,'#657b97')+T(267,445,'12.345 USDT',32,'#405675',650)+T(1030,445,'BSC',23,'#405675',600,'end')+T(267,480,'充值金额 80.00 RMB',17,'#657b97')+mark(259,382,779,110,1)+T(267,531,'收款地址',18,'#657b97')+R(267,545,763,42,'#edf3fd',6)+T(282,573,'EXAMPLE-ADDRESS — NOT FOR PAYMENT',18,'#405675',600)+mark(259,540,779,51,2)+T(267,626,'到账金额需完全一致，请保留全部小数位',17,'#657b97')+T(267,674,'提现手续费计算',20,'#405675',600)+mark(259,648,779,42,3)+T(267,727,'订单详情',18,'#657b97'))

add('account','upgrade','核对升级费用与剩余流量','网站 → 套餐管理 → 升级／更换',[
 ['核对目标与原计费周期','从原记录进入；目标必须支持原计费周期'],
 ['核对最终报价与流量','普通套餐保留已用量和到期时间，不是重新给满'],
 ['重新核对续费安排','升级或更换后移出续费队列，需要续费可重新加入']
],()=>website('套餐管理')+R(245,303,808,451,'#fff',12,'#d5deea')+T(267,340,'更换/升级',24,'#405675',600)+webField(267,380,763,'选择升级目标套餐','示例套餐 B · 季付',1)+T(267,469,'折扣代码（可选）',17,'#657b97')+R(267,482,560,40,'#fff',7,'#d5deea')+webButton(850,482,180,'验证')+T(267,567,'实际支付金额：',20,'#596b85',600)+T(1030,567,'CNY 50.00',24,'#405675',600,'end')+T(267,611,'升级后剩余高速流量',18,'#657b97')+T(1030,611,'120.00 GiB',20,'#405675',600,'end')+T(267,647,'流量净变化',18,'#657b97')+T(1030,647,'+70.00 GiB',20,'#405675',600,'end')+mark(259,537,779,123,2)+webButton(690,697,340,'确认更换/升级',3))

add('account','activation','手动激活前确认原套餐去向','网站 → 套餐管理 → 激活 → 确认切换',[
 ['选择要立即使用的记录','从待激活记录点击激活，不合并两份套餐'],
 ['先读原套餐的处理结果','图中为可以保留；也可能等待续费或直接结束'],
 ['接受损耗后再确认','每次手动切换均有损耗，完成后检查新旧记录']
],()=>website('套餐管理')+R(245,303,808,103,'#fff',12,'#d5deea')+T(267,341,'示例套餐 B',22,'#405675',600)+T(267,378,'待激活',18,'#af8a39',600)+webButton(850,336,180,'激活',1)+R(245,430,808,324,'#fff',12,'#d5deea')+T(267,470,'提示',24,'#405675',600)+T(267,515,'您正在尝试手动激活闲置套餐：',18,'#405675',600)+R(267,540,763,62,'#fff2e8',8)+T(287,579,'将扣除 2 小时的有效使用时间作为切换损耗',18,'#94571f',600,'start',723)+mark(259,533,779,106,2)+T(267,629,'当前正在使用的套餐将会变为待激活状态',18,'#596b85',400,'start',763)+T(637,723,'再想想',17,'#657b97',500,'end')+R(690,697,340,40,'#bf4b4b',7)+T(860,723,'确认切换',16,'#fff',600,'middle',320)+mark(690,697,340,40,3))

add('account','refund','退款前确认金额与套餐结束','网站 → 套餐管理 → 退款至余额',[
 ['先确认是未使用记录','不限周期，核对类型、状态、实付与赠礼'],
 ['核对退回金额与后果','退至余额，套餐结束，已用折扣码不退'],
 ['完成后核对余额与状态','记录应显示已退款，不能再激活或续费']
],()=>website('套餐管理')+R(245,303,808,103,'#fff',12,'#d5deea')+T(267,341,'示例套餐 B',22,'#405675',600)+T(267,378,'待激活 · 年付',18,'#af8a39',600)+webButton(790,336,240,'退款至余额',1)+R(245,430,808,324,'#fff',12,'#d5deea')+T(267,470,'请确认',24,'#405675',600)+T(267,527,'确认将 ¥100.00 退回账户余额并结束该套餐？',20,'#405675',600,'start',763)+mark(259,496,779,49,2)+T(267,582,'已使用的折扣代码不退还',19,'#596b85')+T(267,624,'款项不退到支付渠道',19,'#596b85')+T(637,723,'取消',17,'#657b97',500,'end')+R(690,697,340,40,'#bf4b4b',7)+T(860,723,'确定',16,'#fff',600,'middle',320)+mark(690,697,340,40,3))

add('account','end-plan','提前结束前核对权益和下一份套餐','网站 → 套餐管理 → 提前结束',[
 ['选择使用中记录','在要结束的套餐上点击提前结束'],
 ['核对额度和服务状态','无接续套餐将停服，其他待续记录也结束'],
 ['确认后无法恢复','剩余时长和流量作废，不退款']
],()=>{
 let s=website('套餐管理')+R(245,298,808,107,'#fff',12,'#d5deea')
 s+=T(271,340,'示例套餐 A',22,'#405675',600)+T(271,375,'使用中',17,'#3b846c')+webButton(831,330,185,'提前结束',1)
 s+=R(245,426,808,319,'#fff',12,'#d5deea')+T(273,467,'提前结束并结算',24,'#405675',600)
 s+=T(273,520,'本次结算 5 枚权益额度',20,'#405675',600)
 s+=T(273,555,'没有待激活套餐，结束后代理服务将停止',18,'#94571f')+mark(264,486,750,82,2)
 s+=T(273,610,'剩余时间和流量作废，不退款',18,'#94571f')+T(273,640,'该记录将移出续费队列',17,'#596b85')
 s+=R(695,675,316,43,'#b74b48',7)+T(853,703,'提前结束并结算',17,'#fff',600,'middle',290)
 return s+mark(695,675,316,43,3)
})

add('account','reward-link','用同一条赠礼链接自用或送人','网站 → 权益中心 → 奖励链接',[
 ['先看已有链接','如有合适的未领取链接可以直接使用，无需另占名额'],
 ['自己领取','打开领取页面，核对账户和套餐后确认领取'],
 ['送给朋友','复制链接发给领取人，每条只能领取一次']
],()=>{
 let s=website('权益中心')+R(245,302,808,427,'#fff',12,'#d5deea')+T(272,351,'奖励链接',23,'#405675',600)
 s+=webButton(763,374,245,'生成领取链接')+L(270,444,1011,444)
 s+=T(272,498,'我生成的链接',22,'#405675',600)+mark(262,461,746,52,1)
 s+=T(275,566,'链接 1',20,'#405675',600)+T(838,566,'等待领取',18,'#596b85')
 s+=webButton(274,620,319,'领取页面',2)+R(654,620,350,40,'#fff',7,'#708ab7')
 return s+T(829,646,'复制链接',16,'#476394',600,'middle',322)+mark(654,620,350,40,3)
})

add('account','subscription-preview','同时预览 Fusion 和 Edge','订阅管理 → 编辑 → 节点筛选',[
 ['选择第三方客户端','预览汇总各 App 的节点，实际可用节点以 App 更新结果为准'],
 ['同时保留两条线路','把 Edge 和 Fusion 都设为仅保留，检查预计保留数量'],
 ['核对目标节点','确认后在 App 更新订阅。同一地址的所有设备共用筛选']
],()=>website('订阅管理')+R(245,303,808,450,'#fff',12,'#d5deea')
 +T(276,345,'节点筛选',22,'#405675',650)+T(1018,345,'清除筛选',16,'#4c74d8',500,'end')
 +webField(276,381,735,'预览客户端','第三方客户端',1)+T(989,420,'▾',17,'#405675')
 +T(277,479,'预计保留',17,'#657b97')+T(408,479,'2 / 3',18,'#405675',650)
 +T(276,530,'线路',17,'#405675',600)+chips(383,506,['Edge','Home ISP','Fusion'],[0,2])+mark(381,504,362,40,2)
 +T(276,582,'节点预览',17,'#405675',600)+L(276,599,1010,599)
 +T(287,632,'✓   Fusion · Hong Kong',18,'#278064',600)+T(287,668,'✓   Edge · Tokyo',18,'#278064',600)
 +mark(278,609,414,70,3)+webButton(854,691,155,'确认'))

add('account','subscription-reset','更换泄露的订阅地址','订阅管理 → 第三方客户端订阅 → 更换地址',[
 ['确认泄露的地址','示例中为手机订阅，其他订阅地址保持不变'],
 ['同时重置连接凭据','只更换地址不能停用已下载的节点配置'],
 ['确认更换','在使用旧地址的设备换上新地址，再刷新所有客户端']
],()=>website('订阅管理')+R(245,306,808,410,'#fff',12,'#d5deea')
 +T(277,358,'更换订阅地址',23,'#405675',650)+L(276,383,1022,383)
 +T(277,428,'旧地址将失效，节点筛选、加密设置和令牌绑定会保留',17,'#596b85')
 +T(289,491,'手机订阅',20,'#405675',600)+mark(279,458,255,47,1)
 +R(287,556,22,22,'#4c74d8',5)+check(292,560,'#fff')
 +T(325,573,'同时重置账户连接凭据（所有客户端都需刷新）',17,'#405675',500,'start',656)+mark(278,540,718,53,2)
 +L(276,621,1022,621)+T(749,674,'取消',17,'#596b85')+webButton(830,648,171,'更换地址',3))

add('account','delete-account','核对账户后再确认注销','网站 → 账户设置 → 前往注销',[
 ['核对账号和损失','核对账户邮箱，余额、佣金和套餐会作废，记录会删除'],
 ['完成两项验证','验证身份后，还需填写账户邮箱收到的验证码'],
 ['确认永久删除','仅在接受后果时勾选并确认删除']
],()=>{
 let s=website('注销账户')+R(245,295,808,456,'#fff',12,'#d5deea')
 s+=T(273,340,'要注销的账户',21,'#405675',600)+T(273,377,'reader@example.com',20,'#405675')
 s+=T(273,414,'注销后无法恢复，余额和佣金不予退还',18,'#94571f')+mark(263,309,752,119,1)
 s+=T(273,474,'Passkey 已验证',19,'#32765e',600)+webField(273,516,425,'邮箱验证码','—')
 s+=webButton(734,526,267,'发送验证码')+mark(263,490,752,96,2)
 s+=R(275,626,20,20,'#fff',3,'#8b9ab0')+T(310,643,'我已了解删除账户的后果，确认要删除我的账户',16,'#596b85',400,'start',681)
 s+=R(273,680,728,41,'#d5dade',7)+T(637,706,'确认删除',16,'#56606b',600,'middle')
 return s+mark(264,610,751,120,3)
})

add('account','uhd','选择兑换或关联 UHD 账户','网站 → 权益中心 → Emby',[
 ['核对权益额度与天数','首次兑换需要有效套餐，普通账户使用权益额度'],
 ['没有 UHD 账户','选择立即兑换，设置 UHD 用户名和密码'],
 ['已有 UHD 账户','选择关联已有账户，验证通过后无需消耗额度']
],()=>{
 let s=website('权益中心')+R(245,302,808,425,'#fff',12,'#d5deea')
 s+=T(275,356,'Emby',28,'#405675',650)+L(275,380,1018,380)
 s+=T(275,430,'兑换 Emby 权益',23,'#405675',600)+T(275,479,'5 枚权益额度兑换 365 天 Emby 服务',19,'#405675')+mark(266,445,748,52,1)
 s+=T(275,547,'UHD 账号到期后会自动删除',17,'#94571f')
 s+=webButton(275,596,285,'立即兑换',2)+R(610,596,385,40,'#fff',7,'#708ab7')
 s+=T(802,622,'关联已有 UHD 账号',17,'#476394',600,'middle',360)+mark(610,596,385,40,3)
 return s+T(275,685,'已有 UHD 账号可直接关联，不消耗额度',17,'#596b85')
})

add('account','commission','确认提现金额与欠费抵扣','网站 → 提现或转入余额 → 申请提现',[
 ['核对网络与地址','选择收款方支持的同一网络，逐字核对完整地址'],
 ['核对实际到账','示例申请 ¥200，扣除 ¥20 手续费后为 ¥180 等值 USDT'],
 ['核对佣金总扣减','示例先用 ¥10 抵扣欠费，佣金共减少 ¥210']
],()=>{
 let s=website('申请提现')+R(245,299,808,439,'#fff',12,'#d5deea')
 s+=T(275,350,'确定提现 ¥200.00 吗？',24,'#405675',600)
 s+=T(275,410,'通过 TRC-20 提现到收款地址',19,'#405675')+T(275,445,'（地址已省略）',16,'#657b97')+mark(265,374,749,86,1)
 s+=T(275,514,'手续费 ¥20.00，实际到账 ¥180.00',21,'#405675',600)+mark(265,477,749,58,2)
 s+=T(275,591,'账户余额欠费，先用佣金抵扣 ¥10.00',18,'#94571f')
 s+=T(275,627,'佣金共减少 ¥210.00',20,'#94571f',600)+mark(265,552,749,91,3)
 return s+T(275,697,'用 Passkey 或当前密码验证',17,'#596b85')
})

add('account','relay-fallback','目标故障时是否允许入口出站','网站 → 内部中继 → 编辑单条规则',[
 ['核对入口和目标','客户端连入口，目标提供原定出口'],
 ['固定出口保持关闭','匹配规则没有可用目标时，阻止新连接'],
 ['开启前核对出口要求','开启后可能改用入口 IP；保存后用新连接检查']
],()=>{
 let s=website('编辑单条规则')+R(245,300,808,445,'#fff',12,'#d5deea')
 s+=webField(275,351,352,'入口节点','香港 · 示例 A')+webField(664,351,345,'目标节点','日本 · 示例 B')+mark(263,321,755,102,1)
 s+=T(275,486,'目标不可用时允许入口直接出站',20,'#405675',600,'start',720)
 s+=toggle(276,510,false)+mark(265,450,750,100,2)
 s+=T(275,609,'没有可用目标时阻止连接',18,'#596b85')
 s+=T(275,647,'开启后可能使用入口 IP',18,'#94571f')+mark(265,566,750,94,3)
 return s+webButton(805,680,202,'保存修改')
})

add('account','crypto-feedback','找到未到账反馈按钮并提交原交易','网站 → 收银台 → 虚拟币订单记录 → 未到账反馈',[
 ['在完整收银台找原订单','付款区域下方显示记录；付款弹窗不显示此列表'],
 ['填写原交易的哈希','创建满 3 分钟可提交，首次反馈限创建后 48 小时内'],
 ['提交后按结果继续','待确认时核对金额；自动核查或审核中无需重提']
],()=>website('收银台')+R(245,303,808,162,'#fff',12,'#d5deea')+T(267,338,'虚拟币订单记录',22,'#405675',600)+T(267,375,'订单号',16,'#657b97')+T(535,375,'充值金额',16,'#657b97')+T(267,422,'EXAMPLE-ORDER',19,'#405675')+T(535,422,'CNY 80.00',19,'#405675')+webButton(777,392,253,'未到账反馈',1)+R(245,485,808,266,'#fff',12,'#d5deea')+T(267,520,'充值核查与反馈',22,'#405675',600)+webField(267,552,763,'交易哈希（TxID）','TRANSACTION-HASH-PLACEHOLDER',2)+T(267,643,'问题描述（选填，最多 1000 字）',16,'#596b85',600)+R(267,655,490,71,'#fff',7,'#d5deea')+T(280,686,'付款时间、网络及问题（选填）',16,'#657b97',400,'start',464)+webButton(787,686,243,'提交核查',3))

add('account','activity','在最近活动中找到请求与节点','网站 → 账户信息 → 最近活动记录',[
 ['先对照发生时间','图中为虚构分钟记录，按问题发生的时区核对'],['看活动请求与节点数','长连接、活动请求与 Working nodes 是不同数据'],['点节点数展开详情','核对当时使用哪些节点，再与客户端记录对照']
],()=>website('账户信息')+R(245,305,808,91,'#fff',12)+T(271,338,'最近活动',17,'#657b97')+T(271,375,'2',26,'#476994',650)+T(537,338,'订阅访问',17,'#657b97')+T(537,375,'1',26,'#476994',650)+T(804,338,'登录记录',17,'#657b97')+T(804,375,'1',26,'#476994',650)+R(245,420,808,280,'#fff',12)+T(267,457,'最近活动记录',21,'#405675',600)+R(245,475,808,43,'#edf2fa',0)+T(265,503,'长连接',16)+T(412,503,'活动请求',16)+T(567,503,'Working nodes',16)+T(763,503,'上行/下行',16)+T(936,503,'时间',16)+T(275,557,'8',19)+T(437,557,'24',19)+T(620,557,'2 ⌄',19,'#4277c8',600)+mark(602,529,66,42,3)+T(753,557,'1 / 5 MiB',17)+T(925,557,'10:00',17)+mark(909,529,105,42,1)+mark(402,480,312,34,2)+R(551,582,331,89,'#f0f5fd',9)+T(570,617,'香港 · 示例 A',18)+T(570,650,'日本 · 示例 B',18))

add('account','tokens','重新生成 Token 或让一次登录下线','网站 → Access Token 管理',[
 ['按备注和尾号找到 Token','完整内容只在新增和重新生成时显示一次'],['重新生成换一个新值','备注、有效期和订阅都不变，旧值失效'],['单独操作：让登录下线','仅在要撤销登录时使用，共用该登录的设备都要重新登录']
],()=>website('Access Token')+R(245,305,808,196,'#fff',12)+T(267,343,'Access Token',21,'#405675',600)+R(267,362,763,43,'#f6f8fc',7,'#d9e1ed')+T(284,390,'家里路由器',18)+webButton(808,363,126,'重新生成',2)+T(950,390,'删除',17,'#bb636f')+T(284,443,'Token 尾号',16,'#657b97')+R(376,421,62,30,'#f1f5fb',6,'#d9e1ed')+T(407,442,'9f3c',16,'#202124',500,'middle')+mark(276,419,170,34,1)+T(284,480,'用这个 Token 登录的设备：oixClash · 路由器',15,'#657b97')+R(245,521,808,204,'#fff',12)+T(267,559,'已登录的客户端',21,'#405675',600)+R(267,578,763,43,'#f6f8fc',7,'#d9e1ed')+T(284,606,'oixFlow',18,'#202124',600)+T(370,606,'2 台设备',15,'#74859a')+T(284,650,'iPhone',18,'#202124',600)+T(284,676,'2026-11-23 登录 · 最近使用：今天 09:12',15,'#657b97')+T(284,704,'Apple TV 也在使用这个登录',15,'#657b97')+R(920,642,94,34,'#fff',7,'#e3a1aa')+T(967,665,'下线',16,'#bb636f',600,'middle',80)+mark(920,642,94,34,3))

function routeTabs(active) {
 // 只画分组，一行放不下全部分页
 const group=[2,2,1,3,3,3][active]
 const tabs=['总览','协议','转发','出口']
 let s=R(245,300,808,43,'#fff',8,'#d5deea')
 tabs.forEach((label,i)=>{const x=249+i*200;s+=(i===group?R(x,304,200,35,'#e2edff',6):'')+T(x+100,327,label,15,i===group?'#326cc4':'#657b97',i===group?600:400,'middle',190)})
 return s
}

add('account','relay','在路径编辑器排列入口与出口','网站 → 流量路由 → 转发 → 内部中继 → 添加路径',[
 ['按经过顺序选节点','客户端连接入口，最后一个节点访问目标'],['需要时加入中间跳','按需调整顺序，路径图不代表实时连通'],['保存前检查影响','若影响共用路段，先核对再确认保存']
],()=>{
 let s=website('添加路径')+routeTabs(0)+webField(247,376,357,'优先级','低')
 s+=R(245,452,471,318,'#fff',12)+T(267,485,'节点顺序',20,'#405675',600)
 const nodes=[['入口节点','香港 · 示例 A'],['中继节点 1','日本 · 示例 B'],['出口节点','新加坡 · 示例 C']]
 nodes.forEach(([label,name],i)=>{
  const y=512+i*72
  s+=webField(268,y,320,label,name,i===0?1:undefined)+T(607,y+40,'↑  ↓  ×',16,'#7b8ba2')
 })
 s+=webButton(268,724,154,'添加节点')+R(739,452,314,239,'#fff',12)+T(762,486,'预览路径',20,'#405675',600)
 nodes.forEach(([,name],i)=>{s+=T(764,526+i*62,name,18);if(i<2)s+=T(782,557+i*62,'↓',22,'#4c74d8')})
 return s+mark(750,501,286,163,2)+webButton(742,724,190,'保存路径',3)
})

add('account','cusrelay','填写外部中继目标与模式','网站 → 流量路由 → 转发 → 外部中继 → 添加中继规则',[
 ['先选可用入口','个人端口只读，入口不能已有冲突规则'],
 ['填写真实服务端口','图为协议转换，端口提示不代表目标可达'],
 ['核对模式后保存','协议保持需运行安装指令，保存后更新订阅']
],()=>{
 let s=website('添加外部中继')+routeTabs(1)+R(245,360,808,415,'#fff',12,'#d5deea')
 s+=webField(267,389,489,'入口节点','香港 · 示例 A',1)+webField(781,389,249,'入口端口','20000')
 s+=webField(267,477,489,'目标地址','relay.example.com')+webField(781,477,249,'目标端口','22',2)
 s+=webField(267,565,357,'备注','SSH 示例')+webField(649,565,381,'仅转发指定域名/IP','留空转发全部访问')
 s+=R(267,650,18,18,'#fff',3,'#9daec5')+T(301,666,'协议保持模式',17,'#445a77',600)+mark(259,641,385,39,3)
 s+=T(267,704,'未勾选：入口解密后转发 TCP / UDP',16,'#657b97')+webButton(827,724,203,'添加中继规则')
 return s
})

add('account','media-unlock','按节点和服务选择流媒体地区','网站 → 流量路由 → 出口 → 流媒体解锁',[
 ['找到实际使用的节点','节点较多时可搜索，每个服务单独设置'],
 ['选择地区并等待保存','选择后自动保存，跟随节点默认可清除偏好'],
 ['账户级开关在总览','屏蔽 STUN 等开关在流量路由总览，与节点地区分别生效']
],()=>{
 let s=website('流媒体解锁')+routeTabs(5)+R(245,365,808,270,'#fff',12,'#d5deea')
 s+=T(267,400,'流媒体解锁',21,'#405675',600)+T(267,432,'功能公测中，目前仅部分节点支持',15,'#657b97')
 s+=R(246,453,806,37,'#edf2fa',0)+T(267,478,'节点',16,'#5c6e89',600)+T(627,478,'示例流媒体 A',16,'#5c6e89',600,'middle')+T(902,478,'示例流媒体 B',16,'#5c6e89',600,'middle')
 ;['香港 · 示例 A','香港 · 示例 B'].forEach((name,i)=>{
  const y=491+i*66,set=i===0
  s+=T(267,y+38,name,18,'#405675',600)
  s+=R(505,y+13,245,40,set?'#eaf1ff':'#fff',7,set?'#a9c3ee':'#d5deea')+T(518,y+39,set?'日本':'跟随节点默认',17,set?'#326cc4':'#445a77',set?600:400)+T(733,y+39,'⌄',17,'#657b97')
  s+=R(775,y+13,255,40,'#fff',7,'#d5deea')+T(788,y+39,'跟随节点默认',17,'#445a77')+T(1013,y+39,'⌄',17,'#657b97')
  if(i===0)s+=T(505,y+65,'已保存',13,'#38836e')
 })
 s+=mark(259,503,190,41,1)+mark(499,500,257,62,2)+mark(249,302,200,39,3)
 return s
})

function routeSettings(title, active, count) {
 let s=website(title)
 s+=routeTabs(active)
 s+=R(245,365,808,410,'#fff',12,'#d5deea')+T(267,400,title,21,'#405675',600)
 s+=T(267,435,'修改后自动保存',16,'#657b97')+T(267,470,'使用说明与注意事项 ▾',15,'#326cc4',600)
 s+=R(267,497,400,39,'#f7f9fc',6,'#d5deea')+T(283,523,'⌕ 香港',17,'#445a77')
 ;[['全部',count,true],['已开启',active===4?1:2,false],['未开启',active===4?2:1,false],['不可用',0,false]].forEach(([label,n,on],i)=>{const x=680+i*88;s+=R(x,500,84,33,on?'#e2edff':'#fff',16,on?'#a9c3ee':'#d5deea')+T(x+42,522,`${label} ${n}`,14,on?'#326cc4':'#657b97',600,'middle',76)})
 return s
}

add('account','http3','设置 HTTP/3 与智能回退','网站 → 流量路由 → 协议 → Hollow',[
 ['核对节点与独享 IP','普通节点按项设置；独享 IP 按完整地址分别设置'],
 ['选择智能回退','默认关闭，先在常用节点尝试；UDP 转发不受影响'],
 ['保存后更新客户端订阅','回退只在建连时选用连接方式，旧连接不会迁移']
],()=>{
 let s=routeSettings('Hollow',2,3)
 s+=R(246,573,806,37,'#edf2fa',0)+R(267,583,17,17,'#fff',3,'#9daec5')+T(293,598,'节点',16,'#5c6e89',600)+T(860,598,'HTTP/3',16,'#5c6e89',600,'middle')
 const names=['香港 · 示例 A','香港 · 示例 B','香港 · 独享 IP - 192.0.2.10']
 names.forEach((name,i)=>{
  const y=611+i*54
  s+=R(267,y+15,17,17,'#fff',3,'#9daec5')+T(296,y+(i===1?21:31),name,17,'#314f78',600,'start',409)
  if(i===1)s+=T(296,y+47,'已保存，请更新客户端订阅',14,'#38836e')
  s+=segmented(700,y+7,330,['关闭','智能回退','仅 HTTP/3'],i)
  if(i<2)s+=L(264,y+53,1034,y+53)
 })
 return s+mark(291,722,300,43,1)+mark(806,669,114,43,2)+mark(291,698,240,21,3)
})

add('account','ipv4-only','搜索并批量开启 IPv4 Only','网站 → 流量路由 → 出口 → IPv4 Only',[
 ['搜索与筛选节点','列表不分页；全选覆盖所有符合筛选条件的可用节点'],
 ['核对应用数量再执行','示例选中两个未开启节点，选择开启所选并应用'],
 ['等待同步后重新连接','旧连接不会立即切换，无需更新订阅；仅限制目标出口']
],()=>{
 let s=routeSettings('IPv4 Only',4,3)+mark(263,493,771,47,1)
 s+=R(246,560,806,50,'#edf2fa',0)+R(267,577,17,17,'#4c74d8',3,'#9daec5')+L(271,585,280,585,'#fff',2)+T(296,592,'已选 2 个节点',15,'#445a77',600)
 s+=R(649,567,182,36,'#fff',6,'#d5deea')+T(662,591,'开启所选 ▾',15,'#445a77')+webButton(845,565,187,'应用到 2 个节点',2)
 ;['香港 · 示例 A','香港 · 示例 B','香港 · 示例 C'].forEach((name,i)=>{
  const y=611+i*54,on=i===2
  s+=R(267,y+15,17,17,on?'#fff':'#4c74d8',3,'#9daec5')+(on?'':check(268,y+18,'#fff'))+T(296,y+31,name,18,'#314f78',600)+toggle(921,y+10,on)
  if(i<2)s+=L(264,y+53,1034,y+53)
 })
 return s+mark(909,615,74,43,3)
})

add('account','warp','核对 WARP 回退与 IPv4 Only 联动','网站 → 流量路由 → 出口 → WARP',[
 ['启用前核对中继影响','开启 WARP 会删除冲突中继，关闭后不会恢复'],
 ['按需求选择智能回退','WARP 不可用时允许使用节点普通出口，IP 或地区可能变化'],
 ['IPv4 Only 优先','此行出口偏好不可切换，点击管理；关闭后恢复原偏好']
],()=>{
 let s=routeSettings('WARP',3,3)
 s+=R(246,573,806,37,'#edf2fa',0)+R(267,583,17,17,'#fff',3,'#9daec5')+T(293,598,'节点',16,'#5c6e89',600)+T(582,598,'WARP',16,'#5c6e89',600,'middle')+T(724,598,'智能回退',15,'#5c6e89',600,'middle',142)+T(925,598,'出口偏好',15,'#5c6e89',600,'middle',174)
 ;['香港 · 示例 A','香港 · 示例 B','香港 · 示例 C'].forEach((name,i)=>{
  const y=611+i*54,on=i!==2
  s+=R(267,y+15,17,17,'#fff',3,'#9daec5')+T(296,y+31,name,18,'#314f78',600)+toggle(557,y+10,on)
  if(!on)s+=T(724,y+31,'—',18,'#8b9ab0',400,'middle')+T(925,y+31,'—',18,'#8b9ab0',400,'middle')
  else{
   s+=toggle(699,y+10,i===1)
   if(i===1)s+=R(861,y+8,128,33,'#e2edff',7)+T(925,y+31,'IPv4 Only',16,'#326cc4',600,'middle')
   else s+=segmented(841,y+6,168,['IPv4','IPv6'],1)
  }
  if(i<2)s+=L(264,y+53,1034,y+53)
 })
 return s+mark(549,615,66,43,1)+mark(691,669,66,43,2)+mark(855,670,140,39,3)
})

add('account','nodes','在节点列表查看具体节点','网站 → 节点列表 → 节点卡片',[
 ['先选择有权限的节点','按需要的地区和线路查找，列表取决于账户'],['查看倍率与连接方式','展开目标节点，按客户端支持的方式获取信息'],['回到客户端验证','更新托管节点后选择它，连接记录核对实际出口']
],()=>website('节点列表')+R(245,306,808,58,'#fff',10)+T(267,344,'⌕ 搜索节点',19,'#8b9ab0')+R(245,389,808,268,'#fff',12)+T(272,434,'香港 · 示例 A',25,'#355681',650)+mark(265,406,345,41,1)+T(274,480,'Fusion  ·  香港',18,'#6d83a1')+R(270,506,260,48,'#edf4ff',9)+T(289,537,'倍率 1×（示例）',18,'#4c71a5')+mark(267,504,270,53,2)+webButton(271,583,158,'配置信息'))

add('account','ticket','在服务单说明付款与套餐状态','网站 → 服务单 → 新建服务单',[
 ['选择购买／支付问题','若同一问题已有未关闭的服务单，直接在原单补充'],
 ['写清两份记录','写明订单号、付款时间，以及充值记录和套餐管理分别显示什么'],
 ['核对后再提交','截图先遮住凭据和个人信息，勾选确认后等待倒计时']
],()=>{
 let s=website('新建服务单')+webField(246,317,372,'问题类型','购买／支付问题',1)+webField(646,317,406,'标题','未见套餐')
 s+=T(247,463,'问题描述',17,'#596b85',600)+R(246,482,806,144,'#fff',7,'#d5deea')
 s+=T(267,522,'示例订单 EX-0001，09:10（UTC+8）付款',17,'#405675')
 s+=T(267,560,'充值记录显示已到账，套餐管理没有新记录',17,'#405675')
 s+=T(267,598,'收到付款后自动购买未完成的通知',17,'#405675')+mark(246,482,806,144,2)
 s+=R(248,678,19,19,'#4c74d8',3)+check(251,681,'#fff')
 s+=T(282,694,'我已按「用户指南」完成配置与排查',15,'#596b85',400,'start',560)
 return s+webButton(871,667,180,'提交服务单',3)
})

add('openclash','running','确认正在运行专用配置','LuCI → 服务 → OpenClash → 运行状态',[
 ['核对专用配置文件','账户登录成功后会下载并选中 oixCloud.yaml'],['切换后等待重启','正在用其他配置时才需手动切换'],['核对内核与实际设备','内核版本含 oix；在局域网设备验证规则和出口']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)+T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(333,166,'OpenClash',19,'#fff')+T(63,231,'OpenClash',30,'#333',650)+segmented(64,261,991,['运行状态','插件设置','配置订阅','配置管理'],0)+R(64,329,991,139,'#fff',8,'#ddd')+T(86,366,'运行状态',20,'#444',600)+T(86,417,'运行中',19,'#3c9d75',600)+T(331,417,'内核版本：mihomo oix（示例）',18,'#666')+mark(320,390,540,42,3)+R(64,499,991,176,'#fff',8,'#ddd')+T(86,538,'配置文件',20,'#444',600)+T(89,592,'oixCloud.yaml',22,'#466b96',600)+mark(81,562,449,43,1)+webButton(877,564,128,'切换',2)+T(89,644,'规则模式  ·  按当前配置运行',18,'#777'))

add('openclash','filter','筛选后更新托管配置','插件设置 → oixCloud',[
 ['在网站筛选','点节点筛选，预览后保存，再回到这页'],
 ['点更新配置','正在运行专用配置时会重启并加载新配置'],
 ['核对当前配置','在运行状态确认 oixCloud.yaml，其他配置仍可手动切换']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
 +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(333,166,'OpenClash',19,'#fff')
 +T(63,231,'OpenClash',30,'#333',650)+segmented(64,261,991,['运行状态','插件设置','配置订阅','配置管理'],1)+badge(278,256,3)
 +R(72,345,975,302,'#fff',13,'#d7dce1')+T(102,402,'oixCloud',27,'#25384a',650)+T(102,450,'reader@example.com',21,'#435b70')
 +webButton(102,515,170,'更新配置',2)+webButton(294,515,160,'节点筛选',1)+webButton(476,515,166,'试试手气')+webButton(664,515,228,'官方网站'))

add('openclash','version','在版本更新中升级或更换 oix 内核','LuCI → 服务 → OpenClash → 插件设置 → 版本更新',[
 ['核对 CPU 编译版本','页面顶部显示当前架构，如 linux-arm64 或 linux-amd64-v1'],
 ['点击版本更新内核','登录后点内核列的版本链接，核对下载日志'],
 ['核对安装结果','更新后检查版本与连接；小闪存模式使用临时目录']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)+T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(333,166,'OpenClash',19,'#fff')+T(63,231,'OpenClash',30,'#333',650)+segmented(64,261,991,['运行状态','插件设置','配置订阅','配置管理'],1)+R(64,329,991,100,'#fff',8,'#ddd')+T(86,364,'CPU 架构与编译版本',18,'#444',600)+T(86,404,'CPU 架构：ARMv8 Processor rev 4 (aarch64)  ·  编译版本：linux-arm64',18,'#333')+mark(500,380,210,38,1)+R(64,449,991,220,'#fff',8,'#ddd')+T(86,484,'内核与版本更新',18,'#444',600)+T(86,530,'下载地址',18,'#666')+T(330,530,'OpenClash 插件',18,'#666')+T(650,530,'内核',18,'#666')
 +T(86,590,'GitHub',18,'#333')+T(330,590,'v0.48.024',18,'#3264b8')+T(650,590,'alpha-oix-示例',18,'#3264b8',600)+mark(638,561,222,43,2)
 +T(86,645,'目标路径：/etc/openclash/core/clash_meta (权限 4755)',17,'#777')+mark(80,625,580,35,3))

add('flclash','windows-dll','Windows 缺少运行库排查与修复','Windows → 系统错误弹窗 → 安装 VC++ 运行库',[
 ['确认缺失的运行库文件','弹窗提示由于找不到 VCRUNTIME140.dll 或 MSVCP140.dll 无法继续'],
 ['安装官方运行库安装包','从微软官网下载对应架构（x64 / ARM64）的 Visual C++ 运行库并安装'],
 ['完成安装并重新启动','安装或修复完成后重新启动 FlClash 即可正常打开']
],()=>R(30,130,1060,653,'#edf2f9',15)+R(30,743,1060,40,'#ffffffcc',0,'#d5dce6')+T(55,768,'⊞  ⌕',20,'#0078d4')+T(1040,768,'10:00',16,'#333',400,'end')+R(120,180,430,220,'#fff',10,'#868686')+R(120,180,430,36,'#eaeaea',10)+T(140,204,'FlClash.exe - 系统错误',16,'#111',600)+T(530,204,'✕',16,'#666')+circ(155,255,18,'#c42b1c')+T(155,262,'✕',18,'#fff',600,'middle')+lines(190,245,'由于找不到 VCRUNTIME140.dll，无法继续执行代码。重新安装程序可能会解决此问题。',15,'#111',20)+mark(135,225,400,100,1)+R(440,355,90,32,'#e1e1e1',5,'#adadad')+T(485,376,'确定',15,'#111',400,'middle')+R(575,180,460,330,'#f9f9f9',10,'#7b7b7b')+R(575,180,460,36,'#e8e8e8',10)+T(595,204,'Microsoft Visual C++ 2015-2022 Redistributable (x64)',14,'#111',600)+T(1015,204,'✕',16,'#666')+T(605,255,'Microsoft Visual C++ 2015-2022',20,'#0067b8',600)+T(605,282,'Redistributable (x64) - 14.40.33810',16,'#555')+T(605,330,'请在安装前阅读许可条款并勾选同意：',15,'#333')+R(605,355,18,18,'#0067b8',3)+check(607,357,'#fff')+T(635,370,'我同意许可条款和条件',15,'#333')+R(830,460,95,35,'#0067b8',5)+T(877,483,'安装',16,'#fff',500,'middle')+mark(820,450,115,50,2)+R(935,460,85,35,'#e1e1e1',5,'#adadad')+T(977,483,'关闭',16,'#111',400,'middle')+R(120,430,430,220,'#1e1e1e',10,'#333')+T(140,460,'Windows PowerShell (管理员)',15,'#aaa')+T(140,500,'PS C:\\> winget install Microsoft.VCRedist.2015+.x64',16,'#e5e5e5')+T(140,540,'正在寻找包... 找到：Microsoft Visual C++ 2015-2022',14,'#6a9955')+T(140,570,'正在下载与安装... 已成功安装',14,'#6a9955')+mark(130,480,410,40,3))



add('helper','linux','Linux / Docker Helper 运行与状态检查','Linux 终端 → Docker Compose → 状态检查',[
 ['先验证配置文件','先检查配置格式和文件读取权限'],
 ['启动容器并查看状态','使用 docker compose up -d 启动后台容器并确认端口映射'],
 ['核对上次刷新','核对结果、时间和数量，再实测连接']
],()=>R(30,130,1060,653,'#1e222b',15)+R(30,130,1060,38,'#2d323f',14)+circ(50,149,6,'#e06c75')+circ(70,149,6,'#e5c07b')+circ(90,149,6,'#98c379')+T(560,154,'user@linux-server: ~/helper',14,'#abb2bf',500,'middle')+T(55,205,'user@linux-server:~/helper$ docker compose run --rm --no-deps helper --check-config --config /config/config.json',16,'#61afef',600)+T(55,238,'配置有效',15,'#98c379')+mark(50,185,980,65,1)+T(55,295,'user@linux-server:~/helper$ docker compose up -d',16,'#61afef',600)+T(55,325,'[+] Running 1/1',15,'#abb2bf')+T(55,348,' ✔ Container oixcloud-helper  Started                                    0.4s',15,'#98c379')+T(55,385,'user@linux-server:~/helper$ docker compose ps',16,'#61afef',600)+T(55,413,'NAME                  STATUS               PORTS',14,'#7f848e')+T(55,438,'oixcloud-helper        Up 2 minutes         6172/tcp, 7200-7399/tcp, 10000-10099/udp',14,'#e5c07b')+mark(50,275,980,180,2)+T(55,500,'user@linux-server:~/helper$ docker compose exec helper oixcloud-external-proxy-program --action status',16,'#61afef',600)+T(55,532,'{',15,'#abb2bf')+T(75,556,'"ready": true,',15,'#98c379')+T(75,580,'"mode": "map",',15,'#98c379')+T(75,604,'"nodeCount": 12,',15,'#e5c07b')+T(75,628,'"mappingCount": 12,',15,'#98c379')+T(75,652,'"nodeRefreshResult": "ok",',15,'#98c379')+T(75,676,'"lastSuccessAt": "2026-12-23T09:40:00Z"',15,'#98c379')+T(55,700,'}',15,'#abb2bf')+mark(50,480,980,238,3))

add('start','concepts','流量接管、分流规则与节点调度模型','本地客户端 → 分流规则 → 策略组 → 节点出口',[
 ['流量接管（第一步）','通过系统代理、VPN 或 TUN 虚拟网卡将本机应用网络请求捕获到客户端'],
 ['分流规则匹配（第二步）','根据域名或 IP 目标，结合模式（规则／全局／直连）决定走向与目标策略组'],
 ['策略组与出口调度（第三步）','策略组根据自动优选、手动指定或代理链，经由专线与节点出口访问目标']
],()=>{
 let s=R(30,130,1060,653,'#f8fafc',15,'#e2e8f0')
 s+=R(55,165,225,580,'#fff',14,'#cbd5e1')+R(55,165,225,48,'#f1f5f9',14)+T(167,196,'1. 本机流量接管',18,'#1e293b',600,'middle')
 s+=T(75,245,'应用网络请求',16,'#334155',600)+R(75,260,185,42,'#f8fafc',8,'#e2e8f0')+T(90,287,'浏览器 / 办公 / 游戏',14,'#64748b')
 s+=T(75,340,'客户端接管方式',16,'#334155',600)
 s+=R(75,355,185,42,'#eff6ff',8,'#93c5fd')+T(90,382,'系统代理 (HTTP/SOCKS5)',13,'#1d4ed8')
 s+=R(75,405,185,42,'#eff6ff',8,'#93c5fd')+T(90,432,'TUN 虚拟网卡 (可排除)',13,'#1d4ed8')
 s+=R(75,455,185,42,'#eff6ff',8,'#93c5fd')+T(90,482,'VPN 配置 (iOS / 移动端)',13,'#1d4ed8')+mark(65,325,205,185,1)
 s+=lines(75,545,'将本机请求捕获并送入客户端核心路由引擎',14,'#64748b',15)
 s+=T(292,430,'➔',26,'#94a3b8','middle')
 s+=R(305,165,235,580,'#fff',14,'#cbd5e1')+R(305,165,235,48,'#f1f5f9',14)+T(422,196,'2. 分流规则匹配',18,'#1e293b',600,'middle')
 s+=T(325,245,'出站工作模式',16,'#334155',600)+segmented(325,260,195,['规则','全局','直连'],0)
 s+=T(325,340,'规则命中判定',16,'#334155',600)
 s+=R(325,355,195,42,'#f0fdf4',8,'#86efac')+T(340,382,'DOMAIN-SUFFIX: 代理',13,'#166534')
 s+=R(325,405,195,42,'#fef2f2',8,'#fca5a5')+T(340,432,'GEOIP,CN: 直连 (Direct)',13,'#991b1b')
 s+=R(325,455,195,42,'#f8fafc',8,'#cbd5e1')+T(340,482,'MATCH: 兜底策略组',13,'#475569')+mark(315,325,215,185,2)
 s+=lines(325,545,'自上而下逐条匹配，首条命中即决定流量去向',14,'#64748b',16)
 s+=T(552,430,'➔',26,'#94a3b8','middle')
 s+=R(565,165,235,580,'#fff',14,'#cbd5e1')+R(565,165,235,48,'#f1f5f9',14)+T(682,196,'3. 策略组与链式代理',18,'#1e293b',600,'middle')
 s+=T(585,245,'出口调度策略',16,'#334155',600)
 s+=R(585,260,195,42,'#faf5ff',8,'#d8b4fe')+T(600,287,'自动测速 (URL Test)',14,'#6b21a8')
 s+=R(585,310,195,42,'#faf5ff',8,'#d8b4fe')+T(600,337,'故障转移 / 负载均衡',14,'#6b21a8')
 s+=T(585,385,'多跳链路组合',16,'#334155',600)
 s+=R(585,400,195,65,'#fff7ed',8,'#fed7aa')+T(600,425,'链式代理 / 内部中继',13,'#9a3412',600)+T(600,450,'专线首跳 ➔ 家宽落地',13,'#c2410c')+mark(575,370,215,105,3)
 s+=lines(585,510,'动态检测节点健康度，支持专线高速中转与代理链',14,'#64748b',16)
 s+=T(812,430,'➔',26,'#94a3b8','middle')
 s+=R(825,165,235,580,'#fff',14,'#cbd5e1')+R(825,165,235,48,'#f1f5f9',14)+T(942,196,'4. 节点出口与目标',18,'#1e293b',600,'middle')
 s+=T(845,245,'节点落地网络',16,'#334155',600)
 s+=R(845,260,195,40,'#f0f9ff',8,'#bae6fd')+T(860,286,'Fusion / GIA (专网优化)',13,'#0369a1')
 s+=R(845,308,195,40,'#f0f9ff',8,'#bae6fd')+T(860,334,'IXP (云网互联)',13,'#0369a1')
 s+=R(845,356,195,40,'#f0fdf4',8,'#bbf7d0')+T(860,382,'Home ISP (家庭宽带住宅 IP)',13,'#15803d')
 s+=T(845,430,'最终访问目标',16,'#334155',600)
 s+=R(845,445,195,40,'#f8fafc',8,'#cbd5e1')+T(860,471,'Google / YouTube / GitHub',13,'#475569')
 s+=R(845,493,195,40,'#f8fafc',8,'#cbd5e1')+T(860,519,'海外电商 / 银行支付 / 流媒体',13,'#475569')
 s+=lines(845,565,'经由所选出口 IP 访问目标互联网服务',14,'#64748b',16)
 return s
})

add('apple-tv','routing','用遥控器选择出口','主页 → 当前节点卡片 → 选择代理',[
 ['打开主页的节点卡片','点节点或链名即可选用；有可用成员时也可选自动优选'],
 ['选择已有的链','本地配置可在电视编辑，镜像时从发布设备同步'],
 ['为服务选策略组','在设置中选规则模式，再到路由规则为规则集指定组']
],()=>R(30,130,1060,653,'#e9edf4',16)+T(84,206,'选择代理',38,'#25354d',650)
 +T(1036,205,'全部测试',20,'#42668e',500,'end')+badge(64,193,1)
 +R(80,254,960,76,'#f8faff',13)+T(111,302,'自动优选 · URL Test',25,'#344961',550)
 +T(85,394,'链式代理',20,'#657a91',550)+R(80,418,960,76,'#fff',13,'#b6c8df')
 +T(110,467,'工作代理链',26,'#263951',600)+mark(80,418,960,76,2)
 +T(85,555,'oixCloud',20,'#657a91',550)+R(80,578,960,76,'#f8faff',13)
 +T(110,626,'香港 · 示例 A',24,'#344961',500)
 +L(80,690,1040,690,'#cad6e3')+T(107,740,'为规则集选组',18,'#62758b',550)
 +T(390,740,'设置 → 路由规则',22,'#354e68',550)+badge(1022,727,3))

add('metacubexd','groups','在路由器控制面板选择节点','控制面板 → MetaCubeXD → 代理',[
 ['打开代理页','OpenClash 从运行状态进入；oixClash 从运行页打开控制面板'],
 ['选组内的成员','展开目标网站使用的手选组，然后点要使用的节点'],
 ['核对新连接','重新访问目标网站，在连接中查看命中规则和出口']
],()=>R(30,130,1060,653,'#f1f5f8',15)+R(30,130,1060,60,'#fff',15)
 +T(63,168,'MetaCubeXD',25,'#334155',650)+T(348,168,'代理',19,'#166b85',650)+badge(439,146,1)
 +T(502,168,'连接',19,'#506174')+badge(585,146,3)
 +R(78,261,964,281,'#fff',16,'#dce4ed')+T(104,320,'工作',28,'#25384b',650)
 +T(1005,316,'Selector',17,'#627486',500,'end')
 +R(105,372,432,99,'#e2f3f6',12,'#669eac')+T(129,427,'香港 · 示例 A',23,'#254856',600)
 +T(507,454,'28 ms',15,'#487987',500,'end')+badge(522,378,2)
 +R(559,372,449,99,'#f4f6f9',12)+T(582,427,'日本 · 示例 B',23,'#415064')+T(983,454,'42 ms',15,'#698094',500,'end'))

add('openclash','routing','在路由器添加域名规则','覆写设置 → 规则设置 → 自定义规则',[
 ['启用自定义规则','先打开覆写设置中的规则设置'],
 ['在优先匹配中添加','在已有 rules: 下添加域名和当前配置中的目标'],
 ['应用后验证','点应用配置，等内核运行后从局域网设备重新访问']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
 +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'OpenClash',19,'#fff')
 +T(64,241,'覆写设置',30,'#333',650)+T(66,302,'规则设置',22,'#376b91',600)
 +R(64,336,990,386,'#fff',8,'#ddd')+T(92,393,'☑  自定义规则',21,'#334455',600)+badge(358,369,1)
 +T(92,459,'优先匹配',18,'#426b58',600)+R(92,480,933,139,'#f8fafc',5,'#d2dce5')
 +T(114,527,'rules:',20,'#405369')+T(135,569,'- DOMAIN-SUFFIX,example.com,DIRECT',20,'#405369')+badge(1004,490,2)
 +webButton(808,649,216,'应用配置',3))

add('openclash','chain','为出口节点指定入口','配置管理 → ⋯ → 节点管理 → 编辑出口节点',[
 ['编辑出口节点','读取自己的配置后，在服务器节点配置中打开出口'],
 ['填写入口名称','Dialer-proxy 填此配置中已有的入口名称'],
 ['保存后应用','回节点管理应用配置，切换到该文件，再在手选组选出口']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
 +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'OpenClash',19,'#fff')
 +T(64,241,'编辑服务器配置',30,'#333',650)+R(64,296,990,426,'#fff',8,'#ddd')
 +T(92,365,'别名（请勿重名）',18,'#485767')+R(311,324,698,57,'#f8fafc',5,'#d2dce5')
 +T(330,361,'Exit B',22,'#344455')+mark(311,324,698,57,1)
 +T(92,479,'Dialer-proxy',19,'#485767')+R(311,441,698,57,'#fff',5,'#aac5da')
 +T(330,478,'Entry A',22,'#344455')+mark(311,441,698,57,2)
 +webButton(801,648,208,'保存配置',3))

add('helper','nodes','在单端口模式切换节点','右键点按菜单栏 oixCloud → 节点',[
 ['点节点菜单','单端口模式在 Helper 里选择出口'],
 ['点要使用的节点','选择具体节点会关闭自动选择；点自动选择可恢复'],
 ['多端口时打开 Surge','到 Surge 的手动策略组选择映射节点，再验证新连接']
],()=>helperDesktop()+helperMenu(90,195,292,[{label:'oixCloud',muted:true},{label:'节点',sub:true,active:true,n:1},{label:'客户端接入',sub:true},{label:'账户',sub:true},{label:'设置',sub:true},{label:'工具',sub:true}])
 +helperMenu(391,246,555,[{label:'更新节点'},{label:'节点筛选'},{label:'自动选择'},{label:'✓  香港 · 示例 A',n:2},{label:'日本 · 示例 B'}])
 +T(92,590,'本地多端口映射',18,'#53677e',600)
 +helperMenu(90,612,855,[{label:'在 Surge 或 OpenSurge 中选择节点',muted:true,n:3}]))

add('oixflow','dns-test','测试 DNS 并核对来源','活动 → DNS → 测试 DNS',[
 ['输入一个新域名','先连接 VPN，再测试一个还没查过的有效域名'],
 ['点测试 DNS','查看返回的地址和耗时；本图使用文档示例地址'],
 ['展开详情','核对配置来源与 DNS 出站，留意系统回退提示']
],()=>ios('活动',{large:true,tab:'活动'})
 +T(80,280,'DNS',21,'#007aff',600)+group(306,[{label:'example.com',n:1},{label:'测试 DNS',blue:true,n:2}])
 +group(492,[{label:'IPv4',value:'192.0.2.17'},{label:'查询耗时',value:'31 ms'},
 {label:'详情',n:3},{label:'配置来源',value:'全局设置'},{label:'DNS 出站',value:'直连'}],{title:'example.com'}))

add('apple-tv','dns','在电视上设置 DNS','设置 → DNS',[
 ['核对 DNS 同步','开启后从 iPhone 或 iPad 接收 DNS 设置'],
 ['只修改电视','关闭 DNS 同步后，选择自定义 DNS 并确认地址'],
 ['验证设置','回到此页核对服务器，再从电视应用发起新查询']
],()=>R(30,130,1060,653,'#e9edf4',16)+T(87,204,'DNS',40,'#25354d',650)
 +R(84,246,952,76,'#fff',13)+T(110,294,'DNS 同步',24,'#344961',600)+T(984,294,'关闭',22,'#526983',500,'end')+badge(1017,255,1)
 +T(86,386,'全局 DNS',19,'#657a91',600)+R(84,407,952,81,'#fff',13,'#becbdb')
 +T(110,458,'自定义 DNS',23,'#344961',600)+T(985,458,'192.0.2.53',23,'#526983',500,'end')+badge(358,422,2)
 +R(84,503,952,68,'#f8faff',11)+T(110,547,'严格 DNS',23,'#344961')+T(984,547,'关闭',22,'#526983',500,'end')
 +R(84,585,952,68,'#f8faff',11)+T(110,628,'允许回退系统 DNS',23,'#344961')+T(984,628,'开启',22,'#526983',500,'end')
 +mark(780,428,208,45,3))

add('flclash','android-vpn','开启 Android VPN','工具 → 进阶配置 → 网络',[
 ['开启 VPN','返回仪表盘启动，首次连接时同意系统 VPN 请求'],
 ['区分系统代理','Android 10 及以上可在 VPN 内提供 HTTP 代理'],
 ['检查接管的应用','用已纳入访问控制的应用测试，再从工具 → 更多 → 请求查看出口']
],()=>R(42,127,454,810,'#fffbfc',32,'#e4d8df')+T(69,164,'9:41',17,'#332b2e',600)
 +T(75,217,'‹',28,'#875366')+T(114,217,'网络',24)
 +mrow(274,'VPN',{on:true,n:1,x:68,w:398})+T(82,423,'VPN',16,'#805768',600)
 +mrow(441,'系统代理',{on:false,n:2,x:68,w:398})+mrow(508,'排除域名',{x:68,w:398})
 +mrow(576,'允许应用绕过VPN',{on:false,x:68,w:398})+mrow(644,'IPv6',{on:false,x:68,w:398})
 +mrow(711,'DNS劫持',{on:true,x:68,w:398})
 +R(68,800,398,77,'#f5eaf0',12)+T(83,827,'验证请求',14,'#735a68')+T(83,858,'工具 → 更多 → 请求',17,'#44343e')+badge(458,805,3)+R(200,907,138,5,'#392e34',3))

add('openclash','modes','选择接管方式和代理模式','服务 → OpenClash → 运行状态',[
 ['保留现有 DNS 模式','Fake-IP 与 Redir-Host 决定 DNS 返回地址的方式'],
 ['需要虚拟网卡时选 TUN','切换后等服务恢复，用受接管的局域网设备测试'],
 ['按网站分流选规则','新建连接，在控制面板核对该网站的出口']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
 +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(337,166,'OpenClash',19,'#fff')
 +T(64,250,'运行状态',32,'#344454',650)+R(65,302,988,253,'#fff',8,'#dce1e4')
 +T(89,356,'运行模式',22,'#354958',600)+segmented(316,379,649,['Fake-IP','Redir-Host'],0)+badge(978,389,1)
 +segmented(316,459,649,['增强','TUN','混合'],1)+badge(978,472,2)
 +R(65,576,988,133,'#fff',8,'#dce1e4')+T(89,634,'代理模式',22,'#354958',600)
 +segmented(316,623,649,['规则','全局','直连'],0)+badge(978,633,3))

add('openclash','dns','更改普通域名的上游 DNS','覆写设置 → DNS 设置',[
 ['启用上游覆写','保留托管 DNS 时无需勾选'],
 ['选 nameserver 分组','填写自己的解析器地址、协议和端口，启用这一项'],
 ['应用配置','等服务恢复后核对运行配置，再从局域网设备测试']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
 +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(337,166,'OpenClash',19,'#fff')
 +T(64,248,'覆写设置',32,'#344454',650)+T(65,303,'DNS 设置',22,'#376b91',600)
 +R(65,332,986,313,'#fff',8,'#dae0e5')+T(91,394,'☑  自定义上游 DNS 服务器',21,'#354958',600)+badge(530,370,1)
 +T(92,466,'设置自定义上游 DNS 服务器',18,'#526879',550)
 +R(91,493,933,85,'#f6f9fb',7,'#d5dee6')+T(116,545,'☑',22,'#38688c')+T(181,544,'nameserver',21,'#354958',600)
 +T(449,544,'192.0.2.53',21,'#354958')+T(711,544,'UDP',20,'#354958')+T(864,544,'53',20,'#354958')+badge(1007,500,2)
 +webButton(830,677,199,'应用配置',3))

add('oixclash','dns','保存路由器自己的 DNS','软件中心 → oixClash → DNS 设置',[
 ['展开 DNS 设置','勾选使用自定义 DNS 后可编辑下方两栏'],
 ['分别填写解析器','直连填 IPv4 或 HTTPS；代理填 HTTPS，不加 #Proxy'],
 ['保存并应用','等服务恢复，点自检，再用接管范围内的设备测试']
],()=>merlin('DNS 设置')+oxHead(249,'DNS 设置')+oxButton(254,300,257,'收起 DNS 设置')
 +oxCheck(259,372,true)+T(288,387,'使用自定义 DNS',18,'#fff')+badge(564,363,1)
 +oxRow(432,'直连 DNS')+T(427,464,'192.0.2.53',19,'#fff')
 +oxRow(506,'代理 DNS')+T(427,539,'https://resolver.example/dns-query',19,'#fff')+badge(1029,515,2)
 +oxButton(485,652,215,'保存并应用',3)+oxButton(728,652,128,'自检'))

add('helper','surge-mode','在 Surge 选择出站和接管方式','macOS 菜单栏 → Surge',[
 ['选出站模式','规则判定按网站分流；切换后用新请求验证'],
 ['设置为系统代理','供遵循 macOS 系统代理的应用使用'],
 ['需要时开增强模式','完成系统授权，在 Surge 请求列表核对目标应用']
],()=>helperDesktop()+helperMenu(90,207,364,[{label:'Surge',muted:true},{label:'出站模式',active:true,sub:true,n:1},
 {label:'设置为系统代理',n:2},{label:'增强模式',n:3}])
 +helperMenu(467,252,447,[{label:'✓  规则判定'},{label:'全局代理'},{label:'直接连接'}]))

add('account','team-overview','查看团队席位与共享流量','使用 → 团队管理',[
 ['核对占用情况','已占席位包括所有者和待领取邀请'],
 ['查看本期用量','总量包含所有者，不是个人限额'],
 ['对照趋势与排行','排行只含在席成员，合计还含离席成员']
],()=>website('团队管理 · 星河')
 +['已占席位','可用席位','本期团队用量'].map((v,i)=>{const x=245+i*274;return R(x,306,260,111,'#fff',12,'#d5deea')+T(x+21,343,v,17,'#657b97',550)+T(x+21,387,['4 / 15','11','20 / 100 GiB'][i],25,'#294977',650)}).join('')
 +mark(252,314,519,95,1)+mark(800,314,246,95,2)
 +R(245,441,808,300,'#fff',12,'#d5deea')+T(270,483,'近 7 天共享池用量',20,'#405675',600)
 +[1,3,2,4,2,3,5].map((v,i)=>{const y=512+i*32;return T(270,y+7,'12/'+String(i+7).padStart(2,'0'),15,'#62748a')+R(328,y-3,214,10,'#ebf0f9',5)+R(328,y-3,v*42,10,'#5085d4',5)+T(558,y+7,v+' GiB',15,'#455e80')}).join('')
 +T(666,483,'在席成员本期用量前 5 名',20,'#405675',600)+mark(657,452,367,44,3)
 +T(669,550,'设计',18,'#405675')+T(995,550,'5 GiB',18,'#405675',600,'end')+L(669,574,995,574)+T(669,611,'运营',18,'#405675')+T(995,611,'3 GiB',18,'#405675',600,'end'))

add('account','team-invite','添加成员并生成团队 Token','团队管理 → 添加成员',[
 ['填写备注和限速','用备注区分席位，0 表示沿用套餐速度'],
 ['选择授权线路','按成员使用的设备保留兼容线路'],
 ['生成团队 Token','复制后单独发给成员，无需注册']
],()=>website('团队管理 · 星河')+R(245,303,808,447,'#fff',12,'#d5deea')
 +T(273,345,'成员与邀请',21,'#405675',650)+T(273,387,'▾  添加成员',18,'#4169b4',600)
 +webField(278,428,437,'成员备注','设计')+webField(754,428,245,'限速 (Mbps)','0')+mark(271,403,737,89,1)
 +T(278,531,'可用线路',17,'#596b85',600)+['Edge / Home ISP','Fusion','Fusion (Advanced)','Fusion (Premium)'].map((v,i)=>{const x=[278,480,598,817][i];return R(x,548,20,20,i<2?'#4c74d8':'#fff',4,'#91a7c6')+(i<2?check(x+2,550,'#fff'):'')+T(x+29,565,v,16,'#405675')}).join('')+mark(271,542,730,34,2)
 +webButton(278,605,254,'生成团队 Token')+mark(272,600,266,50,3)
 +T(278,703,'▸  改用网站账号邀请',18,'#4169b4',600))

add('account','team-join','接受邀请并找到团队订阅','团队管理 → 加入团队 → 团队订阅',[
 ['粘贴链接或邀请码','核对来源和登录邮箱，再确认加入'],
 ['认准团队记录','加入后核对团队名称、备注和记录号'],
 ['复制对应的地址','第三方 App 请单独添加团队订阅']
],()=>website('团队管理')
 +R(245,302,808,174,'#fff',12,'#d5deea')+T(273,338,'加入团队',21,'#405675',650)
 +webField(277,379,480,'邀请链接或邀请码','••••••••••••••••')+webButton(787,394,222,'确认加入',1)
 +T(648,505,'↓',23,'#617796',600,'middle')+R(245,521,808,234,'#fff',12,'#d5deea')
 +T(279,565,'团队订阅 · 星河 · 设计  #42',21,'#405675',650)+mark(271,538,524,39,2)+T(1006,565,'使用中',17,'#248369',600,'end')
 +['Clash','Surge'].map((v,i)=>{let y=610+i*62;return T(279,y+25,v,18,'#405675',550)+R(424,y,420,40,'#f4f7fb',6)+T(443,y+27,'••••••••••••••••',18,'#7689a1')+webButton(877,y,130,'复制',i===0?3:0)}).join(''))

add('account','team-members','核对成员并管理连接权限','团队管理 → 成员与邀请',[
 ['按状态筛选','按备注、席位号或记录号找成员'],
 ['保存成员设置','修改限速或可用线路后再保存'],
 ['区分暂停与重置','暂停保留席位，重置会使旧地址失效']
],()=>website('团队管理 · 星河')+R(245,303,808,451,'#fff',12,'#d5deea')
 +T(274,345,'成员与邀请',22,'#405675',650)
 +R(272,371,274,40,'#f4f7fb',6)+T(286,397,'设计',17,'#405675')+R(560,371,181,40,'#f4f7fb',6)+T(572,397,'使用中  ▾',17,'#405675')+webButton(759,371,118,'筛选',1)
 +T(275,466,'▾   #4   设计',21,'#405675',600)+T(1014,466,'使用中',17,'#278064',600,'end')
 +webField(277,508,359,'成员备注（成员可见）','设计')+webField(663,508,347,'限速 (Mbps)','0')
 +T(278,615,'可用线路',16,'#405675',600)+T(418,615,'✓ Edge / Home ISP      ✓ Fusion',17,'#465f84')+webButton(816,588,194,'保存设置',2)
 +L(272,650,1012,650)+webButton(277,677,136,'暂停')+webButton(434,677,241,'重置连接凭据')+mark(271,672,413,50,3)+T(986,705,'移除',17,'#b84040',600,'end'))

add('account','team-seats','在切换套餐前调整席位','团队管理 → 调整席位',[
 ['选择要保留的成员','30 席改为 15 席，先调整 16 号'],
 ['选择目标席位','示例选可用的 4 号，若有人则会互换'],
 ['核对后再确认','返回套餐管理刷新，重新检查受影响的席位']
],()=>website('团队管理 · 星河')+R(245,308,808,110,'#fff',12,'#d5deea')
 +T(277,354,'已占席位',17,'#657b97',550)+T(277,394,'12 / 30',24,'#405675',650)+T(672,354,'可用席位',17,'#657b97',550)+T(672,394,'18',24,'#405675',650)
 +R(245,444,808,234,'#fff',12,'#d5deea')+T(277,492,'▾  调整席位',22,'#405675',650)
 +webField(278,554,233,'选择成员','#16 · 设计     ▾',1)
 +webField(540,554,242,'目标席位','#4 · 可用席位     ▾',2)
 +webButton(812,569,201,'调整席位',3))

add('account','team-store','选购团队套餐前先核对席位','套餐商店 → 团队套餐',[
 ['切换分类','商店默认展示个人套餐'],
 ['核对席位总数','15 席含所有者，可再邀请 14 人'],
 ['对照套餐卡片','还要核对实际周期、流量、库存和总价']
],()=>website('购买套餐')+R(245,311,808,408,'#fff',12,'#d5deea')
 +chips(276,344,['个人套餐','团队套餐','按量付费','开发者套餐'],1)
 +mark(401,341,115,43,1)
 +['Team','Enterprise'].map((label,i)=>{const x=273+i*387;return R(x,430,358,241,'#f8faff',14,'#d5deea')+T(x+25,486,label,26,'#314b73',650)+T(x+25,543,i?'30 个席位（含主账号）':'15 个席位（含主账号）',18,'#4070bc',600)+mark(x+16,513,318,45,i+2)+L(x+25,579,x+325,579)+T(x+25,627,'年付',18,'#576d8a')}).join(''))

add('account','parameters','编辑第三方订阅的可选项参数','订阅管理 → 主订阅 → 编辑',[
 ['只保留需要的参数','用 & 连接，留空使用默认值'],
 ['按说明检查兼容性','客户端不支持 Smart 时移除 mihomo 参数'],
 ['确认后更新订阅','共用此地址的设备也会受影响']
],()=>website('订阅管理')+R(245,300,808,455,'#fff',12,'#d5deea')
 +T(275,341,'编辑订阅地址',23,'#405675',650)+T(1009,339,'×',24,'#8290aa')
 +T(278,380,'节点筛选  ▸',17,'#405675',600)+webField(278,423,725,'可选项参数','&tfo=true&emoji=false',1)
 +R(277,502,725,59,'#eef4ff',8)+T(295,538,'▸  可选项参数说明',17,'#4169b4',550)+mark(278,503,723,57,2)
 +T(279,599,'备注',17,'#596b85',600)+R(384,575,620,39,'#fff',6,'#d5deea')
 +T(279,657,'订阅加密',17,'#405675',600)+L(278,681,1006,681)
 +T(801,723,'取消',16,'#516481',500,'end')+webButton(841,696,163,'确认',3))

add('account','receipt','预览、下载或发送账单','充值记录或套餐管理 → 查看账单',[
 ['核对账单','本例是充值到账，不代表已购买套餐'],
 ['保存 HTML 文件','用浏览器打开，不消耗邮件发送次数'],
 ['发送前核对邮箱','每单最多 3 次，只能发送至已验证邮箱']
],()=>website('在线充值')+R(245,301,808,450,'#fff',12,'#d5deea')
 +T(274,345,'账单预览',22,'#405675',650)+T(1011,344,'×',24,'#8290aa')+L(246,364,1052,364)
 +T(291,417,'充值已到账',23,'#246d58',650)
 +['到账金额','交易时间','支付方式'].map((v,i)=>T(296,476+i*56,v,18,'#657b97')+T(997,476+i*56,['CNY 100.00','2026-12-13 10:00','示例渠道'][i],18,'#354f77',600,'end')).join('')
 +mark(282,444,728,160,1)+L(246,641,1052,641)
 +T(276,684,'reader@example.com',17,'#405675',600)+T(276,716,'此订单还可发送 3 次',15,'#667b99')
 +R(627,674,156,40,'#fff',7,'#4c74d8')+T(705,700,'下载到本地',16,'#4c74d8',600,'middle')+mark(627,674,156,40,2)+webButton(816,674,197,'发送至邮箱',3))

add('oixflow','team','在这台设备上选择团队','oixCloud → 连接套餐',[
 ['先断开连接','在账户页打开连接套餐菜单'],
 ['核对名称和编号','选中受邀团队，切回时选个人'],
 ['检查用量和节点','个人用量和共享流量分别显示，等节点加载再连接']
],()=>ios('oixCloud',{tab:'oixCloud',large:true})
 +T(84,301,'连接套餐',16,'#737887',600)+R(68,315,404,57,'#fff',13)
 +T(87,351,'星河 · 设计 · #42',20,'#007aff',550)+T(445,350,'⌄',22,'#007aff',600,'end')+mark(70,316,400,54,1)
 +R(91,392,358,127,'#dce0ea',18)+R(90,389,358,125,'#fff',18)
 +T(144,429,'个人',19,'#202124')+L(106,452,432,452)+check(108,476)+T(144,489,'星河 · 设计 · #42',19,'#202124')+mark(97,456,344,49,2)
 +R(68,551,404,233,'#fff',16)+T(89,595,'Team',23,'#202124',650)+T(463,233,'↻',28,'#007aff',600,'end')
 +T(89,644,'本人本期用量',16,'#576981')+T(448,644,'5 GB',16,'#202124',600,'end')+T(89,677,'本月',16,'#576981')+T(448,677,'8 GB',16,'#202124',600,'end')
 +T(89,723,'团队共享流量',16,'#576981')+T(448,723,'20 GB / 100 GB',16,'#202124',600,'end')+R(89,743,358,8,'#e5ecf8',4)+R(89,743,72,8,'#467ddb',4)+mark(80,701,379,63,3))

add('apple-tv','team','在电视选择或刷新团队','Apple TV → oixCloud → 连接套餐',[
 ['打开电视账户页','使用手机或平板同步的登录状态'],
 ['选择套餐','先断开，选择团队或个人'],
 ['刷新已选席位','再点一次已选团队，核对本机节点']
],()=>R(30,130,1060,653,'#e8edf6',15)
 +['主页','代理','oixCloud','设置'].map((v,i)=>{const x=205+182*i;return (i===2?R(x,167,168,52,'#fff',26)+mark(x,167,168,52,1):'')+T(x+84,201,v,21,'#354968',600,'middle')}).join('')
 +T(189,283,'连接套餐',25,'#344763',650)+R(188,310,744,74,'#dfe6f0',12)+circ(226,347,11,'none','#70819a',2)+T(257,356,'个人',23,'#394764')
 +R(188,398,744,97,'#fff',12)+circ(226,446,13,'#3876d5')+check(218,439,'#fff')+T(257,435,'星河 · 设计 · #42',22,'#26354b',650)+T(257,470,'刷新',17,'#607698')+mark(191,401,738,91,2)+badge(353,465,3)
 +T(189,557,'Team',25,'#33465f',650)+R(188,584,744,141,'#f7f9fd',14)
 +T(218,622,'团队共享流量',20,'#465a7a',600)
 +T(218,664,'本人本期用量',18,'#64748b')+T(902,664,'5 GB',18,'#374969',600,'end')
 +T(218,703,'本月',18,'#64748b')+T(902,703,'8 GB',18,'#374969',600,'end'))

add('flclash','team','在账户页切换团队套餐','oixCloud → 套餐列表',[
 ['先断开再打开账户页','切换时会重新同步托管配置'],
 ['直接点团队所在行','核对团队名称、备注和右侧勾号'],
 ['区分个人用量与共享池','等待配置和节点同步完成后再启动']
],()=>material('oixCloud','oixCloud')+badge(112,490,1)
 +R(159,251,882,157,'#faf1f5',16)+T(194,299,'个人套餐',21,'#46343c')+L(180,326,1027,326,'#e5d8dd')
 +T(194,377,'星河 · 设计 · #42',21,'#593342',600)+check(977,358,'#8a5260')+mark(171,337,853,59,2)
 +R(159,438,882,277,'#f6e9ef',16)+T(191,493,'Team',26,'#5f3948',650)
 +T(191,549,'本人本期用量 · 5 GB',18,'#654c55')+T(191,589,'本人本月用量 · 8 GB',18,'#654c55')
 +R(192,626,808,9,'#e6ccd7',5)+R(192,626,162,9,'#935c6a',5)+T(191,676,'团队共享流量',18,'#654c55')+T(1000,676,'20 GB / 100 GB',18,'#654c55',600,'end')+mark(180,613,831,78,3))

add('helper','team','在 Helper 选择团队席位','菜单栏 oixCloud → 账户',[
 ['打开账户页','左键点菜单栏图标后选账户'],
 ['选中团队记录','核对名称、编号和共享用量'],
 ['重新接入 Surge','等节点更新并检查端口映射，再到接入页操作']
],()=>helperDesktop()+R(272,172,576,596,'#f8f9fc',18,'#c4cedd')
 +T(301,210,'oixCloud Helper',20,'#1c293b',650)+T(807,210,'⋯     ⚙',20,'#384052',500,'end')
 +segmented(294,228,532,['概览','节点','活动','接入','账户'],4)+mark(723,231,98,33,1)+badge(695,226,3)
 +R(294,298,532,142,'#fff',15,'#dfe4ed')+T(318,343,'Team',21,'#263751',600)+T(802,343,'剩余 80%',16,'#4e627e',550,'end')+R(318,369,480,7,'#dfe7f1',4)+R(318,369,384,7,'#477bdf',4)+T(318,408,'20 GB / 100 GB',17,'#4e627e')
 +R(294,461,532,188,'#fff',15,'#dfe4ed')+circ(326,499,10,'none','#a1abb9',2)+T(357,505,'个人套餐',18,'#33435e')+L(315,535,805,535)
 +circ(326,576,12,'#2475db')+check(318,569,'#fff')+T(357,581,'星河 · 设计 · #42',18,'#33435e',600)
 +T(357,614,'共享 20 GB / 100 GB · 本人 5 GB · 本月 8 GB',15,'#536b89')+mark(304,548,508,87,2))

add('oixclash','team','在梅林切换连接套餐','梅林 → 配置来源 → 连接套餐',[
 ['先确认登录账户','使用领取团队席位的账户登录'],
 ['选择目标套餐','按名称、备注和编号辨认团队'],
 ['确认可以短暂中断','点切换后重新加载节点，再检查代理状态']
],()=>merlin('oixCloud')+oxHead(256,'配置来源')
 +oxRow(289,'账号',74)+T(432,334,'reader@example.com',18,'#fff')+mark(421,301,399,46,1)
 +oxRow(363,'连接套餐',98)+R(425,385,441,53,'#263941',4,'#8ca0a7')+T(444,419,'星河 · 设计 #42 · 正常',18,'#fff',500,'start',360)+T(833,419,'▾',20,'#fff')+mark(425,385,441,53,2)
 +T(937,418,'切换',18,'#96dfff',600,'middle')+mark(887,385,100,53,3)
 +oxRow(461,'套餐',75)+T(432,505,'Team',18,'#fff'))

const luciHeader=()=>R(30,130,1060,653,'#eef2f7',14)+R(30,130,1060,58,'#26394f',12)
 +T(70,168,'OpenWrt',24,'#fff',650)+T(248,169,'服务',17,'#fff')+T(365,168,'oixClash',18,'#fff')
 +T(116,252,'oixClash',28,'#20354c',650)+T(955,249,english?'English':'简体中文',16,'#446787',500,'end')
const luciCard=(x,y,w,h)=>R(x,y,w,h,'#fff',16,'#d6dfe6')
add('oixclash','openwrt-subscription','在 OpenWrt 导入独立订阅','LuCI → 服务 → oixClash → 运行状态',[
 ['展开导入表单','停用服务，退出账号后再导入'],
 ['只选一种来源','填写名称，使用公网 HTTPS 地址或本地文件'],
 ['选中后手动启用','导入后点使用，再开启总开关']
],()=>luciHeader()+luciCard(116,293,886,449)
 +T(152,349,'独立订阅',24,'#24374e',650)
 +R(151,379,814,75,'#f3f6fb',10)+T(179,424,'示例配置',19,'#32445e',600)+webButton(773,396,156,'使用',3)
 +T(163,514,'▾  导入订阅或托管配置',20,'#304e79',600)+mark(149,480,503,51,1)
 +['订阅名称','HTTPS 订阅地址','本地订阅文件'].map((v,i)=>R(159+i*269,567,253,53,'#fafbfd',7,'#cfd9e5')+T(174+i*269,600,v,17,'#576983')).join('')
 +mark(149,555,815,77,2)+webButton(159,659,237,'导入订阅'))

add('oixclash','subscription','在梅林导入独立订阅','软件中心 → oixClash → 配置来源',[
 ['展开独立订阅','停用服务并退出账号，再展开导入表单'],
 ['填写名称和来源','公网 HTTPS 地址和本地文件二选一'],
 ['选择配置','导入后点使用，再到运行开启代理']
],()=>merlin('oixCloud')+oxHead(239,'配置来源')+oxRow(272,'独立订阅',462)
 +T(432,328,'示例配置',18,'#fff',600)+oxButton(802,299,187,'使用',3)
 +L(426,367,1017,367,'#78909a')+T(438,415,'▾  导入订阅或托管配置',19,'#c3e8ff',600)+mark(425,381,493,51,1)
 +['订阅名称','HTTPS 订阅地址','本地订阅文件'].map((v,i)=>R(438,469+i*57,549,47,'#263941',4,'#8ca0a7')+T(455,499+i*57,v,17,'#e2eaee')).join('')
 +mark(425,458,575,183,2)+oxButton(438,666,245,'导入订阅'))

add('oixclash','openwrt-login','在 OpenWrt 登录','LuCI → 服务 → oixClash',[
 ['选择登录方式','填邮箱密码，或点用令牌登录'],
 ['决定是否启用','要先选团队套餐时取消勾选'],
 ['确认登录','也可用已注册的 Google 账户登录']
],()=>luciHeader()+luciCard(210,293,700,444)+T(260,349,'登录 oixCloud',25,'#24374e',650)
 +['邮箱','密码'].map((v,i)=>R(260,380+i*66,600,48,'#f9fafc',8,'#cfd9e5')+T(278,411+i*66,v,17,'#67798a')).join('')
 +oxCheck(263,525)+T(296,540,'登录后启用，按已保存的设置接管局域网',17,'#3b5066')+mark(255,512,610,43,2)
 +webButton(260,580,285,'登录并启用',3)+R(575,580,285,40,'#ecf2ff',7)+T(717,606,'用令牌登录',17,'#345eb4',600,'middle')+mark(575,580,285,40,1)
 +R(260,649,600,46,'#fff',9,'#cfd9e5')+T(560,679,'使用 Google 登录',18,'#364763',600,'middle'))

add('oixclash','openwrt-status','查看运行状态与主策略','LuCI → 服务 → oixClash',[
 ['确认运行状态','总开关打开后等待内核启动'],
 ['检查主策略','选择节点后测试连接'],
 ['核对模式','日常选规则，修改后保存并应用']
],()=>luciHeader()+luciCard(116,300,886,196)
 +toggle(157,338,true)+T(244,359,'Mihomo · 运行中',19,'#19785a',600)+mark(146,327,354,48,1)+webButton(795,332,169,'更新节点')
 +L(153,397,960,397)+T(155,452,'主策略',18,'#2b405a',600)+R(327,421,229,46,'#eef3f9',8)+T(346,450,'Proxy   ·   Auto     ▾',17,'#394b5a')
 +webButton(597,425,158,'切换节点')+webButton(789,425,175,'测试连接',2)
 +luciCard(116,525,886,192)+T(155,590,'DNS 模式',18,'#2b405a',600)+T(155,664,'代理模式',18,'#2b405a',600)
 +[['Redir-Host','Fake-IP'],['规则','全局','直连']].map((row,i)=>row.map((label,j)=>R(341+j*195,560+i*74,182,45,j?'#f3f5f9':'#e1edff',8)+T(432+j*195,589+i*74,label,17,j?'#536577':'#265ba8',600,'middle')).join('')).join('')+mark(332,550,590,139,3))

add('oixclash','openwrt-team','在 OpenWrt 更换套餐','服务 → oixClash → 套餐与账号',[
 ['核对当前套餐','需要时先刷新套餐列表'],
 ['选择团队席位','不要把记录号当成席位号'],
 ['切换后重新选节点','旧套餐缓存和节点选择会被清除']
],()=>luciHeader()+luciCard(117,302,886,404)
 +T(154,361,'套餐与账号',23,'#2f475f',650)+T(154,442,'Team',22,'#314860',650)+T(336,442,'20 GB / 100 GB',18,'#61758a')+webButton(736,397,207,'刷新套餐',1)
 +L(150,474,962,474)+R(156,506,535,58,'#fff',6,'#b9c8d7')+T(175,544,'星河 · 设计 #42 · 正常',18,'#334760')+T(661,541,'▾',18,'#445368')+mark(156,506,535,58,2)
 +webButton(736,516,207,'切换套餐',3)+T(154,642,'退出登录',17,'#bf5149',600))

add('openclash','team','在 OpenClash 更换连接套餐','插件设置 → oixCloud → 连接套餐',[
 ['在集成版中登录','进入插件设置里的 oixCloud 标签'],
 ['核对团队记录','选择对应的团队名称和编号'],
 ['切换时会重启插件','确认可以中断后再切换，检查运行配置']
],()=>R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
 +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(333,166,'OpenClash',19,'#fff')
 +T(63,231,'OpenClash',30,'#333',650)+segmented(64,261,991,['运行状态','插件设置','配置订阅','配置管理'],1)
 +R(72,345,975,302,'#fff',13,'#d7dce1')+T(102,402,'oixCloud',27,'#25384a',650)+mark(96,365,146,48,1)+T(102,450,'reader@example.com',21,'#435b70')
 +T(102,535,'连接套餐',17,'#374e68',550)+R(269,505,301,45,'#fff',6,'#cad4e0')+T(285,534,'星河 · 设计 · #42',17,'#334863')+T(540,533,'▾',17,'#445a76')+mark(269,505,301,45,2)
 +webButton(595,508,137,'切换套餐',3)+T(760,534,'我的用量: 5 GB · 本月: 8 GB',15,'#526a81',400,'start',268))


add('flclash','macos-alerts','先辨认 macOS 的安全提示','应用程序 → FlClash for oixCloud',[
 ['先读完整提示','无法验证时，先取消并核对来源与文件'],
 ['看到危险提示就停止','损坏、恶意软件或自动移除均须停止'],
 ['保留提示原文','无法判断时只截取提示框，遮住个人信息后联系支持']
],()=>helperDesktop()
 +[['无法验证开发者','先取消，核对下载来源和文件','#93601b','#fff2db'],
   ['将损坏你的电脑','停止安装，不要放行','#b13732','#ffedeb']].map(([label,action,c,bg],i)=>{
   const x=84+i*490
   return R(x,239,459,369,'#fbfcfe',20,'#c9d1df')+circ(x+230,316,36,bg)+T(x+230,330,'!',40,c,700,'middle')
    +T(x+230,404,'FlClash for oixCloud',21,'#384052',600,'middle')+T(x+230,447,label,23,'#202734',600,'middle',402)
    +mark(x+36,413,387,51,i+1)+R(x+32,506,395,59,bg,12)+T(x+230,543,action,19,c,600,'middle',369)
  }).join('')
 +R(225,663,670,61,'#f7f9fd',13)+T(560,701,'提示不明确？请联系支持',20,'#324662',550,'middle')+badge(885,666,3))

add('flclash','macos-open','仅在核实来源与文件后确认打开','系统设置 → 隐私与安全性 → 安全性',[
 ['打开隐私与安全性','仅在核对文件并接受风险后继续'],
 ['核对应用名称','向下滚动到安全性，确认刚才被阻止的应用'],
 ['只允许这一款应用','约一小时内操作，仅限开发者验证提示']
],()=>helperDesktop()
 +R(95,212,929,499,'#f7f8fb',17,'#b5becd')+R(95,212,253,499,'#ecf0f7',17)
 +[0,1,2].map(i=>circ(121+i*21,237,6,['#ee6c68','#f1bf57','#69ba64'][i])).join('')
 +T(380,260,'隐私与安全性',25,'#263245',650)
 +['通用','外观','辅助功能','隐私与安全性'].map((v,i)=>R(111,289+i*57,218,42,i===3?'#2376d9':'none',8)+T(127,316+i*57,v,17,i===3?'#fff':'#334765',500)).join('')+mark(111,460,218,42,1)
 +T(382,377,'安全性',21,'#303946',600)+R(380,402,608,182,'#fff',12,'#dee3eb')
 +T(402,449,'FlClash for oixCloud',20,'#27364b',650)+mark(397,420,238,43,2)
 +T(403,498,'已被阻止打开',18,'#626978')+R(776,508,184,43,'#f4f4f6',9,'#d3d6de')
 +T(868,536,'仍要打开',18,'#263245',500,'middle')+mark(776,508,184,43,3))

// Paired labels and handoffs for diagrams that span more than one screen.
const diagramCard=(x,y,w,title,detail,n)=>R(x,y,w,132,'#fff',16,'#d4dfed')
 +T(x+w/2,y+53,title,23,'#294875',650,'middle',w-30)+T(x+w/2,y+94,detail,18,'#536985',500,'middle',w-24)
 +(n?badge(x+w-12,y+10,n):'')
const arrowRight=(x,y,w)=>`<path d="M${x} ${y}h${w}m-10 -9 10 9-10 9" fill="none" stroke="#7890b0" stroke-width="3" stroke-linejoin="round"/>`

add('start','ixp','分清前置机监听端口和 IXP 节点端口','节点列表 → IXP → 配置信息',[
 ['客户端连前置机','填前置机的公网地址和监听端口'],
 ['前置机连 IXP','转发到面板的 IXP 地址和节点端口'],
 ['保留原节点认证信息','客户端保留原节点的密码和 SNI，图中地址与端口仅作示例']
],()=>R(30,130,1060,653,'#edf2f8',16)
 +T(79,208,'经前置机接入 IXP',26,'#304c70',650)
 +diagramCard(74,278,244,'手机或电脑','AnyTLS')
 +arrowRight(330,344,54)+diagramCard(396,278,307,'前置机','192.0.2.10 : 18443',1)
 +arrowRight(714,344,54)+diagramCard(780,278,265,'IXP 节点','192.0.2.80 : 24443',2)
 +R(74,472,971,121,'#26394f',14)+T(106,517,'GOST',18,'#a9c9f2',650)
 +T(106,559,'gost -L tcp://:18443/192.0.2.80:24443',25,'#fff',500)
 +R(74,634,971,83,'#e0ebfc',13)+T(103,685,'AnyTLS',21,'#305385',650)+T(271,685,'保留所选 IXP 节点的密码和 SNI',20,'#305385',500)+badge(1033,643,3))

add('start','limits','逐项检查限速原因','用户中心 → 当前套餐与账户状态',[
 ['先确认套餐有效','套餐到期或账户受限时，先查有效期和通知'],
 ['按计费方式检查','普通套餐看高速流量，按量付费看可用资金'],
 ['再查公平使用积分','限制可叠加，恢复后重新连接验证']
],()=>R(30,130,1060,653,'#edf2f8',16)
 +[['套餐到期或账户受限','查看有效期和账户通知',1],
   ['普通套餐流量耗尽','核对套餐接续与流量重置',2],
   ['按量付费余额不足','核对资金并等待系统检查'],
   ['公平使用积分限速','检查活动请求与工作节点',3]].map(([a,b,n],i)=>{
    const y=180+i*143
    return R(90,y,383,97,'#fff',13,'#d1dceb')+T(282,y+56,a,21,'#314764',600,'middle',353)
     +(n?badge(462,y+7,n):'')+arrowRight(500,y+49,75)
     +R(599,y,425,97,'#dfeafa',13)+T(812,y+56,b,20,'#294f83',550,'middle',396)
     +(i<3?`<path d="M282 ${y+103}v34m-7 -8 7 8 7-8" fill="none" stroke="#91a5bf" stroke-width="2"/>`:'')
   }).join(''))

add('flclash','strict-route','在 Windows 添加严格路由覆写','工具 → 进阶配置 → 网络 → 虚拟网卡',[
 ['找到虚拟网卡','先记录已有设置，确认使用的是目标配置'],
 ['添加覆写项','列表里没有严格路由时，点此添加'],
 ['开启严格路由','重新应用配置，再检查 TUN 和 DNS 路径']
],()=>material('网络')
 +mhead(284,'虚拟网卡')+mark(156,251,169,45,1)
 +mrow(327,'绕过私有路由地址',{on:true})
 +mrow(416,'⊖  严格路由',{on:true,n:3})
 +button(157,526,265,'＋ 添加覆写项',2))

add('flclash','android-dns','核对 Android VPN 的 DNS 设置','工具 → 进阶配置 → 网络',[
 ['检查 VPN','同意系统授权，确认测试应用已纳入接管'],
 ['关闭允许应用绕过 VPN','同时检查访问控制中的应用列表'],
 ['打开 DNS 劫持','另查私人 DNS 与应用自带的加密 DNS']
],()=>R(42,127,454,810,'#fffbfc',32,'#e4d8df')+T(69,164,'9:41',17,'#332b2e',600)
 +T(75,217,'‹',28,'#875366')+T(114,217,'网络',24)
 +mrow(258,'VPN',{on:true,n:1,x:68,w:398})+T(82,365,'VPN',16,'#805768',600)
 +mrow(382,'系统代理',{on:false,x:68,w:398})+mrow(449,'排除域名',{x:68,w:398})
 +mrow(516,'允许应用绕过 VPN',{on:false,n:2,x:68,w:398})
 +mrow(583,'IPv4 地址（CIDR）',{x:68,w:398})+mrow(650,'IPv6',{on:true,x:68,w:398})
 +mrow(717,'IPv6 地址（CIDR）',{x:68,w:398})+mrow(784,'DNS 劫持',{on:true,n:3,x:68,w:398})
 +R(200,907,138,5,'#392e34',3))

add('flclash','connections','按域名查找连接的命中规则和出口','请求 → 连接 → 记录详情 → 时间线',[
 ['搜索域名','重新访问目标网站，按域名找到新连接'],
 ['核对命中规则','检查时间线中的匹配条件和规则目标'],
 ['核对代理节点','策略组名称和最终使用的节点可能不同']
],()=>material('请求','请求')
 +segmented(151,241,380,['连接','DNS'])+chips(151,306,['全部','活动','失败'],0,true)
 +R(150,375,382,52,'#f6edf0',24)+T(173,408,'⌕    example.com',20,'#563f47')+mark(151,375,382,52,1)
 +R(150,453,382,105,'#f4e3e8',15)+T(172,495,'example.com:443',21,'#4c3540',600)+T(172,532,'TCP     ·     Tokyo A     ·     09:41',17,'#795663')
 +segmented(578,259,448,['时间线','信息'],0,true)
 +[['规则','DomainSuffix,example.com → Proxy'],['代理节点','Tokyo A'],[english?'Connection':'连接','TCP   example.com:443']].map(([label,v],i)=>{
   const y=357+i*124
   return circ(605,y+24,6,'#925b6e')+T(628,y+30,label,17,'#855567',600)+T(628,y+68,v,19,'#37262e',500,'start',380)
    +(i<2?mark(586,y,438,93,i+2):'')
 }).join(''))

add('start','signing','核对 oixFlow 主 App 与 VPN 扩展的签名设置','自签工具 → 描述文件 → Bundle ID',[
 ['主 App','从描述文件读取包名，续签沿用原值'],
 ['VPN 扩展','保留扩展，使用它自己的描述文件和包名'],
 ['核对共享应用组','建议两者使用同一个 App Group，升级时保留原组']
],()=>R(30,130,1060,653,'#edf2f8',16)
 +T(87,205,'描述文件',23,'#364f70',650)+T(546,205,'Bundle ID',23,'#364f70',650)
 +[['主 App','com.example.flow'],['VPN 扩展','com.example.flow.NetworkExtension']].map(([name,id],i)=>{
   const y=244+i*169
   return diagramCard(86,y,329,name,'Packet Tunnel',i+1)+arrowRight(439,y+66,77)
    +R(543,y,489,132,'#fff',16,'#d4dfed')+T(788,y+75,id,21,'#264972',600,'middle',443)
 }).join('')
 +'<path d="M1032 310h28v351h-28 M1032 479h28" fill="none" stroke="#7793b2" stroke-width="2" stroke-dasharray="6 5"/>'
 +R(87,607,945,109,'#deeafd',14)+T(119,670,'App Group',23,'#224c80',650)+T(410,670,'group.com.example.flow',22,'#284a75',500)+badge(1021,620,3))

add('oixflow','full-backup','在换机或续签前导出完整备份','设置 → 配置历史 → 加密备份',[
 ['输入并确认密码','至少 12 个字符，密码与备份文件请分开保管'],
 ['开启完整备份','直接引用未导出节点的代理链会整条跳过'],
 ['导出备份','把 .oixbackup 文件保存到 App 之外，切勿转发']
],()=>ios('加密备份',{back:'配置历史'})
 +group(295,[{label:'密码',value:'••••••••••••'},{label:'确认密码',value:'••••••••••••'},
  {label:'完整备份',on:true,n:2},{label:'导出备份',blue:true},{label:'导入备份',blue:true}])
 +mark(73,298,394,94,1)+mark(76,464,244,35,3)
 +lines(83,601,'密码至少 12 个字符，仅导出时需要确认',16,'#727279',22))

add('oixflow','restore','按类别核对更改后再恢复','设置 → 配置历史 → 加密备份 → 导入备份 → 变更',[
 ['先查看每组差异','确认策略组和节点等依赖项是否齐全'],
 ['关闭不想恢复的类别','图中保留本机 DNS，所选设置可能同步到其他设备'],
 ['最后再点恢复','确认后重开 App，核对个人资源和分流设置']
],()=>ios('变更',{back:'加密备份'})
 +group(264,[{label:'恢复',blue:true,n:3}])
 +[['策略组','Work',true],['DNS','resolver.example.com',false],['脚本','Sample.js',true]].map(([label,item,on],i)=>{
   const y=379+i*158
   return T(86,y+24,label,18,'#505866',600)+T(331,y+24,'1',17,'#727279')+toggle(403,y,on)
    +group(y+44,[{label:item,labelSize:18}])+(i<2?mark(76,y-6,387,43,i+1):'')
 }).join(''))

add('shadowrocket','connect','在 Shadowrocket 将延迟测试方法设为 CONNECT','设置 → 延迟测试方法',[
 ['确认已启用 oix DNS 模块','仅在启用此模块后需要切换测试方法'],
 ['选择 CONNECT','在设置中修改，长按首页的测试按钮只对当次生效'],
 ['回到首页重新测试','点「连通性测试」，核对节点旁的延迟数值']
],()=>ios('延迟测试方法')
 +group(287,[{label:'TCP'},{label:'ICMP'},{label:'CONNECT',n:2}])+check(425,418)
 +T(82,517,'模块状态示意',16,'#737682')+group(539,[{label:'oixCloud DNS',value:'已启用',n:1}])
 +T(82,671,'首页示意',16,'#737682')+group(694,[{label:'连通性测试',blue:true,n:3},{label:'Tokyo A',value:'54 ms'}]))

const panelCard=(y,h)=>R(245,y,813,h,'#fff',14,'#d9e2ef')
const panelCheck=(x,y,label,on)=>R(x,y,20,20,on?'#4c74d8':'#fff',4,'#abbdd5')
 +(on?check(x+2,y+5,'#fff'):'')+T(x+34,y+16,label,16,'#435878',500)

add('account','ip-checkout','购买独享 IP 前核对租期与应付金额','节点列表 → 独享 IP → 购买',[
 ['选择月数','每月按 30 天计算，核对到期时间'],
 ['核对应付合计','保证金只能用账户余额支付，不能用佣金'],
 ['确认续费选择与条款','默认勾选自动续费，只租本期请取消勾选']
],()=>website('独享 IP')+panelCard(296,456)
 +T(278,336,'购买独享 IP',24,'#2d466b',650)
 +[['每月价格','¥ 30.00'],['保证金','¥ 20.00'],['到期时间（UTC+8）','2027-01-31 09:41']].map(([k,v],i)=>T(278,381+36*i,k,17,'#617592')+T(1012,381+36*i,v,18,'#354a69',550,'end')).join('')
 +T(278,509,'选择月数',18,'#405877',550)+R(793,475,220,50,'#f4f7fd',7,'#cbd9ed')
 +T(903,507,'−        1        ＋',22,'#365379',600,'middle')+mark(792,475,221,50,1)
 +R(274,546,741,51,'#edf4ff',8)+T(290,579,'应付合计',19,'#305585',650)+T(994,579,'¥ 50.00',22,'#2359af',650,'end')+mark(274,546,741,51,2)
 +panelCheck(282,626,'自动续费',true)+panelCheck(282,681,'我已阅读并同意独享 IP 服务条款',false)
 +mark(273,616,501,101,3)+webButton(804,672,204,'确认购买'))

add('account','ip-renew','在 IP 列表中分别管理续费','节点列表 → 独享 IP → 展开 IP 列表',[
 ['先核对地址与到期时间','同一商品下的多个地址各有租期'],
 ['手动续费','选择月数，核对保证金与应付金额后再确认'],
 ['按地址开启自动续费','开启时不扣款，提前检查套餐与余额']
],()=>website('独享 IP')+panelCard(303,433)
 +T(277,351,'Tokyo   ·   Exclusive IP',23,'#334e75',650)+T(1008,351,'▴',22,'#54709a')
 +[0,1].map(i=>{
   const y=382+i*169
   return L(273,y,1029,y)+T(285,y+49,'192.0.2.'+(10+i),22,'#2b445f',650)
    +T(285,y+88,'到期',16,'#647895')+T(395,y+88,i?'2027-02-14':'2027-01-31',17,'#455a78')
    +T(285,y+121,'保证金',16,'#647895')+T(395,y+121,'¥ 20.00',17,'#455a78')
    +webButton(611,y+56,153,'续费',i?0:2)+T(800,y+82,'自动续费',16,'#456185',500)+toggle(950,y+62,!i)
    +(i?'':mark(275,y+19,289,81,1)+mark(789,y+53,222,47,3))
 }).join(''))

add('account','google-region','对照面板检测与 Google 搜索页的位置来源','节点列表 → 独享 IP 及 Google 搜索结果页底部',[
 ['先看检测状态','「疑似送中」需要再核对实际搜索结果'],
 ['确认搜索使用的出口','在连接记录核对本次搜索的出口'],
 ['查看位置来源','确认地区来自 IP 再判断是否反馈']
],()=>website('独享 IP')+panelCard(301,172)
 +T(281,354,'192.0.2.10',23,'#385473',650)+T(281,423,'Google 地区检测',19,'#455d7d',550)
 +R(571,391,378,48,'#fff1d7',10)+T(760,422,'疑似送中',18,'#945117',600,'middle')+mark(571,391,378,48,1)
 +T(248,535,'Google 搜索结果页底部',22,'#304d74',650)+badge(568,527,2)
 +R(245,567,813,151,'#f1f2f5',12,'#e0e2ea')+T(277,623,'中国大陆',21,'#3e4857',600)
 +T(277,676,'●  根据您的 IP 地址',18,'#42516b',500)+mark(268,643,342,50,3))

add('account','dns-module','在 Shadowrocket 页签找到 oix DNS 模块','用户中心 → 订阅地址 → Shadowrocket',[
 ['选对应客户端','示例使用 Shadowrocket 的通用订阅'],
 ['找到单独的模块行','套餐包含 Fusion 且有模块可用时才显示'],
 ['导入模块','使用模块这一行的导入按钮，地址请勿分享']
],()=>website('订阅地址')+panelCard(310,423)
 +['Shadowrocket','Quantumult X','Loon','Clash / Stash','Surge'].map((a,i)=>T(344+i*153,368,a,16,i?'#59708c':'#3264b8',600,'middle')).join('')
 +L(278,382,414,382,'#3562bd',3)+mark(270,337,147,49,1)
 +['通用订阅','oix DNS 模块'].map((label,i)=>{
   const y=444+134*i
   return T(283,y,label,20,'#304d72',650)+R(283,y+21,348,41,'#f0f5fb',7)+T(300,y+49,'••••••••••••••••',18,'#627da1')
    +webButton(652,y+21,110,'复制')+(i?mark(273,y-32,263,46,2):webButton(776,y+21,112,'二维码'))+webButton(904,y+21,110,'导入',i?3:0)
 }).join('')+T(284,691,'延迟测试方法  ·  CONNECT',17,'#4a668a'))

add('account','passkey','在登录与安全中添加 Passkey','账户设置 → 登录与安全 → Passkey',[
 ['找到 Passkey 卡片','点添加，按网站提示验证身份'],
 ['完成账户验证','已开启两步验证时，按提示输入当前动态码'],
 ['继续并检查结果','系统验证后，回网站核对新增记录']
],()=>website('登录与安全')+panelCard(300,91)
 +T(280,356,english?'Passkeys':'Passkey',22,'#2b405e',650)+webButton(861,326,152,'添加',1)
 +panelCard(413,340)+T(281,457,'添加 Passkey',22,'#2b405e',650)
 +webField(282,499,731,'当前密码','••••••••••••')
 +webField(282,600,731,'两步验证码','••••••',2)
 +T(769,716,'取消',17,'#5b7697')+webButton(859,690,153,'继续',3))

add('account','totp','启用两步验证并确认结果','账户设置 → 登录与安全 → 两步验证 → 开启',[
 ['在自己的页面扫码','用验证器扫码，勿分享二维码或密钥'],
 ['输入当前六位验证码','重新生成密钥后，先在验证器中重新添加'],
 ['确认已开启','提交后等待网站显示开启成功']
],()=>website('登录与安全')+panelCard(296,458)
 +T(279,348,'开启两步验证',24,'#2d466b',650)
 +R(285,394,170,170,'#e9eef6',11)+T(370,470,'二维码',18,'#59708b',600,'middle')+T(370,504,'已遮挡',16,'#59708b',400,'middle')+mark(285,394,170,170,1)
 +webField(505,427,505,'密钥','••••••••••••••••')+T(505,534,'重新生成',17,'#3c69b2',600)
 +Array.from({length:6},(_,i)=>R(289+64*i,600,51,57,'#fff',7,'#bfcee3')).join('')+mark(287,598,375,61,2)
 +T(590,714,'取消',17,'#5b7697')+webButton(687,688,325,'启用两步验证',3))

function networkTools(tab) {
 const tabs=['节点与策略','网络检测','流媒体','实时连接','操作记录']
 return luciHeader()+T(305,252,'网络工具',22,'#395677',550)+webButton(637,221,178,'重新载入')
  +segmented(115,297,889,tabs,tab)+luciCard(115,356,889,386)
}
const routerSelect=(x,y,w,value)=>R(x,y,w,45,'#f7faff',8,'#bfcede')+T(x+15,y+29,value,17,'#344e72',550,'start',w-46)+T(x+w-23,y+29,'▾',17,'#657594')
const subscriptionEditor=()=>luciHeader()+luciCard(115,293,889,453)+T(148,345,'独立订阅',23,'#2f475f',650)

add('oixclash','openwrt-tools','在网络工具中切换节点','服务 → oixClash → 网络工具 → 节点与策略',[
 ['选择手动策略组','确认目标网站使用这个组'],
 ['测速与切换分开操作','测速只检查延迟，点切换才会改变选择'],
 ['检查当前使用','切换后核对标记，再新建连接验证']
],()=>networkTools(0)+routerSelect(144,390,193,'Proxy · 2')+mark(144,390,193,45,1)
 +R(354,390,370,45,'#f6f8fc',8,'#d4dfe9')+T(370,419,'⌕  搜索节点或协议',17,'#6f8298')
 +webButton(742,392,232,'测速筛选结果')
 +['Tokyo A','Tokyo B'].map((name,i)=>{
   const x=143+427*i
   return R(x,470,406,236,i?'#fff':'#f6faff',14,i?'#d5dfea':'#4985dd')
    +T(x+24,517,name,23,'#2a4463',650)+T(x+363,516,'☆',23,'#60758d')+T(x+24,555,'AnyTLS',16,'#60758d')
    +T(x+23,606,i?'54 ms':'42 ms',18,'#226d58',600)
    +(i?webButton(x+202,579,172,'切换',2):R(x+202,579,172,40,'#dbeafe',8)+T(x+288,605,'当前使用',17,'#245797',600,'middle')+mark(x+202,579,172,40,3))
    +T(x+24,675,'流媒体检测',17,'#335b9c',550)
 }).join(''))

add('oixclash','openwrt-streaming','核对要检测的策略组与流媒体结果','服务 → oixClash → 网络工具 → 流媒体',[
 ['确认检测策略组','要测主策略，先选 Proxy'],
 ['选择检测范围','可以检测全部服务，也可只测一个'],
 ['结果仅作参考','地区和响应状态无法证明会员权限，请在应用内验证']
],()=>networkTools(2)
 +T(145,415,'检测策略组',18,'#334c70',600)+routerSelect(320,386,274,'Proxy')+mark(320,386,274,45,1)+webButton(715,389,255,'检测全部服务',2)
 +['Netflix','YouTube Premium','Disney+','Prime Video'].map((name,i)=>{
   const x=142+i%2*427,y=465+Math.floor(i/2)*132
   return luciCard(x,y,405,111)+T(x+17,y+38,name,19,'#284662',650)+T(x+380,y+38,'检测服务',15,'#3864ae',550,'end')
    +T(x+18,y+82,i===1?'暂无法判断':'JP     ·     HTTP 200     ·     148 ms',17,'#506882')
    +(i===0?mark(x+12,y+54,335,42,3):'')
 }).join(''))

add('oixclash','openwrt-live','用实时连接核对域名、规则与出口','服务 → oixClash → 网络工具 → 实时连接',[
 ['按域名筛选','保持工具页打开，从受管设备重新访问网站'],
 ['核对设备与规则','在新连接中检查来源设备和命中条件'],
 ['确认出口','只需查看时不用点断开，该操作会中断连接']
],()=>networkTools(3)
 +R(147,389,402,48,'#f7faff',9,'#c8d5e4')+T(166,420,'⌕   example.com',19,'#365076')+mark(147,389,402,48,1)
 +webButton(613,395,181,'暂停刷新')+webButton(816,395,147,'刷新')
 +T(146,498,'活动连接',21,'#334e73',650)+T(959,497,'展示 1',17,'#557290',500,'end')
 +luciCard(144,520,823,180)+T(170,570,'example.com:443    ·    TCP',21,'#244568',600)+T(936,569,'断开',17,'#ae4944',500,'end')
 +T(170,626,'192.0.2.5  →  DomainSuffix (example.com)',18,'#466280',500)+mark(161,597,421,43,2)
 +T(605,626,'→',18,'#255998')+T(666,626,'Proxy  /  Tokyo A',18,'#255998',600)+mark(649,597,232,43,3)+T(170,675,'↑ 2 KiB     ↓ 18 KiB',16,'#5f758d'))

add('oixclash','openwrt-merge','筛选节点并选择合并方式','服务 → oixClash → 独立订阅 → 合并或筛选节点',[
 ['勾选来源','只复制节点，原策略组与规则不会跟随'],
 ['填写筛选条件','保留名称含 Tokyo 且不含 Test 的节点'],
 ['选择生成方式','副本固定，动态合并可在更新订阅时刷新']
],()=>subscriptionEditor()
 +panelCheck(156,387,'来源',true)+T(301,404,'Office',19,'#324b6e',600)
 +panelCheck(156,440,'来源',true)+T(301,457,'Home',19,'#324b6e',600)+mark(144,377,254,96,1)
 +L(146,497,968,497)+T(150,537,'▾  合并或筛选节点',20,'#334f76',600)
 +webField(151,578,249,'副本名称','Tokyo mix')+webField(424,578,253,'名称包含','Tokyo')
 +webField(701,578,253,'排除名称','Test')+mark(415,552,549,91,2)
 +webButton(476,674,224,'生成副本')+webButton(724,674,230,'动态合并')+mark(465,665,498,58,3))

add('oixclash','openwrt-local','只为选中的订阅保存本机优先规则','服务 → oixClash → 独立订阅 → 本机优先规则',[
 ['核对订阅名称','本机优先规则只属于正在编辑的配置'],
 ['每行一条规则','覆写规则未命中时才检查本机规则'],
 ['保存后验证','保存空列表会删除本机规则']
],()=>subscriptionEditor()
 +T(150,411,'Office',21,'#344e71',600)+webButton(450,382,245,'本机优先规则',1)+webButton(717,382,240,'远程规则集')
 +T(151,487,'Office  ·  本机优先规则',19,'#435d7e',600)
 +R(151,514,805,123,'#f8fafc',9,'#c7d5e4')+T(172,555,'DOMAIN-SUFFIX,example.com,DIRECT',20,'#334968')+mark(151,514,805,123,2)
 +webButton(151,669,228,'保存本机规则',3)+T(427,696,'关闭编辑',17,'#4c6788'))

add('oixclash','openwrt-remote','绑定远程规则集并选择匹配策略','服务 → oixClash → 独立订阅 → 远程规则集',[
 ['填写可信的 HTTPS 地址','替换前保留原地址，含凭据的链接不要分享'],
 ['在路由器上选策略','远程文件只写匹配条件'],
 ['下载并应用','回到列表核对规则数量和策略']
],()=>subscriptionEditor()
 +T(152,410,'Office  ·  远程规则集',20,'#304d73',600)
 +webField(153,467,801,'HTTPS 规则集地址','••••••••••••••••••••••',1)
 +T(155,596,'匹配策略',18,'#486481',600)+routerSelect(325,567,353,'Proxy')+mark(325,567,353,45,2)
 +webButton(153,660,268,'下载并应用',3)+T(465,687,'取消',17,'#566e8c'))

add('oixclash','openwrt-tun','在 OpenWrt 设置双栈和访客网接口','服务 → oixClash → 高级接管 → 接管方式',[
 ['选择双栈','先核对设备列表，关闭 IPv6 防绕过'],
 ['按需填写接口','仅填已隔离的网桥或 VLAN 设备名，主网单独使用时留空'],
 ['保存后确认试运行','连接会中断，检查主网、访客网与隔离状态']
],()=>luciHeader()+luciCard(115,290,889,448)
 +T(151,345,'高级接管',23,'#334f75',650)+T(151,425,'接管方式',18,'#395475',600)
 +segmented(335,398,617,['标准模式','TUN · IPv4','TUN · 双栈'],2)+mark(749,397,204,41,1)
 +webField(151,503,796,'访客网接口','br-guest br-iot',2)+webButton(706,643,239,'保存并应用',3))

add('oixclash','merlin-tun','在梅林设置双栈和访客网接口','软件中心 → oixClash → 高级设置 → 接管方式',[
 ['勾选开启','在主网操作，先备份并检查双栈条件'],
 ['选择双栈并填写接口','填写已隔离的网桥名称，仅用主网时留空'],
 ['保存并应用','服务会重启，分别检查 IPv6 和访客隔离']
],()=>merlin('运行')
 +oxHead(247,'运行')+oxRow(282,'开启',65)+oxCheck(447,306)+mark(429,292,58,43,1)
 +oxHead(387,'高级设置 · 代理、DNS 与规则')
 +oxRow(420,'接管方式',81)+R(431,440,401,41,'#243940',6,'#7b9099')+T(454,466,'TUN · IPv4 + IPv6      ▾',18,'#fff')
 +oxRow(501,'访客网接口',81)+R(431,520,401,41,'#243940',6,'#7b9099')+T(454,547,'br1 br2',18,'#fff')
 +mark(420,431,425,141,2)+oxButton(531,657,246,'保存并应用',3))

const overrideHeader=()=>luciHeader()+T(305,252,'覆写模块',22,'#395677',550)+luciCard(115,286,889,458)
const overrideRow=(y,name)=>T(150,y+27,'#1',18,'#37516f',650)
 +R(191,y,287,40,'#fff',7,'#c8d6e6')+T(206,y+26,name,18,'#304867')
 +oxCheck(516,y+12)+T(545,y+26,'启用模块',17,'#344e71')+webButton(774,y,183,'移除模块')
const overrideSave=()=>webButton(721,676,236,'保存并应用',3)
add('oixclash','openwrt-module','在 OpenWrt 添加本机覆写规则','服务 → oixClash → 覆写模块 → 本机覆写模块',[
 ['新增模块','名称便于识别，启用后按列表顺序匹配'],
 ['填写模块内容','替换示例域名，规则模式下优先匹配'],
 ['检查草稿再应用','设备和网络改动也会一起保存']
],()=>overrideHeader()+T(150,349,'本机覆写模块',22,'#354c6d',600)+webButton(502,320,181,'新增模块',1)+webButton(714,320,243,'新增远程订阅')
 +overrideRow(399,'Office')+R(151,477,806,160,'#f8fafc',9,'#c7d5e4')
 +T(173,521,'+rules:',19,'#354c6d')+T(196,559,'- DOMAIN-SUFFIX,office.example,DIRECT',19,'#354c6d')
 +mark(151,477,806,160,2)+overrideSave())

function overrideSource(list){
 return overrideHeader()+(list
  ? T(150,334,'绕过目标 IP',18,'#354c6d',600)+R(151,351,502,56,'#f8fafc',7,'#c7d5e4')+T(167,385,'203.0.113.5',17,'#445a77')+webButton(685,359,272,'订阅绕过 IP',1)
  : T(150,350,'本机覆写模块',22,'#354c6d',600)+webButton(502,320,181,'新增模块')+webButton(714,320,243,'新增远程订阅',1))
  +overrideRow(list?427:390,list?'Office IPs':'Office DNS')
  +webField(151,506,461,'HTTPS 原文地址','••••••••••••••••••••')
  +webField(645,506,312,'更新间隔（分钟）','1440')+mark(146,483,816,87,2)
  +R(152,592,17,17,'#fff',3,'#8197ac')+T(181,607,'信任内网 HTTP 来源',16,'#415a78')
  +R(151,626,806,35,'#f8fafc',7,'#c7d5e4')+T(168,649,'保存并启用后下载模块',15,'#728198')
  +overrideSave()
}
add('oixclash','openwrt-feed','在 OpenWrt 订阅远程覆写','服务 → oixClash → 覆写模块 → 新增远程订阅',[
 ['新增远程订阅','使用可信的模块原文，先检查规则和 DNS'],
 ['填写地址与间隔','默认使用公网 HTTPS，填 0 仅手动更新'],
 ['启用并保存','首次下载后检查结果，再用新连接验证']
],()=>overrideSource(false))

add('oixclash','openwrt-bypass','在 OpenWrt 订阅绕过 IP','服务 → oixClash → 覆写模块 → 订阅绕过 IP',[
 ['添加地址列表','文件只写 IP 和网段，手填地址仍然保留'],
 ['设置更新间隔','默认 1440 分钟，填 0 仅手动更新'],
 ['应用并核对','下载后与手填和模块中的地址合并去重']
],()=>overrideSource(true))

const merlinOverrides=()=>merlin('高级设置 · 代理、DNS 与规则')+oxHead(246,'覆写与绕过')
 +oxRow(279,'绕过目标 IP',218)+R(424,300,598,109,'#233640',5,'#8ca0a7')
 +T(443,339,'203.0.113.5',18,'#e4edf5')+T(443,377,'198.51.100.0/24',18,'#e4edf5')
add('oixclash','merlin-bypass','在梅林绕过指定服务器或网段','软件中心 → oixClash → 高级设置 → 覆写与绕过',[
 ['填写真实目标地址','替换为服务器地址或网段，每行一项'],
 ['也可订阅绕过 IP','在多台路由器上共用一份地址列表'],
 ['检查后应用','保存后从受接管的设备重新连接目标']
],()=>merlinOverrides()+mark(424,300,598,109,1)+oxButton(425,438,271,'订阅绕过 IP',2)
 +oxRow(497,'本机覆写模块',92)+oxButton(425,523,271,'展开覆写模块')+oxButton(535,662,234,'保存并应用',3))

add('oixclash','merlin-snapshot','在梅林迁移覆写快照','软件中心 → oixClash → 高级设置 → 覆写与绕过 → 本机覆写模块',[
 ['保持模块展开','导出前先保存需要迁移的修改'],
 ['导出已保存的覆写','另存来源与间隔，检查停用模块和注释'],
 ['导入会替换草稿','先备份目标路由器，导入后核对再应用']
],()=>merlinOverrides()+oxButton(425,438,271,'订阅绕过 IP')
 +oxRow(497,'本机覆写模块',168)+oxButton(425,519,170,'收起覆写模块',1)
 +oxButton(617,519,135,'新增模块')+oxButton(772,519,245,'新增远程订阅')
 +oxButton(425,595,286,'导出已保存的覆写',2)+oxButton(737,595,279,'导入覆写文件',3)
 +oxButton(535,693,234,'保存并应用'))

add('oixclash','openwrt-dns-filter','在 OpenWrt 调整域名解析','服务 → oixClash → 设备管理 → DNS 模式',[
 ['选择 Fake-IP','标准模式需安装组件并开启 UDP 转发'],
 ['按需开启 IPv6 解析分流','允许直连域名获取真实 IPv6 地址'],
 ['追加过滤域名','每行一个，返回真实地址，仍按规则分流']
],()=>luciHeader()+T(305,252,'设备管理',22,'#395677',550)+luciCard(115,286,889,458)
 +T(153,349,'DNS 模式',19,'#354c6d',600)+segmented(408,321,547,['Redir-Host','Fake-IP'],1)+mark(681,320,275,41,1)
 +T(153,427,'IPv6 解析分流',18,'#354c6d',600)+toggle(432,402,true)+mark(144,387,372,61,2)
 +T(153,500,'Fake-IP 过滤',18,'#354c6d',600)+R(151,522,805,111,'#f8fafc',9,'#c7d5e4')
 +T(171,562,'nas.example.com',18,'#354c6d')+T(171,602,'+.example.org',18,'#354c6d')+mark(151,522,805,111,3)
 +webButton(721,672,236,'保存并应用'))

add('oixclash','openwrt-logs','在 OpenWrt 查看运行日志','服务 → oixClash → 运行状态 → 运行日志',[
 ['按级别筛选','先查看错误，再切回全部核对前后事件'],
 ['核对发生时间','向上滚动会暂停刷新，便于对照故障时间'],
 ['下载当前结果','先检查内容再分享，清空前保留所需记录']
],()=>luciHeader()+T(305,252,'运行状态',22,'#395677',550)+luciCard(115,286,889,458)
 +T(151,342,'运行日志',23,'#354c6d',650)+T(958,340,'收起日志',16,'#42619c',550,'end')
 +segmented(150,381,384,['全部','信息','警告','错误'],0)+mark(150,381,384,39,1)
 +webButton(568,381,125,'复制日志')+webButton(710,381,125,'下载日志',3)+webButton(851,381,113,'清空日志')
 +R(150,469,814,212,'#f5f8fb',8,'#c7d5e4')+mark(150,469,814,212,2)
 +[['09:41:03','信息','服务已启动'],['09:42:15','警告','域名解析失败'],['09:42:19','警告','网络请求超时']].map(([time,level,msg],i)=>{
  const y=517+i*59
  return T(177,y,time,17,'#687c94')+T(321,y,level,17,i?'#ab6511':'#367068',600)+T(473,y,msg,18,'#344e72')
 }).join(''))

add('oixclash','merlin-core-upload','在梅林手动上传内核','软件中心 → oixClash → 诊断、备份与更新 → 内核更新',[
 ['先检查更新','检查后 24 小时内上传，重启需重查'],
 ['下载对应内核','保留原始 .gz 压缩包，不要解压或改名'],
 ['上传并安装','安装会短暂断网，完成后核对版本与连接']
],()=>merlin('诊断、备份与更新')+oxHead(248,'内核更新')
 +oxRow(281,'内核更新',307)+oxButton(428,315,276,'检查内核更新',1)+oxButton(732,315,278,'回退上一版内核')
 +T(430,419,'自动下载失败时，可在本机下载对应内核，24 小时内上传原始 .gz 文件',16,'#e4edf5',400,'start',576)
 +T(448,513,'下载对应内核',18,'#a3e5ff',600,'start',234)+mark(428,481,270,51,2)
 +oxButton(732,486,278,'上传并安装',3))

function helperWindow(title){
 return helperDesktop()+R(129,184,862,561,'#f7f9fc',17,'#c4cedd')
  +['#ed776e','#f4c25e','#67bd7c'].map((c,i)=>circ(160+22*i,216,7,c)).join('')
  +T(560,227,title,23,'#2a3c54',600,'middle')+L(137,253,983,253)
}

function ocSettings(active){
 return R(30,130,1060,653,'#f5f5f5',15)+R(30,130,1060,55,'#283643',15)
  +T(55,166,'OpenWrt',25,'#fff',600)+T(242,166,'服务',19,'#fff')+T(333,166,'OpenClash',19,'#fff')
  +T(63,231,'OpenClash',30,'#333',650)+segmented(64,261,991,['运行状态','插件设置','配置订阅','配置管理'],active)
  +R(64,329,991,415,'#fff',8,'#ddd')
}

function ocUpload(type,name){
 return ocSettings(3)+webField(115,402,858,'上传文件类型',type+' (.tar.gz)',1)
  +R(115,519,859,68,'#f2f5f8',9,'#ccd9e5')+T(137,562,name,20,'#405978')+mark(115,519,859,68,2)
  +webButton(115,650,161,'上传',3)+webButton(316,650,161,'备份')
}

function appSubscription(active,dns){
 const rows=['完整配置','节点列表']
 if(dns)rows.push(dns)
 return website('订阅地址')+panelCard(310,432)
  +['Shadowrocket','Quantumult X','Loon','Clash / Stash','Surge'].map((s,i)=>{
   const x=344+i*153
   return T(x,368,s,16,active===i?'#3264b8':'#59708c',600,'middle')
    +(active===i?L(x-68,382,x+68,382,'#3562bd',3)+mark(x-73,337,146,49,1):'')
  }).join('')
  +rows.map((s,i)=>{
   const y=435+i*107
   return T(283,y,s,19,'#304d72',650)+R(283,y+12,348,40,'#f0f5fb',7)+T(300,y+40,'••••••••••••••••',18,'#627da1')
    +webButton(652,y+12,110,'复制',!i&&active!==2?2:0)
    +(!i?webButton(776,y+12,112,'二维码'):'')
    +(i!==1&&dns?webButton(904,y+12,110,'导入',!i&&active===2?2:0):'')
    +(i===rows.length-1?mark(273,y-27,261,38,3):'')
  }).join('')
}

add('oixflow','preview','预览批量导入的节点','代理 → 服务器 → 添加 → 链接 → 继续',[
 ['检查每条链接','每行粘贴一个节点，订阅网址单独导入'],
 ['按行号排查','第 3 行重复，第 4 行无效，取消后可修正'],
 ['确认导入','核对新增节点后再点导入']
],()=>ios('预览导入',{back:'取消',action:'导入'})+badge(478,235,3)
 +group(290,[{label:'已跳过',value:'2'},{label:'重复',value:'#3',n:2},{label:'无效链接',value:'#4'}])
 +group(553,[{label:'HK-A',sub:'#1',n:1},{label:'HK-B',sub:'#2'}],{title:'新增'}))

add('oixflow','history','恢复第三方订阅的历史版本','代理 → 服务器 → 长按订阅 → 版本历史',[
 ['选择比较基准','保留当前版本，选择一条本机历史'],
 ['检查差异','先检查恢复后会移除的节点及其引用'],
 ['决定是否恢复','恢复会替换这份订阅的当前节点']
],()=>ios('版本历史',{back:'取消'})
 +group(270,[{label:'比较基准',value:'当前版本',chev:true,n:1},{label:'2026-12-21  09:41:00'},{label:'2026-12-20  19:05:12'}])+check(426,343)
 +group(505,[{label:'HK-B'}],{title:'新增'})+group(628,[{label:'HK-C',n:2}],{title:'移除'})
 +group(753,[{label:'恢复',danger:true,n:3}]))

add('oixflow','conditions','按网络条件选择组内出口','代理 → 策略 → 添加策略组 → 网络条件',[
 ['先选择默认出口','未匹配时使用这个目标'],
 ['填写第一行条件','示例匹配名称以 Office- 开头的 Wi-Fi'],
 ['指定目标','保存后在主页选中该组，切网验证']
],()=>ios('Office',{back:'取消',action:'保存'})
 +group(278,[{label:'名称',value:'Office'},{label:'类型',value:'网络条件',chev:true}])
 +group(456,[{label:'默认',value:'Tokyo A',chev:true,n:1}])
 +group(612,[{label:'SSID:Office-*',n:2},{label:'目标',value:'Tokyo B',chev:true,n:3},{label:'添加条件',blue:true}],{title:'网络条件'}))

add('oixflow','dynamic','按名称自动加入策略组','代理 → 策略 → 编辑策略组 → 动态成员',[
 ['选中订阅','后续更新时，匹配的新节点也能加入'],
 ['填写名称过滤','示例只选择名称以 HK- 开头的节点'],
 ['先预览再应用','检查生效成员，应用后还要保存策略组']
],()=>ios('动态成员',{back:'',action:'应用'})
 +group(286,[{label:'Example A',on:true,n:1},{label:'Example B',on:false}],{title:'订阅'})
 +group(478,[{label:'^HK-',n:2}],{title:'名称过滤'})
 +group(631,[{label:'HK-A',n:3},{label:'HK-B'}],{title:'生效成员'}))

add('oixflow','tests','选择延迟测试范围','代理 → 服务器 → 长按测速按钮',[
 ['轻点测当前列表','包含未归类节点和已展开的内容'],
 ['重测失败项','当前列表有失败记录时单独重试'],
 ['全部测试','包含折叠的订阅，链在链式代理页测试']
],()=>ios('代理',{large:true,tab:'代理',action:'◴    ＋'})
 +segmented(70,266,400,['服务器','链式代理','策略'])
 +group(578,[{label:'Example A',value:'2',bold:true},{label:'HK-A',value:'52 ms'},{label:'HK-B',value:'—'},{label:'Example B',chev:true}])
 +R(105,327,368,213,'#f9f9fb',18,'#d3d6df')
 +['测试当前列表（2）','重测失败项','全部测试'].map((label,i)=>T(134,372+i*66,label,19)+mark(119,339+i*66,335,49,i+1)).join(''))

add('oixflow','hosts','批量导入主机映射','设置 → DNS → 主机映射 → 导入主机映射',[
 ['一行一条','示例地址需要换成实际可达的主机地址'],
 ['核对预览','检查行号和域名，先处理重复和错误'],
 ['点保存','回到主机映射检查列表，再测试 DNS']
],()=>ios('导入主机映射',{back:'',action:'保存'})+badge(475,236,3)
 +R(68,277,404,177)+T(84,319,'printer.example.com = 192.0.2.1',18)+T(84,355,'192.0.2.2 nas.example.com',18)+mark(71,280,398,171,1)
 +group(566,[{label:'#1   printer.example.com',sub:'192.0.2.1',n:2},{label:'#2   nas.example.com',sub:'192.0.2.2'}],{title:'预览'}))

add('oixflow','clients','临时更改单台设备的代理模式','设置 → 代理服务 → 代理客户端 → 客户端连接',[
 ['核对来源 IP','确认正在操作的设备，地址可能重新分配'],
 ['选择模式','只对本次会话中该设备的新连接生效'],
 ['中断前先检查','全部断开会中断这台设备的现有连接']
],()=>ios('192.0.2.15',{back:'代理客户端'})+badge(355,208,1)
 +group(296,[{label:'代理模式',value:'规则',chev:true,n:2}])
 +group(458,[{label:'example.com:443',sub:'TCP   ·   Proxy'},{label:'example.org:443',sub:'TCP   ·   Proxy'},{label:'全部断开',danger:true,n:3}],{title:'2 个连接'}))

add('oixflow','gateway','只在可信接入点检测网关','设置 → 网络预设',[
 ['核实当前 Wi-Fi','确认连接的是自己信任的接入点'],
 ['按需开启检测','收到网关响应后会切为直连，广播未经认证'],
 ['关闭检测','在原网络关闭，或换网后忘记原网关']
],()=>ios('网络预设')
 +group(292,[{label:'Home Wi-Fi',chev:true,n:1}],{title:'当前 Wi-Fi'})
 +group(426,[{label:'在此 Wi-Fi 检测 Anywhere Gateway',labelSize:16,on:true,n:2}])
 +lines(84,523,'网关响应后切换为直连',16,'#727279',21)
 +T(83,693,'切换 Wi-Fi 后',16,'#727279')+group(711,[{label:'忘记受信任的网关',danger:true,n:3}]))

add('apple-tv','chains','用遥控器选择或测试代理链','Apple TV → 代理 → 链式代理',[
 ['点按选择','先确认每一跳的节点或组仍可用'],
 ['长按测试','长按链名，选择测试延迟'],
 ['编辑本地配置','镜像模式下请在手机或平板编辑']
],()=>R(30,130,1060,653,'#e9edf4',16)+T(84,206,'链式代理',38,'#25354d',650)
 +['HK-A → Tokyo','HK-B → Tokyo','全部测试','添加代理链'].map((s,i)=>R(84,254+99*i,951,76,i?'#f8faff':'#fff',14)+T(115,301+99*i,s,24,'#344961',550)).join('')
 +mark(84,254,451,76,1)+R(581,319,420,213,'#fff',20,'#c5cede')
 +T(616,375,'测试延迟',23,'#344961')+mark(598,335,382,63,2)
 +T(616,458,'编辑',23,'#344961')+mark(598,417,382,62,3))

add('flclash','temporary','给一个域名临时更换出口','请求 → 连接 → 详情 → ⋯ → 临时分流',[
 ['确认匹配条件','只处理当前域名，避免扩大到整个后缀'],
 ['选好目标后点确定','选择当前配置的策略组或内置目标'],
 ['选择时长','选定即保存，重新访问并检查新连接']
],()=>material('添加规则','请求')
 +mhead(258,'临时分流')+field(166,302,850,'域名','example.com',{n:1})
 +mrow(380,'出口',{value:'Media'})+button(824,467,202,'确定',2)
 +R(151,552,891,190,'#fff4f7',23,'#e2d4d9')+T(182,596,'时长',21,'#553443',600)
 +['15 分钟','1 小时','本次连接','手动取消前'].map((t,i)=>button(179+i*213,642,190,t,i===0?3:0)).join(''))

add('flclash','modules','预览一个本地分流模块','工具 → 分流模块 → ＋ → 新建本地模块',[
 ['给模块命名','保存在当前配置下，便于单独启停'],
 ['一行一条规则','检查预览中跳过的行号'],
 ['检查出口','缺少任一出口时，整个模块会被跳过']
],()=>material('新建本地模块')
 +field(175,268,840,'名称','Media',{n:1})+R(174,371,841,130,'#f8f0f3',8,'#c5b5bc')
 +T(194,418,'DOMAIN-SUFFIX,example.com,Media',20,'#654b57')+T(194,460,'DOMAIN,example.org,DIRECT',20,'#654b57')+mark(174,371,841,130,2)
 +button(816,535,191,'预览')+mhead(603,'出口')+mrow(623,'Media → Media-Group',{n:3}))

add('flclash','rule-test','检查域名会命中哪条规则','工具 → 规则匹配测试',[
 ['填入实际条件','补充已知的 IP、端口或进程信息'],
 ['点测试匹配','使用已加载的规则，不会联网'],
 ['再检查新请求','模拟结果不代表节点可用']
],()=>material('规则匹配测试')
 +field(166,276,868,'域名','media.example.com',{n:1})+field(166,386,511,'IP','192.0.2.8')+field(725,386,309,'端口','443')
 +button(809,493,219,'测试匹配',2)+mhead(585,'规则')
 +mrow(609,'DOMAIN-SUFFIX,example.com',{value:'Media',n:3}))

add('flclash','channel','选择更新通道','关于 → 更新通道',[
 ['核对当前版本','每台设备单独选择更新通道'],
 ['选择正式版或测试版','切换后重新检查版本，安装前需确认'],
 ['需要回退时','仅支持自动替换的包可在应用内回退']
],()=>material('关于')
 +R(156,252,880,108,'#f8eef0',15)+T(190,300,'FlClash for oixCloud',25,'#704654',600)
 +T(190,337,'0.9.6-pre.2',18,'#705563')+mark(172,310,252,38,1)
 +mhead(430,'更新通道')+segmented(172,459,831,['正式版','测试版'],0,true)+mark(172,459,831,39,2)
 +button(714,622,285,'回退到正式版',3))

add('flclash','history','从配置历史恢复源文件','配置 → 配置菜单 → 更多 → 配置历史',[
 ['选择旧版本','只列出该配置已保存的版本'],
 ['对比至当前文件','与其他历史比较时不显示回退操作'],
 ['先保留当前修改','回退替换源文件，已有覆写保留']
],()=>material('配置历史','配置')
 +mrow(260,'2026-12-21   09:41',{sub:'Example.yaml   ·   24 KiB',value:'✓',n:1})
 +mrow(351,'对比至',{value:'当前文件',n:2})
 +mhead(478,'变化明细 · #1 → 当前文件')
 +mrow(510,'规则',{sub:'12 → 13   ·   +1   −0   Δ0   ·   #3'})
 +button(753,662,270,'回退到此版本',3))

add('flclash','scenes','在指定 Wi-Fi 自动选择节点','工具 → 网络场景 → 添加',[
 ['选手动组','每个组只采用第一条匹配的场景'],
 ['选择节点','切换影响新连接，手动选择优先'],
 ['指定网络','准确填写 SSID，具体网络排在通用选项前']
],()=>material('网络场景')
 +mhead(268,'Example.yaml')+mrow(303,'代理组',{value:'Media',n:1})
 +mrow(389,'节点',{value:'Tokyo A',n:2})+mrow(475,'网络类型',{value:'指定 Wi-Fi（SSID）',n:3})
 +field(172,584,853,'SSID','Home Wi-Fi'))

add('flclash','avoid','临时避开一个自动组成员','代理 → 自动组 → 节点菜单 → 临时避开',[
 ['确认策略组','只影响当前组的新连接'],
 ['选择避开时长','可选 15 分钟、1 小时或本次连接'],
 ['查看标记','要提前结束，从菜单取消避开']
],()=>material('代理','代理')+T(175,280,'Media   ·   URL Test',22,'#76495a',600)+mark(164,247,368,51,1)
 +mrow(327,'Tokyo A',{value:'52 ms'})+mrow(412,'Tokyo B   ⊘',{w:339,n:3})
 +R(537,376,467,322,'#fff5f8',24,'#e8d9de')+T(573,425,'临时避开',22,'#573a44',600)
 +['15 分钟','1 小时','本次连接'].map((s,i)=>T(585,497+i*70,s,19)).join('')+mark(563,459,410,55,2))

add('flclash','dns-test','比较内核和系统 DNS 应答','工具 → DNS 诊断',[
 ['输入域名','不带协议或路径，内核查询 A 和 AAAA'],
 ['开启对照前确认','域名也会发送给所选的解析器'],
 ['比较结果','核对响应码和地址，再查应用实际请求']
],()=>material('DNS 诊断')
 +field(165,272,855,'域名','example.com',{n:1})+mrow(366,'系统 DNS',{on:true,n:2})
 +button(795,466,232,'查询 DNS')+mhead(570,'响应码和地址一致')
 +mrow(592,'A',{value:'192.0.2.1',n:3})+mrow(662,'AAAA',{value:'2001:db8::1'}))

add('flclash','usage','查看并保存流量总量','工具 → 流量统计 → 显示 → 流量历史',[
 ['区分流量来源','本机统计包含直连与代理流量'],
 ['按需开启','正式版默认不保存历史'],
 ['先确认再清理','关闭保存并确认会清除已有历史']
],()=>material('流量统计')
 +R(160,270,874,138,'#f9edf1')+T(194,323,'↑  184 MiB',26,'#714052',600)+T(194,371,'↓  1.2 GiB',26,'#714052',600)+mark(160,270,874,138,1)
 +mhead(482,'流量历史')+mrow(506,'保存流量总量',{on:true,n:2})
 +button(780,651,245,'清除数据',3))

add('flclash','android-quick','使用 Android 快捷操作','仪表盘闪电图标、通知或桌面小组件',[
 ['切换配置','切换后检查当前节点和组'],
 ['测试组延迟','选择要测试的代理组'],
 ['定时暂停','暂停期间应用可能直接联网']
],()=>R(42,127,454,810,'#fffbfc',32,'#e4d8df')+T(69,164,'9:41',17,'#332b2e',600)
 +T(74,228,'快捷操作',27,'#593945',600)+R(68,278,398,106,'#f6e8ec',16)
 +T(92,320,'Example.yaml',21,'#774b58',600)+T(92,358,'Media   ·   Tokyo A',17,'#875366')
 +['选择节点','切换配置','测试指定代理组延迟','定时暂停代理'].map((s,i)=>mrow(436+i*91,s,{x:68,w:398,n:i})).join('')
 +R(214,911,110,5,'#43363b',3))

add('flclash','beta-account','测试版备份账号前核对范围','v0.9.6-pre.2 → 工具 → 备份与恢复 → 选项',[
 ['确认已登录','仅下一次备份包含账号'],
 ['设置备份口令','单独保存口令，遗失后无法恢复账号'],
 ['妥善保管文件','仅登录凭据加密，其他内容仍需保护']
],()=>material('备份与恢复')
 +mrow(246,'包含 oixCloud 账号',{on:true,n:1})
 +R(249,346,709,358,'#fff5f8',26,'#decdd3')+T(282,398,'包含 oixCloud 账号',25,'#49343f',600)
 +field(287,449,627,'备份口令','••••••••••••••••',{n:2})
 +field(287,550,627,'确认密码','••••••••••••••••')+button(737,637,172,'备份',3))

add('helper','team-rules','确认团队规则来源','菜单栏 oixCloud → 接入',[
 ['核对接入方式','保留自己的 Surge 配置时使用多端口映射'],
 ['查看生成规则','网站账户选团队席位时显示团队基础规则'],
 ['检查配置后再接入','更新节点不会复制个人套餐规则']
],()=>helperDesktop()+R(272,172,576,596,'#f8f9fc',18,'#c4cedd')
 +T(301,210,'oixCloud Helper',20,'#1c293b',650)+segmented(294,228,532,['概览','节点','活动','接入','账户'],3)
 +segmented(310,309,500,['本地多端口映射','单端口'])+mark(310,309,500,39,1)
 +R(294,394,532,198,'#fff',12,'#dde2eb')+T(316,438,'接入 Surge',18,'#1664c4',600)+mark(307,403,498,56,3)
 +T(316,507,'生成规则',17,'#39445b')+T(778,507,'团队基础规则',17,'#3c6e9b',600,'end')+mark(306,473,502,52,2)
 +T(316,566,'复制本机节点列表 URL',17,'#384052')+T(317,664,'节点更新后自动接入 Surge',16,'#384052')+toggle(750,641,false))

add('helper','ports','设置固定映射端口','右键菜单栏图标 → 打开管理窗口 → 固定端口',[
 ['新增端口','选择节点和未占用的端口'],
 ['检查启用项','仅固定端口模式下留空会停用全部映射'],
 ['应用并验证','按需刷新本地订阅或重新接入 Surge']
],()=>helperWindow('固定端口')
 +segmented(177,299,502,['自动映射','仅固定端口'],1)+webButton(817,299,127,'新增',1)
 +R(173,395,772,199,'#fff',10,'#dce3ef')
 +[['名称','Office'],['节点','Tokyo A'],['端口','7301'],['协议','SOCKS5'],['状态','已启用']].map(([title,v],i)=>T(203+i*151,436,title,16,'#64748b')+T(203+i*151,496,v,18,'#334155',550)).join('')
 +L(174,456,945,456)+mark(183,465,750,54,2)
 +T(176,658,'启用 1  ·  停用 0',17,'#556987')+webButton(721,632,221,'保存并应用',3))

add('helper','store','查看套餐报价与已购订单','右键菜单栏图标 → 打开管理窗口 → 商店',[
 ['先看报价','报价阶段取消不会产生订单'],
 ['检查已购','付款结果不明时先查记录'],
 ['充值前核对','使用个人账户结算，关窗口不会取消订单']
],()=>helperWindow('商店')
 +segmented(177,296,758,['套餐','已购','充值'])+mark(433,295,245,41,2)+mark(691,295,242,41,3)
 +R(177,391,758,223,'#fff',12,'#dde2eb')
 +[['计费周期','1 个月'],['支付方式','•••'],['优惠码','—']].map(([a,v],i)=>T(209,436+i*71,a,18,'#30445f',550)+T(893,436+i*71,v,18,'#64748b',400,'end')).join('')
 +webButton(699,650,226,'查看报价',1))

add('helper','linux-refresh','请求更新后核对状态','Linux 终端 → Docker Compose',[
 ['请求更新','在 Compose 目录运行 refresh'],
 ['等待处理','accepted 表示已受理'],
 ['重新读取状态','检查刷新时间与映射数量，再测试连接']
],()=>R(30,130,1060,653,'#1e222b',15)+R(30,130,1060,38,'#2d323f',14)
 +T(560,154,'user@linux-server: ~/helper',14,'#abb2bf',500,'middle')
 +T(70,241,'$ docker compose exec helper oixcloud-external-proxy-program --action refresh',19,'#61afef',600)+mark(57,207,965,54,1)
 +T(70,322,'accepted',19,'#98c379')+mark(57,286,271,57,2)
 +T(70,439,'$ docker compose exec helper oixcloud-external-proxy-program --action status',19,'#61afef',600)
 +['{','  "nodeRefreshResult": "ok",','  "lastSuccessAt": "2026-12-23T09:40:00Z",','  "nodeCount": 12,','  "mappingCount": 12','}'].map((s,i)=>T(i>0&&i<5?103:74,501+i*38,s,18,i===2?'#e5c07b':'#98c379')).join('')+mark(57,464,650,256,3))

add('openclash','restore','恢复 OpenClash 插件备份','配置管理 → 上传文件类型 → 备份文件',[
 ['选择备份文件','仅恢复可信的完整或不含内核的备份'],
 ['核对归档','先另存路由器的当前配置'],
 ['上传并验证','恢复会替换设置，之后检查内核和运行状态']
],()=>ocUpload('备份文件','Backup-OpenClash.tar.gz'))

add('openclash','upload','从配置管理上传内核包','配置管理 → 上传文件类型 → [Meta] 内核文件',[
 ['选择内核文件','普通目录适用，先备份并停止服务'],
 ['核对压缩包','匹配 CPU 架构，不能把 .gz 改名为 .tar.gz'],
 ['上传并启动','检查日志与实际运行版本']
],()=>ocUpload('[Meta] 内核文件','example-core.tar.gz'))

add('openclash','agent','为普通订阅选择 User-Agent','配置订阅 → 编辑 → User-Agent',[
 ['确认配置','只编辑下载失败的订阅'],
 ['默认先用自动','先组合预设，再按顺序逐个尝试'],
 ['保存后更新','只在提供方要求时指定固定值']
],()=>ocSettings(2)
 +webField(119,389,850,'配置文件名','Example',1)
 +webField(119,501,850,'订阅地址','•••••••••••••••••••')
 +webField(119,613,539,'User-Agent','自动',2)+webButton(761,627,208,'保存',3))

add('openclash','devices','指定走代理的局域网设备','插件设置 → 黑白名单 → 局域网访问控制模式',[
 ['核对名单方向','白名单只代理列出的设备'],
 ['填写设备地址','使用当前局域网设备的实际地址'],
 ['应用后对照测试','分别检查名单内和名单外设备']
],()=>ocSettings(1)
 +T(114,389,'黑白名单',22,'#384b64',600)
 +webField(115,454,849,'局域网访问控制模式','白名单模式',1)
 +webField(115,564,849,'走代理的局域网设备 IP','192.0.2.15',2)
 +webButton(739,676,225,'保存并应用',3))

add('openclash','ports','检查常用端口限制','插件设置 → 流量控制',[
 ['先核对运行模式','此项目适用于 Redir-Host 相关模式'],
 ['查看保存值','维护分支的新配置默认关闭'],
 ['应用后复测','按协议和实际目标端口验证新连接']
],()=>ocSettings(1)
 +T(114,389,'流量控制',22,'#384b64',600)+mark(100,353,316,52,1)
 +webField(115,468,849,'仅允许常用端口流量','关闭',2)
 +T(115,590,'443 或 21-443，使用空格分隔',17,'#61748c')
 +webButton(739,676,225,'保存并应用',3))

add('account','loon','选择 Loon 的订阅方式','用户中心 → 订阅地址 → Loon',[
 ['选择 Loon','在目标设备的 App 内更新'],
 ['第一次选完整配置','包含节点、策略组、规则与所需 DNS'],
 ['仅用节点列表时','部分 Fusion 节点还需启用 DNS 插件']
],()=>appSubscription(2,'DNS 插件'))

add('account','stash','在 Clash / Stash 页签选择配置','用户中心 → 订阅地址 → Clash / Stash',[
 ['选 Clash / Stash','在 Stash 内下载并选中配置'],
 ['复制完整配置','保留原配置后再切换'],
 ['仅用节点列表时','按需启用 DNS 覆写，检查独立节点 DNS']
],()=>appSubscription(3,'DNS 覆写'))

add('account','quantumult','复制 Quantumult X 完整配置','用户中心 → 订阅地址 → Quantumult X',[
 ['选择 Quantumult X','先导出原配置，避免覆盖后无法恢复'],
 ['复制完整配置','在 App 内下载并核对后保存'],
 ['节点列表用途','仅供已有配置引用，不能补齐 DNS']
],()=>appSubscription(1))

add('account','recovery','向原账户邮箱发送重置链接','网站登录 → 忘记密码',[
 ['确认原账户','先检查邮箱和套餐，保留仍能使用的登录'],
 ['发送重置邮件','按提示完成验证，检查收件箱和垃圾邮件'],
 ['重置后再登录','30 分钟内使用邮件链接，再登录核对套餐']
],()=>R(30,130,1060,653,'#eef3fb',15)+T(560,182,'oixCloud',25,'#344b70',700,'middle')
 +R(243,232,634,409,'#fff',18,'#d9e2ef')+T(560,308,'找回密码',27,'#2b405e',650,'middle')
 +webField(307,386,506,'邮箱','reader@example.com',1)
 +webButton(307,525,506,'发送重置邮件',2)
 +T(849,704,'返回登录',18,'#3264b8',600,'end')+mark(678,672,185,48,3))

add('account','referrals','邀请好友并核对返佣期限','我的 → 推介计划',[
 ['先复制推广链接','请好友在同一浏览器打开并完成注册'],
 ['按需生成邀请码','邀请码只提供注册资格，不能代替推广链接'],
 ['查看邀请记录','返佣期限从注册日起计算两年']
],()=>website('推介计划')+panelCard(310,422)
 +webField(290,365,510,'推广链接','••••••••••••••••••••')+webButton(838,380,169,'复制',1)
 +T(290,502,'专属邀请码',19,'#304d72',600)+webButton(748,476,259,'生成邀请码',2)+L(290,562,1012,562)
 +T(290,612,'邀请记录',19,'#304d72',600)+T(686,612,'返佣有效至',18,'#304d72',600)
 +T(290,677,'r•••@example.com',18)+T(686,677,'2028-12-23',18)+mark(667,582,336,118,3))

add('account','surge-ios','在 iPhone 或 iPad 导入 Surge 配置','用户中心 → 订阅地址 → Surge',[
 ['选择 Surge','在移动设备的浏览器打开订阅页'],
 ['使用完整配置','先保留原配置，再导入或复制网址'],
 ['保留自己的规则','只用节点列表时，按需启用 DNS 模块']
],()=>appSubscription(4,'oix DNS 模块'))

add('oixflow','home','在首页显示网络和用量','主页 → 更多 → 首页布局',[
 ['关闭精简首页','显示概览卡片后，按需调整卡片顺序'],
 ['显示当前网络','回到主页核对网络，打开网络检测'],
 ['打开流量统计','点卡片查看各节点的本机用量']
],()=>ios('首页布局',{back:'主页'})
 +group(300,[{label:'精简首页',on:false,n:1}])
 +group(448,[{label:'当前网络',on:true,n:2},{label:'流量统计',on:true,n:3}],{title:'概览卡片'})
 +group(656,[{label:'查询出口 IP',on:false}]))

add('oixflow','controls','选择控制中心按钮','控制中心 → 添加控制 → oixFlow',[
 ['控制连接','需要时先在 App 完成 VPN 授权'],
 ['切换模式','打开使用全局，关闭回到规则'],
 ['直连模式','关闭后回到规则，不恢复之前的全局模式']
],()=>ios('oixFlow',{back:'',large:true})
 +['oixFlow 开关','切换模式','直连模式'].map((v,i)=>{
  const y=287+i*176
  return R(69,y,398,138,'#fff',26)+circ(130,y+68,36,'#e5efff')
   +T(130,y+78,['⏻','⇄','↗'][i],29,'#007aff',600,'middle')+T(189,y+75,v,20,'#233955',600,'start',242)+mark(76,y+7,382,124,i+1)
 }).join(''))

add('oixclash','openwrt-lan','设置主网设备的手动代理','服务 → oixClash → 高级接管',[
 ['展开高级接管','核对常用端口、QUIC 和大陆 IP 直连'],
 ['开启局域网代理','填写独立凭据，关闭并保存会清除凭据'],
 ['保存并验证','在主网使用路由器 IPv4 和端口 7890']
],()=>luciHeader()+luciCard(115,289,889,450)
 +T(153,348,'高级接管',22,'#334f75',650)+mark(144,317,267,46,1)
 +['屏蔽 QUIC','仅代理常用端口','大陆 IP 直连','局域网代理'].map((v,i)=>{
  const x=155+406*(i%2), y=388+58*Math.floor(i/2)
  return R(x,y,21,21,'#e8f1ff',4)+check(x+3,y+10)+T(x+34,y+17,v,18,'#334f75',550)
 }).join('')+mark(548,433,210,47,2)
 +webField(153,526,356,'代理用户名','example-user')+webField(560,526,363,'代理密码','••••••••')
 +webButton(696,633,227,'保存并应用',3))

add('start','tv-clients','把配置从手机传到 Apple TV','iPhone / iPad → Apple TV',[
 ['Surge tvOS 6','配置有变化时从手机重新部署'],
 ['Stash','同一 iCloud 账户，核对同步的配置名称'],
 ['Quantumult X','选择云端配置后，在电视核对策略与资源']
],()=>R(30,130,1060,653,'#eef3f9',14)
 +T(141,207,'iPhone / iPad',22,'#334f75',650)+T(789,207,'Apple TV',22,'#334f75',650)
 +['Surge iOS 6','Stash','Quantumult X'].map((app,i)=>{
  const y=244+i*169
  return R(78,y,966,136,'#fff',18,'#d6dfe6')+badge(112,y+68,i+1)
   +T(150,y+76,app,22,'#334f75',600)+R(345,y+37,319,62,'#eaf1ff',12)
   +T(505,y+75,['更多 → Surge tvOS','iCloud 同步','共享云端配置'][i],18,'#3264b8',600,'middle')
   +T(708,y+77,'→',26,'#8297bc',600,'middle')+T(760,y+76,['检查外部资源','选择配置','核对策略组'][i],18,'#334f75',600,'start',255)
 }).join(''))

// Short decision guides use the same numbered callouts as the client screens.
function guideRows(rows) {
 return R(30,130,1060,653,'#eef3f9',14)+rows.map(([from,action,result],i)=>{
  const y=179+i*198
  return R(76,y,968,158,'#fff',17,'#d6dfe6')+badge(115,y+79,i+1)
   +T(155,y+86,from,21,'#334f75',600,'start',235)
   +R(405,y+45,296,68,'#eaf1ff',12)+T(553,y+87,action,19,'#3264b8',600,'middle',274)
   +T(742,y+87,'→',26,'#8297bc',600,'middle')+T(786,y+86,result,19,'#334f75',600,'start',235)
 }).join('')
}

add('start','first','第一次使用，从注册到连接','网站 → 设备 → 客户端',[
 ['先确认设备','核对系统要求，再注册个人账户'],
 ['确认套餐','核对使用中的订单，团队成员无需另购'],
 ['验证新请求','重新访问目标网站，检查规则和出口']
],()=>guideRows([
 ['个人账户','注册并验证邮箱','登录用户中心'],
 ['套餐商店','选择套餐和周期','使用中'],
 ['安装客户端','登录或导入订阅','连接并验证']
]))

add('start','devices','按设备选择客户端','客户端教程 → 下载与系统要求',[
 ['苹果移动设备','使用 oixFlow 需准备自签材料'],
 ['桌面或安卓','请下载带有 oixCloud 账户入口的版本'],
 ['已有第三方 App','核对格式和可用线路，再导入完整网址']
],()=>guideRows([
 ['iPhone / iPad','oixFlow','自签安装'],
 ['桌面或安卓设备','FlClash for oixCloud','登录账户'],
 ['第三方 App','选择匹配的订阅格式','导入订阅']
]))

add('start','registration','注册时获取邮箱验证码','网站 → 注册',[
 ['核对邮箱','有指定邮箱的团队邀请时，使用受邀地址'],
 ['获取验证码','按提示完成人机验证，查看邮箱'],
 ['填写最新一封','8 位数字，10 分钟内有效，不要转发']
],()=>R(30,130,1060,653,'#eef3fb',15)+T(560,182,'oixCloud',25,'#344b70',700,'middle')
 +R(229,210,662,535,'#fff',18,'#d9e2ef')+T(560,272,'注册',26,'#2b405e',650,'middle')
 +webField(296,319,528,'邮箱','reader@example.com',1)
 +webField(296,413,322,'邮箱验证码','••••••••',3)+webButton(647,427,177,'获取验证码',2)
 +webField(296,507,528,'密码','••••••••••••')
 +R(296,598,19,19,'#fff',4,'#abbdd5')+T(329,613,'我已阅读并同意条款与隐私政策',16,'#445a77')
 +webButton(296,654,528,'注册'))

add('start','payment','充值、购买和激活分别看哪里？','交易 → 充值记录 / 套餐管理',[
 ['核对购买','先找对应套餐，已扣款时不要重复支付'],
 ['按需查充值','通过收银台付款时，再查充值记录'],
 ['看套餐状态','待激活时先核对当前正在使用的套餐']
],()=>guideRows([
 ['套餐管理','核对购买记录','确认套餐与周期'],
 ['使用收银台','查看充值记录','核对时间与金额'],
 ['套餐状态','使用中','连接客户端']
]))

add('start','migration','更换设备时保留原有设置','旧设备 → 新设备 → 已登录的客户端',[
 ['保留旧设备','把备份存到应用外，单独保管密码'],
 ['先验证新设备','核对套餐，打开需要代理的网站'],
 ['核对共用登录','共用同一次登录的设备会一起下线']
],()=>guideRows([
 ['旧设备','备份个人设置','确认文件可用'],
 ['新设备','安装并登录','验证实际连接'],
 ['登录记录','检查关联设备','撤销独立旧登录']
]))

add('start','verify','一条请求如何选到代理节点？','请求记录 → 规则 → 出口',[
 ['找新请求','按操作时间和目标域名定位记录'],
 ['看规则目标','规则选中视频组，再看组内选了谁'],
 ['确认出口','核对实际节点，同时确认页面加载成功']
],()=>R(30,130,1060,653,'#eef3f9',14)
 +R(97,179,926,551,'#fff',18,'#d6dfe6')+T(156,255,'09:41:00',20,'#607391',500)
 +T(156,318,'video.example.com',32,'#2b405e',650)+mark(143,273,361,61,1)
 +R(737,252,226,49,'#e2f6ee',24)+T(850,284,'请求成功',18,'#167050',600,'middle')
 +L(151,378,963,378)+T(156,435,'命中规则',18,'#65768e',600)
 +T(156,488,'DOMAIN-SUFFIX,example.com',22,'#334f75',550)
 +T(756,435,'策略组',18,'#65768e',600)+R(748,453,208,56,'#eaf1ff',12)+T(852,488,'视频',21,'#3264b8',600,'middle')+mark(748,453,208,56,2)
 +L(151,555,963,555)+T(156,643,'实际出口',19,'#65768e',600)+T(852,645,'节点 A',22,'#334f75',650,'middle')+mark(748,607,208,56,3))

add('start','android-tv','从手机向 Android TV 发送第三方链接','电视 → 配置 → 添加配置 → 从手机发送',[
 ['电视等待接收','手机与电视连接同一可信局域网'],
 ['手机扫码','只发送第三方链接，托管用户在电视登录'],
 ['在电视确认','检查来源，导入后选中新配置']
],()=>R(30,130,1060,653,'#f6eff2',16)
 +R(92,212,626,376,'#473c42',20)+R(103,223,604,354,'#fffbfc',12)
 +T(405,289,'从手机发送',24,'#493740',600,'middle')+badge(571,270,1)
 +R(328,325,154,154,'#f4e7eb',12)+T(405,414,'扫码示意',17,'#754651',550,'middle')
 +[0,1,2,3].map(i=>R(339+i%2*108,336+Math.floor(i/2)*108,24,24,'#8a5260',4)).join('')
 +T(405,538,'Android TV',17,'#756067',500,'middle')+R(340,588,130,12,'#473c42',4)
 +R(785,182,231,442,'#473c42',30)+R(793,190,215,426,'#fffbfc',23)
 +T(901,310,'第三方链接',18,'#493740',600,'middle')+R(813,335,174,52,'#fff',8,'#cdbac0')
 +T(900,368,'••••••••••',19,'#8a5260',500,'middle')+button(819,425,162,'发送',2)
 +R(92,639,924,99,'#fffbfc',16)+T(149,695,'电视端确认',21,'#493740',600)+button(620,666,325,'导入',3))

// Build the mobile legend from exactly the scene and coordinates used by the SVG.
export function illustrations(inEnglish, write = false) {
 english = inEnglish
 const result = new Map()
 for(const original of scenes){
 points = {}
 currentScene=original
 const key=`${original.client}-${original.id}`
 const localized=english?translations.scenes[key]:null
 if(english&&!localized)throw new Error(`Missing English scene: ${key}`)
 const sc=localized?{...original,title:localized[0],route:localized[1],notes:localized[2]}:original
 const phone=isPhoneScene(sc)
 const h=english?(phone?1120:1100):(phone?982:975)
 const brand=sc.id==='signing'?'oixFlow':sc.client==='shadowrocket'?'Shadowrocket':['oixflow','apple-tv'].includes(sc.client)?'oixFlow':['account','start'].includes(sc.client)?'oixCloud':sc.client==='openclash'?'OpenClash':sc.client==='metacubexd'?'MetaCubeXD':sc.client==='helper'?'oixCloud Helper':sc.client==='oixclash'?'oixClash':'FlClash for oixCloud'
 const gettingStarted=sc.client==='start' && ['first','devices','registration','payment','migration','verify','android-tv'].includes(sc.id)
 const diagram=gettingStarted || ['start-signing','start-ixp','start-limits','start-tv-clients','oixflow-controls'].includes(key)
 const description=diagram?(english?'Diagram with example values.':'关系示意图，使用示例数据'):english?(isMerlin(sc)?'English reference with bilingual labels for the Chinese-only plugin UI; fictional data, not a screenshot.':'English interface simulation based on maintained client labels; fictional data, not a screenshot. Layout varies by OS, platform and theme.'):'按维护版本的菜单与表单绘制，非客户端截图；中文界面与虚构数据；界面细节随系统、平台与主题变化'
 let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="${h}" viewBox="0 0 1120 ${h}" role="img" aria-labelledby="title desc"><title id="title">${E(brand+' · '+sc.title)}</title><desc id="desc">${E(description)}</desc><g font-family="-apple-system,BlinkMacSystemFont,'PingFang SC','Segoe UI',Arial,sans-serif">`
 const platform=sc.id==='android-tv'?'FlClash for oixCloud · Android TV'
  :gettingStarted?(english?'oixCloud · Getting started':'oixCloud · 快速开始')
  :sc.id.startsWith('macos-')?'FlClash for oixCloud · macOS':sc.id==='signing'?'oixFlow · iPhone / iPad':sc.client==='shadowrocket'?'Shadowrocket · iPhone / iPad':sc.client==='metacubexd'?'MetaCubeXD · OpenClash / oixClash':sc.client==='account'?(english?'oixCloud · Website':'oixCloud · 网站'):sc.client==='apple-tv'?'oixFlow · Apple TV':sc.client==='openclash'?'OpenClash · OpenWrt / LuCI':sc.client==='oixflow'?'oixFlow · iPhone / iPad':sc.client==='helper'?('oixCloud Helper · '+(sc.id.startsWith('linux')?'Linux / Docker':'macOS')):sc.client==='start'?(english?'oixCloud · Architecture & Concepts':'oixCloud · 架构与概念'):sc.client==='oixclash'?('oixClash · '+(isLuCI(sc)?'OpenWrt':english?'Merlin router':'Merlin 路由器')):'FlClash for oixCloud'+(isPhoneScene(sc)?' · Android':english?' · Desktop':' · 桌面端')
 s+=R(0,0,1120,h,'#f3f5f8',0)+T(34,38,platform,18,'#697386',600)+T(1085,38,english?(isMerlin(sc)?'English guide · Chinese-only plugin UI':'Illustration · Fictional data'):'操作示意 · 虚构数据',16,'#788392',500,'end')+T(34,87,sc.title,31,'#263245',700)
 drawingUI=true
 s+=sc.draw()
 if(sc.client==='account' && sc.id!=='recovery')s+='</g>'
 drawingUI=false
 result.set(key, { phone, route: sc.route, title: sc.title, notes: sc.notes.map(([title, body], i) => ({
   title, body, label: marker(i + 1), point: points[i + 1]
 })) })
 if(!write)continue
 if(phone){
  s+=T(552,175,english?'Where to go':'操作位置',17,'#748092',600)+lines(552,214,sc.route,21,'#233955',24)
  sc.notes.forEach(([title,body],i)=>{let y=336+i*(english?220:176);s+=badge(568,y,i+1)
   const titleLines=english?wrap(title,20):[title]
   s+=titleLines.map((v,j)=>T(598,y+7+j*31,v,english?23:24,'#273952',600)).join('')+lines(552,y+(english?Math.max(46,titleLines.length*31+15):46),body,20,'#64748b',24)
  })
 }else{
  sc.notes.forEach(([title,body],i)=>{let x=42+i*365
   const titleLines=english?wrap(title,15):[title]
   s+=badge(x+12,829,i+1)+titleLines.map((v,j)=>T(x+38,835+j*30,v,english?20:21,'#273952',600)).join('')+lines(x,english?850+titleLines.length*30:868,body,17,'#64748b',19)
  })
  s+=T(34,english?h-20:966,(english?'Where to go: ':'入口：')+sc.route,14,'#7c8797')
 }
 s+='</g></svg>\n'
 writeFileSync(path.join(out,`${sc.client}-${sc.id}-${english?'en':'zh'}.svg`),s)
}
 return result
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
 mkdirSync(out, { recursive: true })
 illustrations(process.argv.includes('--en'), true)
 console.log(`Rendered ${scenes.length} ${english?'English':'Chinese'} client illustrations`)
}
