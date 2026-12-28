---
description: 在 Surge Mac 直接导入 AnyTLS Fusion 订阅，或安装 oixCloud Helper 接入托管节点
---

# oixCloud Helper 与 Surge

相关教程　[Surge iPhone / iPad](/other/surge-ios) · [第三方 Apple TV 配置](/other/apple-tv)

使用 AnyTLS Fusion 时可[直接导入订阅](#native-fusion)。使用托管 IXP 等专用线路时，请安装 [oixCloud Helper](#downloads)

**切换前**，记下 Surge 当前配置名称，导出并确认能恢复。只想添加节点、保留自己的规则时，使用[本地节点列表](/other/surge-routing#keep-profile)。已安装 Helper 可直接[接入并验证](#apply-helper)

## 在 Surge Mac 直接使用 AnyTLS Fusion {#native-fusion}

套餐包含 Fusion 时，[Surge Mac 6.4.3 及以上版本](https://manual.nssurge.com/policies/anytls.html)可以直接使用提供 AnyTLS 入口的 Fusion 节点，**无需安装 Helper**

1. 按套餐选择订阅地址：
   - **个人套餐**：打开[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)，选「Surge → 完整配置」，点「导入」或复制地址到 Surge 添加远程配置。若提示[格式已变更](/account/subscriptions#format-warning)，先检查主订阅设置
   - **团队席位**：在 Surge 中添加[团队的 Surge 订阅地址](/account/team#import)，不要使用个人地址
2. 在 Surge Mac 中更新并选中这份配置。用浏览器、订阅转换工具或其他 Mac 客户端获取订阅，可能看不到 Fusion 节点
3. 点菜单栏的 Surge 图标，在「Proxy」策略组中选择 Fusion 节点。[开启系统代理或增强模式](/other/surge-routing#capture-mode)后，访问一个使用该组的网站，在请求列表核对实际使用的节点

**完整配置无需额外安装 oix DNS 模块**。如果自己的配置只引用「节点列表」，请在「订阅地址 → Surge → oix DNS 模块」点「导入」，再到 Surge 启用[该模块](/account/subscriptions#fusion-dns)，以便解析 Fusion 托管域名

**只看到 Fusion？** 个人订阅默认只显示兼容的 Fusion 节点，没有可用节点时才回退到其他线路。想同时使用 Edge 或 Home ISP，请在[节点筛选](/account/subscriptions#preview-client)中将所需的 Fusion 档位和其他线路逐项设为「仅保留」，确认后回到 Surge 更新

## oixCloud Helper 下载与系统要求 {#downloads}

oixCloud Helper 在本机连接托管节点，Surge 通过 Helper 的本地代理端口转发流量。它也支持 Linux，不是 iPhone / iPad 的 `.sgmodule` 模块

<figure class="guide-figure">
  <a href="/illustrations/helper-surge-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="Helper · 从菜单栏接入 Surge">
    <img src="/illustrations/helper-surge-zh.svg?v=20261213-1" alt="Helper · 从菜单栏接入 Surge" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

Helper 的系统要求与 FlClash for oixCloud 不同，不要混用安装包

| macOS | 处理器 | 完整应用 ZIP |
| --- | --- | --- |
| 14 及以上 | Apple Silicon | `oixcloud-helper-arm64.zip` |
| 14 及以上 | Intel | `oixcloud-helper-amd64.zip` |
| 12 / 13 | Apple Silicon 与 Intel 通用 | `oixcloud-helper-legacy.zip` |

首次使用可直接[下载启动包 ZIP](https://github.com/pickrui/oixcloud-external-proxy-program/archive/refs/heads/main.zip)，启动器会自动选择版本。手动安装应用时才需要在[发行页](https://github.com/pickrui/oixcloud-external-proxy-program/releases/latest)按上表选文件。只用独立命令的用户可查看[对应架构的命令文件与校验步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#手动安装应用或独立命令)

macOS 11 不受支持，Legacy 尚未经过充分实机验证。Surge Mac 当前稳定版要求 macOS 12.0 及以上，下载见 [Surge 官网](https://nssurge.com/)，系统下限见 [官方更新源](https://nssurge.com/mac/latest/appcast-signed.xml)

::: warning 从 v0.1.6 或更早版本升级
macOS Helper 从 v0.1.7 起更换签名，旧更新器和启动器无法验证。右键菜单栏图标，选「退出 oixCloud Helper」，**不要点「注销」，否则会清除自动端口映射**。保留原配置路径、设备标识和数据目录。启动包或手动安装用户需重新下载启动包或手动替换一次，以后可用内置更新。旧令牌若只存在钥匙串中，升级后用原账户重新登录，核对席位与映射。见[旧版迁移步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#从旧版迁移)
:::

## 安装和登录

先备份当前 Surge 配置，首次登录向导可能直接切换配置

1. 选择一种安装方式。使用启动包时解压并双击 `启动 oixCloud.command`，首次使用可选「常驻启动」。手动安装时先核对发行页的 SHA-256，再解压相应的应用 ZIP，打开 `oixCloud Helper.app`。已有 Homebrew 安装的用户请沿用[原启动方式](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-安装)
2. 确认菜单栏出现 oixCloud 图标。若已安装，只需[检查更新](#update-helper)，无需再启动另一份 Helper
3. 左键点按菜单栏的 oixCloud 图标，在控制面板选「概览 → 登录」。用邮箱和密码登录，或粘贴在网站[新增时显示的完整 Access Token](/account/access-tokens#manual-token)。已有账户也可点「使用 Google 登录」，在这台 Mac 的浏览器中选择相同邮箱
4. 用网站账户登录的团队成员先[选择团队套餐](#team-plan)，再等节点加载。若出现「开始使用」，可直接选接入模式并点「接入 Surge」。刚开通套餐或仍看不到节点时，点控制面板底部的刷新箭头「更新节点」

登录成功后 Helper 即可获取托管节点，不需要批准设备；首次登录时账户会收到新设备登录提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)

## 更新 Helper {#update-helper}

右键点按菜单栏的 oixCloud 图标，在「工具」查看当前运行版本。**「检查更新」查看程序新版本，「更新节点」刷新节点列表**

- **Homebrew 安装，v0.1.10 起**　选择「工具 → 检查更新」，等索引刷新。点「立即更新」才会安装，点「稍后」可保留当前版本。如果 Homebrew 已安装新版，点「立即重启」即可切换。版本号相同也可能有配方修订
- **Homebrew 安装，早于 v0.1.10**　依次运行 `brew update` 和 `brew upgrade oixcloud-external-proxy-program`。成功后，原来通过服务运行的执行 `brew services restart oixcloud-external-proxy-program`，手动启动的退出后按原命令重新打开。详见 [Homebrew 安装与服务](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-安装)
- **启动器或手动安装**　v0.1.7 及以上选择「工具 → 检查更新」。如果菜单已显示「更新…」，直接点该项，按提示安装并重启。更早版本先按[旧版迁移说明](#downloads)操作

**已安装但仍显示旧版？** 先完成登录或结算，保存固定端口和节点筛选修改。右键打开「工具」，点「已安装 v…，点击重启」。重启后核对版本、套餐与端口。若提示校验失败，保留当前进程，按[更新排错步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#更新失败)核对安装来源后再重试

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team#token)**：在 Helper「概览 → 登录」粘贴 Token，等节点刷新后接入 Surge。无需切换套餐，以下切换步骤仅适用于网站账户

左键点菜单栏图标，在「账户」选择[团队席位](/account/team#switch)或「个人套餐」。等节点更新，核对端口映射，再到「接入 → 接入 Surge」更新配置。席位不可用时不会自动改用个人套餐

<figure class="guide-figure">
  <a href="/illustrations/helper-team-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在 Helper 选择团队席位">
    <img src="/illustrations/helper-team-zh.svg?v=20261213-2" alt="在 Helper 选择团队席位" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 团队模式下的规则来源 {#team-rules}

在「接入 → 生成规则」核对当前来源

| 显示 | 实际行为 |
| --- | --- |
| 团队基础规则 | 网站账户选了团队席位。Helper 自身和三个私网网段默认直连，其他流量交给 `Proxy` 组。刷新节点不会复制个人套餐规则 |
| 团队订阅 | 使用团队 Token 登录，按团队订阅下发的规则运行 |

<figure class="guide-figure">
  <a href="/illustrations/helper-team-rules-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="从生成规则判断团队规则来源">
    <img src="/illustrations/helper-team-rules-zh.svg?v=20261223-3" alt="从生成规则判断团队规则来源" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

要补少量例外，用 [custom.conf](/other/surge-routing#routing-rules)。要保留自己的整份 Surge 配置，用[本机节点列表](/other/surge-routing#keep-profile)，直接改托管文件会在刷新时被覆盖

## 选择接入模式

在控制面板的「接入」页直接切换模式，默认是本地多端口映射。右键或按住 Control 点按菜单栏图标仍可打开原菜单

| 模式 | 节点在哪里选择 | 适合的使用方式 |
| --- | --- | --- |
| 本地多端口映射 | Surge 的策略组 | 每个节点对应一个本地端口，由 Surge 选择或测试 |
| 单端口 | Helper「节点」页或自动选择 | 所有使用该端口的连接跟随 Helper 当前选择 |

多端口模式下，在「节点」页搜索节点名称或端口，点有效映射可复制本机地址，不会切换出口。单端口模式下，可搜索、收藏或按延迟排序，再选择节点

<span id="apply-helper"></span>

## 接入 Surge 并验证

1. 确认 Surge Mac 已安装并可运行，记下当前配置名称并导出备份
2. 在 Helper 的「概览」或「接入」页点「接入 Surge」，确认 Surge 已切换到这份配置
3. 在 Surge 开启所需的系统代理或增强模式，首次使用先保留规则模式
4. 多端口模式在 Surge 策略组选择节点；单端口模式在 Helper 选择节点
5. 打开目标网站，在 Surge 的连接记录核对命中策略与出口

使用 Helper 生成的配置时，Helper 和 Surge 都需要保持运行。写入配置成功不一定表示 Surge 自动切换成功；遇到提示时在 Surge 手动选择刚写入的配置

**停用 Helper** 时先关闭自动接入，在 Surge 切回原配置，确认新请求已不依赖 Helper 的本地端口，再退出 Helper 并重新测试

## 筛选、端口与日常更新

升级应用请看[更新 Helper](/other/surge#update-helper)。下面的操作只更新节点和接入配置

团队线路由[所有者分配](/account/team#manage)，以下筛选步骤用于自己的套餐

1. 打开「节点 → 节点筛选」，按线路、地区或名称选择，等预览显示要保留的节点，再点「保存」。要恢复智能优选，点「恢复默认」并确认，再「保存」
2. 保存后 Helper 会获取节点并更新映射。在网站改了筛选时，点 Helper 控制面板底部的刷新箭头。其他设备是否一起变化取决于[所用的订阅地址](/account/subscriptions)
3. Surge 还显示旧节点时，点「接入 → 重新接入 Surge」。想自动更新，可在首次手动接入后开启「节点更新后自动接入 Surge」，此选项默认关闭

更改接入模式、本地端口或局域网鉴权后，按 Helper 提示重新接入 Surge。「精简规则」在「接入」页设置

需要供其他应用或设备使用时，见 [本地端口与局域网接入](/other/helper-mapping)；服务器运行见 [Linux 与运行诊断](/other/helper-linux)

### 区分节点更新与网络出口 {#egress}

- 「设置 → 节点自动更新」默认每 24 小时获取节点。点选新间隔后即保存并生效，也可以点「节点 → 更新节点」立即刷新。是否把新节点写入 Surge 由「节点更新后自动接入 Surge」单独控制
- 多网卡时，在「设置 → 网络出口」选择网卡，保存并重启 Helper。节点连接和节点 DNS 会使用该网卡，浏览器与系统代理设置不变。**网卡不可用时不会自动改走其他出口**。需要恢复时选「自动选择」，保存并重启，再测试节点

## 商店、已购和充值 {#store}

**商店由个人账户结算，即使已经选中团队席位**。仅使用团队 Token 登录时没有商店。右键菜单栏图标，选「打开管理窗口 → 商店」

1. 「套餐」中选择周期、支付方式，按需填优惠码。点「查看报价」核对金额，在报价阶段取消不会创建订单
2. 充值时切到「充值」，选金额和支付方式，点「确认金额」核对后再决定是否提交
3. **关闭窗口不会取消已创建的订单**。支付结果不明时，先查余额、「已购」及网页充值记录，避免重复付款。激活或更换操作以「已购」中该订单状态为准

<figure class="guide-figure">
  <a href="/illustrations/helper-store-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="区分查看报价、检查已购和充值">
    <img src="/illustrations/helper-store-zh.svg?v=20261223-3" alt="区分查看报价、检查已购和充值" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 查看流量与连接异常 {#activity}

- **概览**：查看运行状态和最近 60 秒的流量趋势。点连接数进入「活动」，也可以直接切换到「活动」页
- **活动**：在「连接」检查当前连接，「节点流量」显示本次会话的估算值，不代表套餐用量。连接失败时看「异常」中的原因、错误码和次数，同类异常可能合并显示
- **设置 → 菜单栏显示网速**：默认关闭。开启后上方显示上传、下方显示下载，空闲时隐藏

## 连接后的设置

- [在 Surge 设置 DNS、选择节点或添加分流规则](/other/surge-routing)

## 常见问题

| 提示或现象 | 处理 |
| --- | --- |
| 本机配置服务未就绪 | 等待登录与节点获取，检查端口占用及 Helper 的操作反馈 |
| 配置已写入但未自动切换 | 在 Surge 手动选择生成的配置，再检查接管设置 |
| 切换全局模式后旧版本失效 | 先回到规则模式并重新接入 Surge，再更新 Helper。v0.1.6 及更早版本须先按上方步骤迁移；全局模式下增加普通 DIRECT 规则不能修复代理回环 |
| DNS、TLS、证书时间或登录门户报错 | 按具体提示检查解析、系统时间及当前网络，完成网络登录；不要跳过 HTTPS 证书校验 |
| Token 或套餐受限 | 核对账户状态、套餐和凭据，不要把所有失败都当成节点故障 |

在控制面板底部点「诊断」。单端口模式检测当前节点，多端口模式最多抽检 5 个映射。HTTP 204 表示测试请求成功，UDP 和其他节点需另测。只有某个节点异常时，右键点按该行，选「检测此节点」或「检测此端口」

记录发生时间和版本，保留报告中的 `managed_dns` 一行。日志位置取决于[启动方式](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#日志)。分享前遮盖凭据、订阅地址和私人节点信息
