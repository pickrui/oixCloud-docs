# oixClash 梅林安装与配置 {#merlin}

启用前先关闭其他透明代理插件。使用 LuCI 请看 [OpenWrt 版](/other/oixclash-openwrt)

适用于带 KoolCenter 软件中心的梅林改版或官改固件。路由器须使用路由模式，不能是 AP 或中继模式。到[软件中心](https://oixcloud.com/client#router)或[最新正式版](https://github.com/pickrui/oixclash-merlin/releases/latest)优先下载 **`oixclash_merlin.tar.gz`**，不用选 CPU，直接按[第 2 步](#_2-离线安装)上传。找不到通用包、软件中心较旧或空间不够时，按下面的平台选包

## 1. 选择安装包

<span id="_1-choose-the-package"></span>

在路由器管理页进入「软件中心」，确认识别的平台后，点击下表中的安装包直接下载，无需打开 GitHub：

<div class="oixclash-downloads">

| 平台 | 安装包 | 常见机型 |
| --- | --- | --- |
| HND 32 位（armv7） | [下载](https://dl.dler.io/oixclash_hnd_armv7.tar.gz) | RT-AX58U、TUF-AX5400 |
| HND 64 位（arm64） | [下载](https://dl.dler.io/oixclash_hnd_arm64.tar.gz) | RT-AX86U、RT-AX88U、GT-AX6000、GT-AX11000 |
| mtk | [下载](https://dl.dler.io/oixclash_mtk.tar.gz) | TUF-AX4200Q、TX-AX6000、RT-AX57 Go 等 |
| qca | [下载](https://dl.dler.io/oixclash_qca.tar.gz) | RT-AX89X |
| ipq32 | [下载](https://dl.dler.io/oixclash_ipq32.tar.gz) | ZenWiFi BD4 |
| ipq64 | [下载](https://dl.dler.io/oixclash_ipq64.tar.gz) | 型号代码 TUF_6500 |

</div>

下载地址会跟随最新正式版本更新，也可下载 [SHA256 校验文件](https://dl.dler.io/oixclash-SHA256SUMS) 核对文件完整性；直链不可用时，使用 [最新 GitHub 发行页](https://github.com/pickrui/oixclash-merlin/releases/latest) 中相同平台的文件

插件内更新会自动选择架构，旧版用户也可直接点「检查更新」。只有 HND 分包需要核对位数。在路由器 SSH 中运行 `uname -m`，显示 `armv7l` 或 `armv8l` 选 32 位，显示 `aarch64` 选 64 位。两种分架构包都已包含内核。旧的 `oixclash_hnd.tar.gz` 链接仍可用，路由器需要联网才能用它取得对应的分架构包

在线更新优先使用轻量包，复用兼容内核；缺少内核或不兼容时会改用完整包。使用轻量包后，请在[内核更新](#update-merlin)里核对内核是否满足[新版功能要求](/other/oixclash#updates)

若提示空间不足，旧版本和设置会保留，释放日志提示的空间后再重试。512MB 及以上内存的机型可按默认设置运行；256MB 等小内存机型可使用 0.0.3 起提供的[内存优化](#low-memory)。普通模式下，内核解压到内存的文件、代理进程、GeoIP 数据和控制面板都会占用内存，具体用量随构建和架构变化

## 2. 离线安装

<span id="_2-install-offline"></span>

1. 打开「软件中心 → 离线安装」，选择下载的安装包上传
2. 不要修改文件名；浏览器重复下载时加上的「(1)」要删掉，否则软件中心会拒绝安装
3. 看到安装完成后返回软件中心，打开 oixClash

平台不符时软件中心会直接提示并停止安装，换成对应平台的安装包即可

## 3. 登录 oixCloud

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

**[团队 Token](/account/team#token)**：填入「登录令牌」，登录后核对节点再启用。无需切换套餐，以下切换步骤仅适用于网站账户

**切换[团队席位](/account/team#switch)会重新加载节点，局域网连接可能中断**。请先记下当前节点

在「配置来源 → 连接套餐」选团队席位或「个人」，点「切换」

<figure class="guide-figure">
  <a href="/illustrations/oixclash-team-zh.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="在梅林切换连接套餐">
    <img src="/illustrations/oixclash-team-zh.svg?v=20261214-51" alt="在梅林切换连接套餐" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

核对所选套餐和节点。若之前选了「仅登录」，先启用代理，再点「测试连接」

### 导入独立订阅（无需登录） {#subscription}

从 v0.0.51 起可选。**切换来源会中断代理**，先确认能重新登录，再关闭服务并退出账号。插件和内核都要支持导入；提示内核不支持时，先[更新内核](#update-merlin)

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

## 4. 开启代理

<span id="_4-turn-on-the-proxy"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixclash-running-zh.svg?v=20261214" target="_blank" rel="noopener" aria-label="oixClash · 运行与内存优化">
    <img src="/illustrations/oixclash-running-zh.svg?v=20261214" alt="oixClash · 运行与内存优化" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 如果还未启用，在「运行」打开开关。新版会立即使用已保存的设置，旧版还需点「保存并应用」
2. 等日志显示「启动成功」。首次运行会下载 GeoIP 等数据，需要一些时间
3. 「运行状态」显示运行中和内核版本后，继续按第 5 节验证局域网连接；进程启动不等于目标网站可用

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

## 5. 用局域网设备验证

<span id="_5-verify-with-a-lan-device"></span>

先在「设备管理 → 展开设备列表」确认测试设备已勾选「使用代理」，如有改动点「保存并应用」

1. 让设备使用路由器下发的网关和 DNS。若需排除浏览器安全 DNS 的影响，先记下原设置，再临时关闭
2. 分别访问直连站点和需要代理的站点
3. 点「切换节点」（旧版为「打开控制面板」），在连接记录中核对目标、命中规则和出口
4. 若临时关闭了安全 DNS，恢复原设置后重新测试

要让某台设备直连，在「设备管理 → 展开设备列表」取消该设备的「使用代理」，点「保存并应用」

若只想让国内网站直连，保留设备的「使用代理」，在「高级设置」检查[大陆 IP 直连](/other/oixclash-bypass#mainland)

路由器自身不经过代理。默认标准模式只接管主网 IPv4；要加入访客网或代理 IPv6，请使用 [TUN](/other/oixclash-network#tun)。[阻止 IPv6 绕过](/other/oixclash-network#ipv6-bypass)是限制 IPv6，不是代理 IPv6。浏览器问题另见 [WebRTC 防泄漏](/other/oixclash-network#webrtc)。网站的 [IPv4 Only](/account/unlock#ipv4-only) 只控制远程节点出口

## 6. 节点、筛选与更新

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

[查看梅林插件和内核更新步骤](#updates)

### 备份与恢复本机设置 {#settings-backup}

1. 在「诊断、备份与更新 → 本机设置备份」点「导出已保存设置」。备份包含开关、设备策略、备注、DNS、绕过地址及[覆写模块快照](/other/oixclash-overrides#snapshot)，不含账号凭据、局域网代理认证凭据或面板规则
2. 导入前先保留尚未保存的编辑。点「导入备份文件」，核对差异，再点「载入为草稿」。这一步只更改编辑区，不会立即切换代理
3. 检查草稿后点「保存并应用」，核对运行状态和设备接管结果。读取已保存设置失败时，等待页面自动重试，先不要按默认值重新配置

应用失败时查看恢复提示。「设置恢复失败」可到「诊断、备份与更新」点「重试恢复设置」；「设置已恢复，内核恢复失败」表示设置已经还原，但代理未恢复，需另查内核运行状态和日志

## 连接后的设置

<span id="after-the-first-connection"></span>

- [设置路由器 DNS、接管方式或节点](/other/oixclash-network)
- [编辑账号自定义规则](/other/oixclash-rules)

## 更新 oixClash：插件、内核和节点 {#updates}

**先看你要更新什么**：页面和功能变化要更新插件，网络处理或资源占用的内核修复要更新内核。插件升级可能继续使用原内核。账号模式下只想刷新节点、策略组和规则，点「更新节点」即可，不会升级插件或内核

升级可能短暂中断连接。先保存已编辑的设置并导出备份，记下插件版本、内核版本和所选套餐，选可以短暂断网的时间操作

下载或启动失败时，先[查看运行日志](/other/oixclash#runtime-logs)，必要时[手动上传或修复内核](/other/oixclash#core-upload)

升级后强制刷新管理页，按[版本要求](/other/oixclash#updates)分别检查插件和内核。若仍提示「覆写数据损坏」，请保留原数据，勿清空草稿。回退前先[导出快照，检查旧版容量与订阅兼容性](/other/oixclash-overrides#rollback)

### 梅林更新 {#update-merlin}

1. **更新插件**：点版本号旁的「检查更新」，或展开「诊断、备份与更新 → 插件更新 → 重新检查更新」。查看说明，点「更新到 x.y.z」，完成后刷新页面
2. **更新内核**：在「内核更新」点「检查内核更新」，有新版时再点「更新到…」。仅检查不会安装。新内核异常且有备份时，点「回退上一版内核」
3. 旧版无法在线更新时，从[梅林安装区](#merlin)取得完整包，按「软件中心 → 离线安装」覆盖安装。校验失败时不要跳过检查，重新下载并核对同一版本的 SHA256

「静默自动更新」默认开启，关闭代理不等于关闭自动更新。仅在路由器当地时间 02:00–05:00，主网和已接管访客网的上下行流量合计连续 5 分钟每分钟平均都低于 64 KiB/s 时才尝试安装，下载后还会复查。正在操作面板、接口变化或流量未知时暂缓。取消勾选后仍会检查并提醒，安装需手动确认

**回退旧插件前先退出登录**，以免旧版不支持团队席位而改用个人流量

### 更新后检查 {#verify-update}

刷新页面，分别核对插件和内核版本、所选套餐及启用状态。正常升级后，检查原来已启用的设备是否恢复运行。若回退前已退出登录，服务不会自动启用；请先重新登录并核对套餐，再手动启用。点「测试连接」，再从主局域网设备各访问一个直连和代理网站。若提示旧内核不支持当前团队套餐，请保留兼容版本，不要改用个人套餐来绕过提示

## 常见问题

<span id="troubleshooting"></span>

| 现象 | 下一步 |
| --- | --- |
| 离线安装提示平台不符或文件名有误 | 按软件中心识别的平台下载安装包，删掉文件名里的「(1)」 |
| 运行状态提示「登录已失效」 | 点「退出登录」后重新登录 |
| 提示「账号没有可用的套餐」 | 续费后点「保存并应用」 |
| 提示「路由器时间尚未同步」或时间不准确 | 在「系统管理 → 系统设置」检查时区和 NTP 服务器；时间同步后插件会自动启动 |
| 提示内存不足、内核无法启动 | 开启内存优化，关闭不需要的其他插件后点「保存并应用」；发生内存不足后，看门狗改为每 30 分钟自动重试 |
| 内存优化已开启，内核仍解压到内存 | 检查 JFFS 空间和插件日志，释放闪存空间后重新保存；勾选内存优化本身不代表内核已迁移成功 |
| 插件内更新提示无法校验安装包 | 按本页的对应平台下载并离线安装，不要跳过完整性校验 |
| 标准模式下 UDP 转发没有生效 | 点「自检」，查看 TPROXY 与策略路由两项；部分固件不支持时只影响 UDP，TCP 照常代理 |
| 提示与科学上网或 MerlinClash 冲突 | 先关闭另一个代理插件，同时只能开启一个 |
| 路由器已运行，设备仍异常 | 核对设备的网关、DNS 和 IPv6，再看控制面板的连接记录 |
| 同一节点在路由器上速度慢于手机、电脑 | • **核对内核架构**：点「自检」查看内核，64 位 hnd 机型应显示「使用 arm64 内核」（需要从 armv7 切换时离线安装 HND 64 位包）；32 位机型的速度受 CPU 限制<br>• **核对端口设置**：测速服务使用真实地址的非常用端口时可能直连，对比前可临时关闭「仅代理常用端口」 |

反馈前到「诊断、备份与更新」点「运行诊断」，完成后点「下载脱敏报告」。发送前仍需检查并隐藏个人信息
