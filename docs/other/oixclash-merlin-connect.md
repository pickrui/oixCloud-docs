# oixClash 梅林登录、启动与节点筛选

完成[选包和离线安装](/other/oixclash-merlin)后，从软件中心打开 oixClash。启用前先停用其他透明代理插件

## 登录 oixCloud {#_3-登录-oixcloud}

<span id="_3-sign-in-to-oixcloud"></span>

在「配置来源」登录，或跳过账号登录，直接[导入独立订阅](#subscription)

<figure class="guide-figure">
  <a href="/illustrations/oixclash-login-zh.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="oixClash · 登录账号">
    <img src="/illustrations/oixclash-login-zh.svg?v=20261214-51" alt="oixClash · 登录账号" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

用网站账户加入的成员请先「仅登录」，[选好团队套餐](#team-plan)再启用

新版输入邮箱和密码或登录令牌，点「登录并启用」。只想登录就取消勾选「登录后自动启用」，点「仅登录」。可选方式如下：

- **登录令牌**：粘贴团队 Token，或网站[新增 Access Token](/account/access-tokens#manual-token)时显示的完整令牌
- **邮箱和密码**：填 oixCloud 的邮箱和密码，密码只用于本次登录
- **Google 登录**：通过路由器的局域网地址或 `router.asus.com` 打开插件页面，点「Google 登录」，允许弹窗，选择与已有 oixCloud 账号相同的邮箱。保持原页面打开，等它显示账号信息

登录后显示账号、套餐、到期时间与流量。登录成功后即可获取托管节点，不需要批准设备；首次登录时账户会收到新设备登录提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)

### 切换团队套餐 {#team-plan}

**[团队 Token](/account/team-member#sign-in)**：填入「登录令牌」，登录后核对节点再启用。无需切换套餐，以下切换步骤仅适用于网站账户

**切换[团队席位](/account/team-member#switch)会重新加载节点，局域网连接可能中断**。请先记下当前节点

在「配置来源 → 连接套餐」选团队席位或「个人」，点「切换」

<figure class="guide-figure">
  <a href="/illustrations/oixclash-team-zh.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="在梅林切换连接套餐">
    <img src="/illustrations/oixclash-team-zh.svg?v=20261214-51" alt="在梅林切换连接套餐" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

核对所选套餐和节点。若之前选了「仅登录」，先启用代理，再点「测试连接」

### 导入独立订阅（无需登录） {#subscription}

从 v0.0.51 起可选。**切换来源会中断代理**，先确认能重新登录，再关闭服务并退出账号。插件和内核都要支持导入；提示内核不支持时，先[更新内核](/other/oixclash-merlin-update#update-merlin)

1. 在「软件中心 → oixClash → 配置来源」打开「独立订阅 → 导入订阅或托管配置」
2. 填写便于识别的名称，输入公网 HTTPS 订阅地址或选择本地文件，二选一。只使用可信来源，不要把订阅地址写进名称
3. 点「导入订阅」。**导入不会自动启用**，在列表中点「使用」，确认「当前使用」后再开启服务，测试局域网连接

<figure class="guide-figure">
  <a href="/illustrations/oixclash-subscription-zh.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="梅林：在配置来源导入独立订阅">
    <img src="/illustrations/oixclash-subscription-zh.svg?v=20261214-51" alt="梅林：在配置来源导入独立订阅" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

- **导入失败**：最多 8 份，每份不超过 1 MiB。使用自包含的 Clash / Mihomo YAML 或兼容的节点链接列表（可用 Base64 编码）。不加载第三方 DNS、脚本或外部提供器；节点、策略组或规则不兼容时，请提供方导出精简配置
- **更新**：远程订阅默认每日更新，仅运行中的当前来源会自动刷新。失败时保留上次保存的配置，也可点「更新订阅」。本地文件需重新导入
- **切回账号**：先停用服务，点「切回 oixCloud」再登录。独立订阅不使用账号套餐、节点筛选或账号规则同步，设置备份不包含订阅地址和节点凭据

v0.0.52 起，配套内核支持[筛选和合并订阅](/other/oixclash-subscriptions#merge)、[本机优先规则](/other/oixclash-subscriptions#local-rules)和[远程规则集](/other/oixclash-subscriptions#remote-rules)。远程规则集需单独绑定，不会自动加载第三方 YAML 引用的提供器

## 开启代理 {#_4-开启代理}

<span id="_4-turn-on-the-proxy"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixclash-running-zh.svg?v=20261214" target="_blank" rel="noopener" aria-label="oixClash · 运行与内存优化">
    <img src="/illustrations/oixclash-running-zh.svg?v=20261214" alt="oixClash · 运行与内存优化" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 如果还未启用，在「运行」打开开关。新版会立即使用已保存的设置，旧版还需点「保存并应用」
2. 等日志显示「启动成功」。首次运行会下载 GeoIP 等数据，需要一些时间
3. 「运行状态」显示运行中和内核版本后，继续[验证局域网连接](#_5-用局域网设备验证)；进程启动不等于目标网站可用

默认情况下，oixClash 按设备策略接管主局域网设备的 DNS，以及符合端口设置的 TCP。0.0.14 起「高级设置 → 仅代理常用端口」默认开启，只接管网页、邮件等常用目标端口，其他真实地址端口通常直连，Fake-IP 仍由内核还原；已有的关闭设置会保留

需要代理游戏、语音等非常用端口时，先按需求关闭「仅代理常用端口」并保存；TUN 会自动开启 UDP，标准模式下需要 UDP 时还须开启「UDP 转发」，检查运行状态为「UDP 已接管」「已限制」还是「未接管」，再验证实际连接。未开启 UDP 转发时，建议保持「屏蔽 QUIC」，支持回退的应用会尝试 TCP

常用端口过滤不能识别全部 BT／P2P，使用常用端口的下载仍可能进入代理。设备直连名单、DNS 接管与 QUIC 屏蔽各自生效，不能只按 UDP 开关判断是否接管；屏蔽 QUIC 不影响局域网、VPN 等私有网段

手动填写路由器代理端口时，先了解[梅林局域网认证对 SOCKS5 UDP 的影响](/other/oixclash-lan#merlin)

### 小内存设备 {#low-memory}

新版在「高级设置 · 代理、DNS 与规则」调整内存和网络选项，在「诊断、备份与更新」查看维护功能

oixClash 0.0.3 起提供「内存优化」。首次安装时，检测到总内存不足 384MB 会自动开启；升级时保留已有选择，也可在「高级设置 → 内存优化」手动调整

1. 勾选「内存优化」并点「保存并应用」。应用期间会先停止代理再检查配置，局域网暂时直连；若配置检查失败，先查看恢复结果（当前版本会尝试恢复旧设置与运行状态，不能假定新设置已应用）
2. 启动后检查该选项下方的提示：「内核在 JFFS 上运行」表示内核文件已移到闪存；若提示「JFFS 空间不足，内核仍解压到内存」，先释放不需要的插件占用，再保存并验证
3. 点「自检」，检查 JFFS 剩余空间和可用内存，再按下一节验证局域网连接

| 调整 | 需要了解 |
| --- | --- |
| 空间允许时，内核和控制面板存放在 JFFS | 减少内存文件占用，但需要更多闪存空间；代理进程本身仍使用内存 |
| 使用精简 GeoIP 库 | 仅覆盖 CN 等少数地区，使用其他地区 `GEOIP` 自定义规则时需留意匹配结果 |
| 设置内核软内存目标 | 接近目标时提前回收，CPU 开销会升高，实际用量仍可能超过目标；不能保证所有配置都能在 256MB 机型运行 |

关闭内存优化后，已放到 JFFS 的内核仍继续使用；更新插件时也可能保留原有存放方式

## 用局域网设备验证 {#_5-用局域网设备验证}

<span id="_5-verify-with-a-lan-device"></span>

先在「设备管理 → 展开设备列表」确认测试设备已勾选「使用代理」，如有改动点「保存并应用」

1. 让设备使用路由器下发的网关和 DNS。若需排除浏览器安全 DNS 的影响，先记下原设置，再临时关闭
2. 分别访问直连站点和需要代理的站点
3. 点「切换节点」（旧版为「打开控制面板」），在连接记录中核对目标、命中规则和出口
4. 若临时关闭了安全 DNS，恢复原设置后重新测试

要让某台设备直连，在「设备管理 → 展开设备列表」取消该设备的「使用代理」，点「保存并应用」

若只想让国内网站直连，保留设备的「使用代理」，在「高级设置」检查[大陆 IP 直连](/other/oixclash-bypass#mainland)

路由器自身不经过代理。默认标准模式只接管主网 IPv4；要加入访客网或代理 IPv6，请使用 [TUN](/other/oixclash-network#tun)。[阻止 IPv6 绕过](/other/oixclash-network#ipv6-bypass)是限制 IPv6，不是代理 IPv6。浏览器问题另见 [WebRTC 防泄漏](/other/oixclash-network#webrtc)。网站的 [IPv4 Only](/account/unlock#ipv4-only) 只控制远程节点出口

## 节点、筛选与更新 {#_6-节点、筛选与更新}

<span id="_6-nodes-filters-and-updates"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixclash-filter-zh.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="oixClash 账号旁的「节点筛选」和页面底部的「更新节点」">
    <img src="/illustrations/oixclash-filter-zh.svg?v=20261214-51" alt="oixClash 账号旁的「节点筛选」和页面底部的「更新节点」" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

- [网络工具](/other/oixclash#tools)：点「主策略」旁的「网络工具」，可以测速、[检测流媒体](/other/oixclash#streaming)和[查看实时连接](/other/oixclash#connections)
- 切换节点：点「切换节点」（旧版为「打开控制面板」），在策略组中选择节点；选择会在重启后保留
- **节点筛选**：团队线路由[所有者分配](/account/team#manage)。使用自己的套餐时，点账号旁的「节点筛选」，在网站预览并保存。回到插件点「更新节点」，再到控制面板查看。插件运行时也会每天更新，未运行时会在下次开启时获取
- 账号旁的「刷新」只更新套餐、流量等账号信息。筛选随这台路由器所用的订阅地址生效，见[订阅与筛选](/account/subscriptions)

[查看梅林插件和内核更新步骤](/other/oixclash-merlin-update#updates)

## 连接后的设置

<span id="after-the-first-connection"></span>

- [设置路由器 DNS、接管方式或节点](/other/oixclash-network)
- [编辑账号自定义规则](/other/oixclash-rules)
