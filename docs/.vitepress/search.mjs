import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const docs = fileURLToPath(new URL('../', import.meta.url))
const headingPattern = /<h([1-6])\b[^>]*>[\s\S]*?<\/h\1>/g
export const plain = html => html.replace(/<[^>]*>/g, ' ').replace(/\u200b/g, '').trim()
export const clean = html => html.replace(/<p class="table-hint">[\s\S]*?<\/p>/g, '').replace(/<figcaption>[\s\S]*?<\/figcaption>/g, '')

export function sections(html) {
  const headings = [...html.matchAll(headingPattern)]
  return headings.map((m, i) => ({
    level: m[1], heading: m[0],
    content: html.slice(m.index + m[0].length, headings[i + 1]?.index ?? html.length)
  }))
}

function searchableText(section, md, includeContent = false) {
  const labels = [...section.content.matchAll(/<img\b[^>]*src="(\/illustrations\/[a-z0-9-]+\.svg)(?:\?[^" ]*)?"/g)]
    .flatMap(m => [...readFileSync(path.join(docs, 'public', m[1].slice(1)), 'utf8').matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(t => t[1]))
  return md.utils.unescapeAll(plain(section.heading + (includeContent ? ' ' + section.content : '')) + ' ' + labels.join(' '))
}

// Client named in the page title, for a path without the locale prefix
export function clientName(relative) {
  return relative.startsWith('flclash/') ? 'FlClash for oixCloud'
    : relative.startsWith('oixflow/') ? 'oixFlow'
    : relative.startsWith('other/helper-') || relative === 'other/surge.md' ? 'oixCloud Helper' : ''
}

// Common questions belong to the page introduction in both language indexes.
// Keep the visible titles and the exported support guide free of search terms.
const questions = {
  'start/quick-start.md': '第一次使用 新手入门 getting started first connection',
  'start/choose-client.md': '怎么下载 下载客户端 苹果手机 苹果手机怎么下载 电脑怎么用 which client download client',
  'start/change-device.md': '换手机 换电脑 新手机 new phone change device',
  'account/register.md': '怎么注册 收不到验证码 how to sign up verification code not received',
  'account/team-member.md': '加入团队 团队订阅 team subscription join team',
  'account/node-filters.md': '节点筛选 节点过滤 Node Filter 能预览 保存失败',
  'account/payment-status.md': '付了钱没到账 充值后没有节点 payment missing',
  'account/plans.md': '怎么买套餐 买哪个套餐 buy a plan',
  'account/renewal.md': '取消自动续费 停止自动续费 cancel auto renewal',
  'account/refund.md': '怎么退款 how to refund',
  'account/subscriptions.md': '订阅链接在哪里 订阅地址在哪 subscription link',
  'flclash/connect.md': '安卓手机安装 安卓手机怎么下载 安卓下载 Windows 安装包下载 android install',
  'flclash/android-tv.md': '安卓电视 Android TV send from phone',
  'other/shadowrocket.md': '小火箭 小火箭订阅',
  'flclash/proxies.md': '怎么换节点 换节点 switch nodes',
  'help/troubleshooting.md': '登录不上 连不上 网速慢 已连接打不开网页 cannot connect slow speed no nodes'
}

const destinations = {
  'account/coupons.md#promo-price': '续费比新购贵 更换折扣码',
  'account/renewal.md#renewal-estimate': '加购套餐 流量合并 加购会覆盖吗',
  'start/change-device.md#old-device': '旧设备还能连接 old device still connects',
  'flclash/capture.md#offline-after-exit': '退出后无法上网 卸载后没网',
  'flclash/diagnostics.md#voice': '语音卡顿',
  'account/top-up.md#scan-error': '扫码失败 扫码支付不了 支付宝 微信扫码报错 QR code payment failed',
  'account/node-filters.md#missing-nodes': '节点不全 missingfusionnodes Edge 节点不见了',
  'flclash/macos.md#missing-key': '恢复本地配置 密钥丢失 加密密钥无效 recover local configuration lost key',
  'flclash/diagnostics.md#dns-checks': 'DNS resolution failed DNS 故障 DNS 解析失败 oix DNS timeout',
  'oixflow/connect.md#self-sign': 'ios ipados iphone ipad vpn install download 安装 下载 苹果手机安装 手机下载',
  'other/oixclash-bypass.md#mainland': '绕过国内 IP 绕过大陆 IP 全局模式仍直连 国内网站不走代理',
  'other/shadowrocket.md#import': '小火箭 导入 订阅 import',
  'account/register.md#email-code': 'emailcodefailure',
  'help/troubleshooting.md#显示已连接-但网页打不开': 'connectedoffline',
  'help/troubleshooting.md#无法登录-或节点列表为空': 'signinfailure'
}
// Search-only content: pair translations by heading order, preserving local URLs/titles.
export function renderSearch(src, env, md) {
  const html = clean(md.render(src, env))
  if (env.frontmatter?.search === false) return ''
  const relative = env.relativePath.replace(/^en\//, '')
  const pairedPath = env.relativePath.startsWith('en/') ? relative : 'en/' + relative
  const pairedEnv = { ...env, path: path.join(docs, pairedPath), relativePath: pairedPath }
  const paired = clean(md.render(readFileSync(pairedEnv.path, 'utf8'), pairedEnv))
  const own = sections(html), other = pairedEnv.frontmatter?.search === false ? [] : sections(paired)
  if (other.length && (own.length !== other.length || own.some((s, i) => s.level !== other[i].level))) {
    throw new Error(`Paired search headings differ: ${env.relativePath}`)
  }
  const client = clientName(relative)
  return own.map((section, i) => {
    let heading = section.heading
    if (section.level === '1' && client && !plain(heading).toLowerCase().includes(client.toLowerCase())) {
      heading = heading.replace(/(<h1\b[^>]*>)/, '$1' + client + ' · ')
    }
    const prompts = section.level === '1' ? questions[relative] ?? '' : ''
    const zh = env.relativePath.startsWith('en/') ? other[i] : section
    const target = relative + '#' + zh?.heading.match(/id="([^"]+)"/)?.[1]
    const terms = (destinations[target] ?? '') + ' ' + prompts + ' ' + searchableText(section, md) + ' ' + (other[i] ? searchableText(other[i], md, true) : '')
    return heading + section.content + '<p>' + md.utils.escapeHtml(terms) + '</p>'
  }).join('\n')
}

// Self-contained: VitePress serializes this same function into the browser config.
export function tokenizeSearch(text, field) {
  // Expand only standalone questions. A query like "Tailscale 连不上" keeps
  // both of its terms, while an unqualified symptom goes to the general guide.
  if (!field) {
    const queries = {
      '怎么下载': '下载客户端',
      'how to sign up': '怎么注册',
      '怎么退款': 'how to refund',
      '安卓安装': '安卓手机安装',
      '安卓手机': '安卓手机安装',
      'android phone': '安卓手机安装',
      'android install': '安卓手机安装',
      'download client': '下载客户端',
      'verification code not received': '注册验证码',
      'subscription link': '订阅链接在哪里',
      'preview client': '预览客户端',
      'reset connection credentials': '重置账户连接凭据 泄露',
      'plan renewal price': 'plan renewal price 续费队列',
      'no edge nodes': 'Edge 节点不见了',
      'usage trend': 'view usage trend',
      '查看流量趋势': 'view usage trend',
      '流量合并': '加购套餐 流量合并',
      '合并流量': '加购套餐 流量合并',
      'cannot connect': '连接与速度排查 troubleshooting',
      '无法连接': '连接与速度排查 troubleshooting',
      'new phone': '换手机',
      '注册': '怎么注册',
      '收不到验证码': '注册验证码',
      '已连接打不开网页': '已连接但网页打不开',
      '连不上': '连接与速度排查 troubleshooting',
      'no nodes': '节点列表为空',
      '找不到 fusion 节点': 'missingfusionnodes',
      '找不到fusion节点': 'missingfusionnodes',
      'missing fusion nodes': 'missingfusionnodes',
      'first connection': '新手入门',
      'change device': '换手机',
      'switch nodes': '怎么换节点'
    }
    const key = text.normalize('NFKC').trim().toLowerCase()
      .replace(/\?+$/, '').replace(/^(?:请问[，, ]*|如何解决|how do i )/, '').replace(/怎么办$/, '').trim()
    // Only route complete symptoms. Keep qualifiers such as Tailscale, team or Google.
    const symptom = key.replace(/^(?:iphone|ipad|ios|android|安卓|windows|macos|linux)\s*/, '').replace(/^(?:fl[ -]?clash(?: for oixcloud)?|oix[ -]?flow|openclash|oixclash|vpn)\s*/i, '')
    if (/^(?:(?:注册|邮箱|邮件|手机|email|verification)\s*)*(?:收不到|没(?:有)?收到|无法收到)(?:注册|邮箱|邮件)?验证码$|^(?:(?:email|verification) )*code (?:not received|missing)$/.test(symptom)) text = 'emailcodefailure'
    else if (/^(?:登录失败|无法登录|登不上|登录不上|(?:login|sign[ -]?in) failed|can(?:not|'t) (?:log|sign) in)$/.test(symptom)) text = 'signinfailure'
    else if (/^(?:已?连接(?:成功)?(?:了)?(?:但|却)?(?:没网|没有网络|无法上网|打不开网页|网页打不开)|connected (?:but )?(?:no internet|offline|cannot browse))$/.test(symptom)) text = 'connectedoffline'
    else if (/^(?:连不上|连接失败|无法连接|连接超时|不能连接|cannot connect|can't connect|connection (?:failed|timeout|timed out))$/.test(symptom)) text = queries['无法连接']
    else if (/^(?:(?:how to )?(?:install|download) (?:on )?)?(?:iphone|ipad|ios|ipados)(?: *(?:vpn|安装|下载|install|download))?$/.test(key)) text = key.replace(/^(?:how to )?/, '').replace(' on ', ' ')
    else if (/^(?:套餐\s*)?自动续费$/.test(key)) text = '套餐 自动续费 automatic renewal'
    else if (Object.hasOwn(queries, key)) text = queries[key]
    else text = key.replace(/(?:如何|怎么(?:样|办)?|怎样|在哪(?:里)?|\bhow (?:do i|to)\b)/g, ' ').trim() || key
  }
  const normalized = text.normalize('NFKC').toLowerCase()
    .replace(/\bauth[\s_-]*key\b/g, 'auth key')
    .replace(/\baccess[\s_-]*token\b/g, 'access token')
    .replace(/\bhttp[\s/_-]*3\b/g, 'http3')
    .replace(/\bicloud[\s_-]*sync\b/g, 'icloud sync')
    .replace(/\bfake[\s_-]*ip\b/g, 'fake ip')
    .replace(/\bdomain[\s_-]*suffix\b/g, 'domain suffix')
    .replace(/\bnode[\s_-]*filters?\b/g, 'node filter')
    .replace(/\baccess[\s_-]*control\b/g, 'access control')
    .replace(/\bweb[\s_-]*dav\b/g, 'webdav')
    .replace(/\bfl[\s_-]*clash\b/g, 'flclash')
    .replace(/\boix[\s_-]*cloud\b/g, 'oixcloud')
    .replace(/\boix[\s_-]*flow\b/g, 'oixflow')
    .replace(/\boix[\s_-]*clash\b/g, 'oixclash')
    .replace(/安卓/g, ' android ')
    .replace(/小火箭/g, ' shadowrocket ')
    .replace(/账号|帐号|帐户/g, '账户')
  const aliases = [
    [/已登录的客户端|signed[ -]in clients\b/g, 'signedinclients'],
    [/节点筛选|节点过滤|node[\s_-]*filters?\b/g, 'nodefilter'],
    [/代理链|链式代理|proxy[\s_-]*chains?\b/g, 'proxychain'],
    [/自动优选|best[\s_-]*available\b/g, 'bestavailable'],
    [/网络自检|network[\s_-]*self[\s_-]*check\b/g, 'networkselfcheck'],
    [/系统代理|system[\s_-]*proxy\b/g, 'systemproxy'],
    [/应用访问控制|(?:app[\s_-]*)?access[\s_-]*control\b/g, 'appaccesscontrol'],
    [/局域网控制|local[\s_-]*controller\b/g, 'localcontroller'],
    [/严格\s*dns|strict[\s_-]*dns\b/g, 'strictdns'],
    [/dns\s*泄漏|dns[\s_-]*leaks?\b/g, 'dnsleak'],
    [/模块排序|模块顺序|生效顺序|module[\s_-]*order\b/g, 'moduleorder'],
    [/可莉(?:插件)?中心|kelee[\s_-]*module[\s_-]*hub\b/g, 'keleemodulehub'],
    [/恢复默认|restor(?:e|ing)[\s_-]*defaults?\b/g, 'restoredefault'],
    [/备份|back[\s_-]*ups?\b/g, 'backup'],
    [/自动化|automation\b/g, 'automation'],
    [/新设备登录|\bnew device signed in\b/g, 'newdevicesignin'],
    [/密码|passwords?\b/g, 'password'],
    [/共享流量|shared[\s_-]+(?:data|traffic)\b/g, 'sharedtraffic traffic'],
    [/流量|traffic\b/g, 'traffic'],
    [/订阅|subscriptions?\b/g, 'subscription'],
    [/账户|accounts?\b/g, 'account'],
    [/虚拟网卡|\btun\b/g, 'tun'],
    [/季付|季度|quarterly\b/g, 'quarterly'],
    [/升级|upgrades?\b/g, 'upgrade'],
    [/故障排查|排障|troubleshooting\b/g, 'troubleshooting'],
    [/专用\s*ip|专属\s*ip|独享\s*ip|dedicated[\s_-]*ip\b/g, 'dedicatedip'],
    [/多跳中继|多级路径|多跳路径|multi[\s_-]*hop\b/g, 'multihop'],
    [/流媒体|streaming\b/g, 'streaming'],
    [/支持请求|support[\s_-]*requests?\b|服务单|工单|\btickets?\b/g, 'supportticket'],
    [/策略组|policy[\s_-]*groups?\b/g, 'policygroup'],
    [/仅固定端口|\bfixed[\s_-]+only\b/g, 'fixedonly'],
    [/自动测速|url[\s_-]*test\b/g, 'urltest'],
    [/home[\s_-]*isp|家宽|家庭宽带|residential[\s_-]*broadband\b/g, 'homeisp']
  ]
  let input = normalized
  for (const [pattern, term] of aliases) input = input.replace(pattern, ' ' + term + ' ')

  const terms = []
  for (const m of input.matchAll(/[\u3400-\u9fff]+|[a-z0-9]+/g)) {
    const word = m[0]
    if (/^[\u3400-\u9fff]/.test(word)) {
      for (let i = 0; i < word.length; i++) {
        if (word.length === 1) terms.push(word)
        if (i + 1 < word.length) terms.push(word.slice(i, i + 2))
      }
    } else terms.push(word)
  }
  return [...new Set(terms)]
}
