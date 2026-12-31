# OpenClash 登录、导入与启动

[安装插件](/other/openclash)后打开「服务 → OpenClash」。使用普通订阅网址时，直接[导入订阅](#import-url)，跳过账户登录

## 登录 oixCloud {#_2-登录-oixcloud}

登录后，插件会尝试下载 `oixCloud.yaml`。下载和校验成功后，插件会切换到这份配置并启动或重启 OpenClash。路由器正在代理流量时，切换会短暂中断连接

1. 通过路由器的局域网地址打开 LuCI，进入「服务 → OpenClash → 插件设置 → oixCloud」
2. 用邮箱和密码登录，或选「使用 Google 登录」，允许弹窗并在其中选择已有 oixCloud 账户的邮箱。用个人令牌时选「Token 登录」，粘贴网站[新增时显示的完整 Access Token](/account/access-tokens#manual-token)
3. 保持 LuCI 页面打开，等配置下载并启动。在「运行状态」确认当前配置为 `oixCloud.yaml`。网站账户只有团队席位时，先[切换套餐](#team-plan)。若已登录但配置更新失败，先[按报错检查下载或校验步骤](/other/openclash-update#validation)

登录成功后路由器即可获取托管节点，不需要批准设备；首次登录时账户会收到新设备登录提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)。0.48.014 及更早的插件不区分设备，网站「已登录的客户端」里会和其他同样旧版的路由器合在一行，更新插件后重新登录即可单独列出

### 切换团队套餐 {#team-plan}

**管理员直接发放的团队 Token** 适用于支持团队令牌的集成版。在「插件设置 → oixCloud → Token 登录」粘贴完整令牌，登录后无需选择席位。「我的用量」「本月」是成员数据，团队剩余流量请看共享额度。没有对应支持时，先检查插件和专用内核版本，或向所有者索取 [Clash 团队订阅地址](/account/team-member#import) 走普通订阅流程。不能把 Token 填到订阅网址栏

**网站账户选择席位**仅适用于带团队入口的集成版。**切换会启用所选配置并重启 OpenClash，局域网连接可能中断**。打开「oixCloud → 连接套餐」，选[团队席位](/account/team-member#switch)或「个人套餐」，点「切换套餐」并确认。重启后核对当前套餐和运行配置。提示内核不支持时，先更新兼容内核

<figure class="guide-figure">
  <a href="/illustrations/openclash-team-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在 OpenClash 更换连接套餐">
    <img src="/illustrations/openclash-team-zh.svg?v=20261213-2" alt="在 OpenClash 更换连接套餐" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 选择配置并启动 {#_3-选择配置并启动}


<figure class="guide-figure">
  <a href="/illustrations/openclash-running-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="OpenClash · 确认正在运行专用配置">
    <img src="/illustrations/openclash-running-zh.svg?v=20261127-5" alt="OpenClash · 确认正在运行专用配置" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

1. 在「运行状态」的配置文件区域确认 `oixCloud.yaml` 已选中。升级前的旧版可能显示 `oixCloud - smart.yaml`
2. 如果当前不是它，选中并「切换」；等待由切换触发的重启完成，仍未运行时再打开启动开关
3. 查看运行日志，确认配置加载和内核启动成功，内核版本应包含 `oix`
4. 初次使用保留专用配置和「策略代理 / Rule」模式，再到控制面板选择可用节点或策略组

保留账户登录时，集成版本会优先选择专用内核，无需额外打开「Smart 内核」开关

### 用普通订阅网址导入 {#import-url}

1. 在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选中「Clash / Stash」，复制「完整配置」。它可以直接作为配置导入；「节点列表」需要已有配置引用
2. 在 OpenClash「配置订阅」添加一项，填写「配置文件名」和「订阅地址」，保存后更新该项
3. 到「运行状态」选中刚下载的配置并切换。要使用套餐内的 CIA、IXP、Fusion 或 GIA，请使用上面的账户登录方式。[普通订阅能看到哪些节点](/account/node-filters#missing-nodes)

### 普通订阅更新失败时检查 User-Agent {#user-agent}

在「配置订阅」编辑该项。提供「自动」的版本会先组合预设 User-Agent，再按顺序逐个尝试。提供方明确要求某个客户端标识时才选固定预设或自定义值，保存并单独更新这一项。检查下载结果、配置文件名和节点数。仍失败时核对网址、格式和有效期，再恢复原设置

<figure class="guide-figure">
  <a href="/illustrations/openclash-agent-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="检查订阅下载使用的 User-Agent">
    <img src="/illustrations/openclash-agent-zh.svg?v=20261223-3" alt="检查订阅下载使用的 User-Agent" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 常用端口代理范围 {#common-ports}

在「插件设置 → 流量控制」查看「仅允许常用端口流量」。维护分支的新配置默认关闭，升级后以保存值为准。这个选项在 Redir-Host 及其 TUN、混合模式下显示。选「默认常用端口」或填写端口后，受该过滤控制的流量只有目标端口在列表中才会进入代理处理

<figure class="guide-figure">
  <a href="/illustrations/openclash-ports-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="查看当前保存的常用端口设置">
    <img src="/illustrations/openclash-ports-zh.svg?v=20261223-3" alt="查看当前保存的常用端口设置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

游戏、语音或自建服务异常时，先查实际协议和目标端口，再核对 UDP 转发、运行模式和[设备访问控制](/other/openclash-network#devices)。不能把一个模式下的端口列表套用到所有 UDP 流量。调整后保存应用，用新连接核对。端口过滤不能识别所有 BT／P2P 流量，仍需遵守[使用规则](/account/fair-use)

## 用局域网设备验证 {#_4-用局域网设备验证}

1. 确认测试设备的网关、DNS 和 OpenClash 访问控制符合当前路由器或旁路由方案
2. 分别访问直连站点和需要代理的站点
3. 在控制面板的连接记录中核对目标、命中规则和出口

只有账户卡片、正常延迟或「运行中」状态，不能证明测试设备的流量已经接管。浏览器安全 DNS、其他 DNS 插件、IPv6 和旁路由网关都可能影响路径

[下一步：更新配置与筛选节点](/other/openclash-update)
