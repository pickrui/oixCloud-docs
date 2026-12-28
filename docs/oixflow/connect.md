---
outline: [2, 4]
description: "自签安装或续签 oixFlow，保留配置并验证首次 VPN 连接"
---

# 登录与首次连接

适用于 iPhone / iPad，电视端请看 [Apple TV](/oixflow/apple-tv)

[首次安装](#self-sign) · [升级或续签](#renew-signature) · [已安装，直接登录](#managed-login) · [导入自己的订阅](/oixflow/import-nodes#third-party-subscription) · [连接 VPN](#capture-mode)

## 安装与系统要求

需要 iOS / iPadOS 18.0 或更高版本。先到[软件中心](https://oixcloud.com/client#apple)查看 oixFlow 的可用下载方式

### 自签安装 IPA {#self-sign}

**第一次安装**：准备签名工具、签名证书、主应用和 VPN 扩展的描述文件。[核对包名](#bundle-id)后按[签名与安装](#sign-install)操作。没有匹配的签名材料时，可改用[第三方 App](/start/quick-start#import-subscription)

#### 升级或续签已有应用 {#renew-signature}

从 1.0（37）起，oixFlow 已移除「通过 Apple 登录」。如果以前只用 Apple 登录，请先确认能用邮箱和密码或 Access Token 登录原账户，再升级

**升级或续签前，请保留旧 App，先[导出加密备份](./sync#configuration-history)**。从 1.0（40）起，建议开启「完整备份」。如果旧版没有这个选项，请另存订阅、个人节点、模块和脚本来源，并记录 DNS 与其他设置

沿用原签名团队、主 App 和 VPN 扩展各自的包名（Bundle ID）及原有的 App Group，关闭随机修改包名和「移除扩展」选项。若工具要求先卸载，请暂停并核对签名设置

#### 自签包名（Bundle ID）填哪个？ {#bundle-id}

在签名工具中选中自己的有效证书，打开「描述文件」（Provisioning Profile）详情。**主 App 和 VPN 扩展各用一个包名**。如果工具已自动匹配，核对下面两项即可

- **主 App**：在主 App 的描述文件里找到 `Bundle ID`，原样填入 oixFlow 的「包名」栏。只有一个包名输入框时，先填这一项，再确认工具会为 VPN 扩展单独匹配描述文件
- **VPN 扩展**：保留扩展，在扩展设置中核对它自己的描述文件和包名。两份描述文件都要允许 Network Extensions 中的 Packet Tunnel

如果工具还列出小组件或 Apple Watch App，保留的每一项也需要各自的包名和描述文件。不要套用 VPN 扩展的描述文件，也不要为跳过这些项目而移除所有扩展

保留这些组件后，按[Apple Watch 与快捷控制](/oixflow/controls)检查配对和连接状态

如果详情只显示完整的 `application-identifier`，去掉第一个点及其前面的 [App ID 前缀](https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles)。下表只演示读法，请以自己的描述文件为准

| 签名对象 | 描述文件中的 application-identifier | 填入 Bundle ID |
| --- | --- | --- |
| 主 App | `ABCDE12345.com.example.flow` | `com.example.flow` |
| VPN 扩展 | `ABCDE12345.com.example.flow.NetworkExtension` | `com.example.flow.NetworkExtension` |

已经显示 `Bundle ID` 时保留开头的 `com.`。如果只看到证书名称、通配符 `*`，或缺少扩展描述文件，请先取得匹配的描述文件。不要猜扩展后缀或把主 App 的包名填两次。请勿向他人发送证书私钥、密码或完整描述文件

<figure class="guide-figure">
  <a href="/illustrations/start-signing-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="核对 oixFlow 主 App 与 VPN 扩展的签名设置">
    <img src="/illustrations/start-signing-zh.svg?v=20261223-1" alt="核对 oixFlow 主 App 与 VPN 扩展的签名设置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>关系示意 · 示例数据</figcaption>
</figure>

#### 签名、安装与检查 {#sign-install}

1. 在[软件中心](https://oixcloud.com/client#apple)选择 iPhone / iPad 版「下载自签 IPA」，打开自签工具，点「导入」并选中 `oixFlow.ipa`
2. 按[上面的示例](#bundle-id)核对两个包名和描述文件，**保留 VPN 扩展**。建议让主 App 和扩展共用同一个 [App Group（应用组）](https://developer.apple.com/documentation/xcode/configuring-app-groups)，以便 VPN 扩展读取自动化脚本
3. 点「签名」，完成后点「安装」。已有自签版时直接覆盖安装，看到第二个图标请先核对包名，保留原 App
4. 如系统提示，打开「设置 → 隐私与安全性 → [开发者模式](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device)」，重启后确认。打开 oixFlow，首次连接时允许添加 VPN 配置
5. 首次安装后直接[登录账户](#managed-login)。更新或续签后，重开应用，核对节点、模块、脚本、DNS 和配置历史。若重启后才出现异常，请重启设备、解锁后再检查一次

**覆盖安装后**，若出现首次引导或读不到旧配置，先别重置、卸载或用空配置覆盖备份。核对签名前后的团队、两个包名和应用组。更换这些标识可能导致旧数据无法访问。若提示本地数据打不开，先点「重试」。反馈时注明系统版本、构建号、自签工具，以及问题出现在覆盖安装、重开 App 还是设备重启后

自签后能否使用 iCloud 同步取决于签名保留的权限。若没有合适的证书或描述文件，可在 Surge、Shadowrocket、Loon、Quantumult X 或 Stash 3.4 及以上版本中[导入订阅](/start/quick-start#import-subscription)。使用 Fusion 时，按[对应 App 的 DNS 说明](/account/fusion-dns#fusion-dns)操作

### App Store 与 TestFlight {#testflight}

软件中心目前将这两个入口标为「暂不可用」。恢复后请从软件中心进入；TestFlight 还需有测试名额及未过期、兼容当前系统的构建

<span id="managed-login"></span>

## 登录托管账户

1. 首次启动若看到引导页，按需设置「国家/地区分流」或选「禁用」。使用托管节点选「登录 oixCloud」，自有节点选「添加自己的服务器」。也可以「直接进入主页」，稍后打开「oixCloud」账户页
2. 默认用邮箱和密码登录，也可从底部切换到 Access Token。已有账户可选[使用 Google 登录](/account/client-sign-in#google-client-login)。用网站账户登录的团队成员先[选择团队套餐](#team-plan)。核对当前套餐，等待托管节点加载
3. 在主页点当前节点卡片，[选一个节点或策略组](/oixflow/policies#choose-outbound)，保持「规则」模式并点状态卡片的电源按钮；首次连接时，按系统提示允许添加 VPN 配置

<figure class="guide-figure">
  <a href="/illustrations/oixflow-login-zh.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="oixFlow · 登录账户">
    <img src="/illustrations/oixflow-login-zh.svg?v=mobile-1" alt="oixFlow · 登录账户" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

<span id="操作示意"></span>
<span id="illustrated-steps"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixflow-connect-zh.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="oixFlow · 主页连接与节点选择">
    <img src="/illustrations/oixflow-connect-zh.svg?v=mobile-1" alt="oixFlow · 主页连接与节点选择" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

登录成功后即可获取托管节点，不需要批准设备；新设备第一次登录时账户会收到提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)。要用 Access Token 登录，先在网站 [新增 Access Token](/account/access-tokens#manual-token)，完整内容只显示一次

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team-member#sign-in)**：选「Access Token」登录，直接使用该席位。无需切换套餐，以下切换步骤仅适用于网站账户

在支持团队的版本中，用[已加入团队的账户](/account/team-member#join)登录。先断开 VPN，在「oixCloud → 连接套餐」选择团队，等节点刷新后再连接。团队模式下不显示个人节点筛选。切回时先断开，在同一位置选「个人」

<figure class="guide-figure">
  <a href="/illustrations/oixflow-team-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在这台设备上选择团队">
    <img src="/illustrations/oixflow-team-zh.svg?v=20261213-2" alt="在这台设备上选择团队" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 只使用自己的节点

使用自己的节点或订阅时，直接打开「代理 → 服务器 → 添加」。订阅网址选「链接」，节点文件选「文件」，添加后在主页选择节点即可连接。[节点、订阅与完整配置的导入步骤](/oixflow/import-nodes#third-party-subscription)

## 在 iPhone 或 iPad 切换模式 {#capture-mode}

1. 在「主页」点状态卡片的电源按钮，首次连接时允许系统添加 VPN 配置。看到「已连接」后，oixFlow 的 VPN 已启动，设备上的应用可以使用它
2. 在主页选「规则」「全局」或「直连」。规则模式按网站匹配出口；全局模式让一般流量走当前代理；直连模式让一般流量直接出站。使用大号辅助字体时，从「模式」菜单选择
3. 重新访问一个网站，到「活动 → 请求」打开刚才的请求，核对域名和实际出口。主页切换模式不会断开 VPN。若当前[网络预设](/oixflow/networks)指定了模式，主页改动会写入该预设；继承模式时改的是全局设置

要改解析器，到[设置 DNS 并测试](/oixflow/dns#configure-dns)。为其他设备提供 HTTP 或 SOCKS 端口时，使用[代理服务](/oixflow/networks)，本机应用由主页的 VPN 接管

## 刷新与验证

套餐或筛选有变动时，点「oixCloud」账户页右上角的圆形箭头「刷新节点」，等节点加载完成。下拉只更新账户资料，第三方订阅则在「代理 → 服务器」里单独更新

连接后打开目标网站，在 [请求与诊断](/oixflow/diagnostics) 中核对出口。账户登录成功但没有节点时，先核对套餐和节点筛选条件

例如「活动 → 请求」中的新记录显示规则匹配、路由为所选节点且网站能打开，说明这次访问已走代理。其他结果见[连接判断表](/start/verify-connection#connected)

### 调整 Origin 主题 {#origin}

打开「设置 → 个性化 → 主题」，选 Origin，在「外观」选择跟随系统或固定外观。在「预览」切换「已连接」和「未连接」，分别看浅色与深色效果，再调整背景和统计卡片。预览不会改变 VPN 状态，统计卡片对比度过低时会使用默认颜色

## 退出账户

在「oixCloud → 账户管理 → 退出登录」确认后，本机会清除登录状态。要在服务器上撤销邮箱/密码、Google 或历史 Apple 登录，请到网站[已登录的客户端](/account/client-sign-in#signed-in-clients)点「下线」，共用该凭据的设备（包括已同步的 Apple TV）也会退出。手动 Access Token 在网站的「Access Token」列表管理

## Google 登录排查

没有按钮、浏览器未返回、流程超时或邮箱未注册时，按统一的 [Google 登录排查](/account/client-sign-in#google-troubleshooting) 处理
