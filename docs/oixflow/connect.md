---
description: "登录与首次连接的操作步骤、适用范围与常见问题"
---

# 登录与首次连接

适用于 iPhone / iPad，电视端请看 [Apple TV](/oixflow/apple-tv)

## 安装与系统要求

需要 iOS / iPadOS 18.0 或更高版本。先到[软件中心](https://oixcloud.com/client#apple)查看 oixFlow 的可用下载方式

### 自签安装 IPA {#self-sign}

1. 点「下载自签 IPA」，将 `oixFlow.ipa` 导入自签工具
2. 选择自己的证书和支持 VPN 的描述文件。若修改了应用包名（Bundle ID），确保与描述文件匹配
3. **保留 VPN 扩展**，为它选择与扩展包名匹配的描述文件，再依次点「签名」「安装」
4. 若系统提示需要开发者模式，到「设置 → 隐私与安全性 → 开发者模式」开启，重启并确认。首次在 oixFlow 连接时，允许添加 VPN 配置

自签后的 Apple 登录和 iCloud 同步取决于签名保留的权限。若没有合适的证书或描述文件，可在 Surge、Shadowrocket、Loon、Quantumult X 或 Stash 3.4 及以上版本中[导入订阅](/start/quick-start#import-subscription)。使用 Fusion 时，按[对应 App 的 DNS 说明](/account/subscriptions#fusion-dns)操作

### App Store 与 TestFlight {#testflight}

软件中心目前将这两个入口标为「暂不可用」。恢复后请从软件中心进入；TestFlight 还需有测试名额及未过期、兼容当前系统的构建

## 操作示意

<figure class="guide-figure">
  <a href="/illustrations/oixflow-connect-zh.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · 主页连接与节点选择">
    <img src="/illustrations/oixflow-connect-zh.svg?v=20261123-1" alt="oixFlow · 主页连接与节点选择" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

## 登录托管账户

<figure class="guide-figure">
  <a href="/illustrations/oixflow-login-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="oixFlow · 登录账户">
    <img src="/illustrations/oixflow-login-zh.svg?v=20261213-1" alt="oixFlow · 登录账户" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 首次启动若看到引导页，按需设置「国家/地区分流」或选「禁用」。使用托管节点选「登录 oixCloud」，自有节点选「添加自己的服务器」。也可以「直接进入主页」，稍后打开「oixCloud」账户页
2. 默认用邮箱和密码登录，也可从底部切换到 Access Token。已有账户可选[使用 Google 登录](/account/client-sign-in#google-client-login)。若提供[通过 Apple 登录](/account/client-sign-in#apple-client-login)，首次授权前先核对邮箱，以免进入其他账户。受邀成员先[选择团队套餐](#team-plan)。核对当前套餐，等待托管节点加载
3. 在主页点当前节点卡片，[选一个节点或策略组](/oixflow/policies#choose-outbound)，保持「规则」模式并点状态卡片的电源按钮；首次连接时，按系统提示允许添加 VPN 配置

登录成功后即可获取托管节点，不需要批准设备；新设备第一次登录时账户会收到提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)。要用 Access Token 登录，先在网站 [新增 Access Token](/account/access-tokens#manual-token)，完整内容只显示一次

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team#token)**：选「Access Token」登录，直接使用该席位。无需切换套餐，以下切换步骤仅适用于网站账户

在支持团队的版本中，用[已加入团队的账户](/account/team#join)登录。先断开 VPN，在「oixCloud → 连接套餐」选择团队，等节点刷新后再连接。团队模式下不显示个人节点筛选。切回时先断开，在同一位置选「个人」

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

## 退出账户

在「oixCloud → 账户管理 → 退出登录」确认后，本机会清除登录状态。要在服务器上撤销邮箱/密码、Google 或 Apple 登录，请到网站[已登录的客户端](/account/client-sign-in#signed-in-clients)点「下线」，共用该凭据的设备（包括已同步的 Apple TV）也会退出。手动 Access Token 在网站的「Access Token」列表管理

## Google 登录排查

没有按钮、浏览器未返回、流程超时或邮箱未注册时，按统一的 [Google 登录排查](/account/client-sign-in#google-troubleshooting) 处理
