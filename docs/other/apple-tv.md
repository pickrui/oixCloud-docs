# Apple TV 第三方客户端

选择已安装的电视版 App，先在 iPhone 或 iPad 验证同一份配置。**部署或同步前保留原配置，避免覆盖电视端已有设置**。团队成员使用[团队订阅](/account/team-member#import)。使用 oixFlow 请看[电视版专用教程](/oixflow/apple-tv)

## Surge tvOS 6 {#surge}

1. 确认 Apple TV 的主账户和手机或平板的 iCloud 账户一致。在 Surge iOS 6 [导入完整配置](/other/surge-ios#import)，确认手机可用
2. 在手机打开「更多 → Surge tvOS」，按向导部署到目标 Apple TV。改动配置或电视提示需要重新部署时，更新手机端并再次部署
3. 在电视启动 Surge，先检查底部「外部资源」，再到「策略组」选择节点并测速。**首次加载资源失败可能回退直连**，遇到空组或出口异常先看「更多 → 日志」并重新检查资源。[Surge 官方说明](https://kb.nssurge.com/surge-knowledge-base/zh/guidelines/tvos)

<figure class="guide-figure">
  <a href="/illustrations/start-tv-clients-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="按电视 App 选择手机端的配置来源">
    <img src="/illustrations/start-tv-clients-zh.svg?v=20261223-4" alt="按电视 App 选择手机端的配置来源" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## Stash {#stash}

手机按[Stash 教程](/other/stash#import)下载「Clash / Stash → 完整配置」并选中。确认两端使用同一 iCloud 账户并允许 Stash 同步。在电视版看到对应配置后核对名称，选中并启动。未出现时先检查账户、同步权限和手机当前配置。[Stash 配置同步](https://stash.wiki/index)

## Quantumult X {#quantumult}

先备份手机的原配置。在手机[下载完整配置](/other/quantumult-x#import)，将配置保存到自己的 iCloud 云盘。在风车菜单的「其他设置 → 资源 → Apple TV」选择要共享的云端配置。在同一 iCloud 账户的电视版载入后，检查策略组和节点资源。仅存在手机本地的文件不会自动共享。[配置共享说明](https://doc.repcz.link/quantumultx/other-set/)

在电视上选择可用节点并启动 Quantumult X，继续[验证电视端连接](#verify)

## 验证电视端连接 {#verify}

按系统提示允许 VPN，在电视重新打开目标应用，核对节点和新请求。手机已连接不能证明电视已连接。部分 Fusion 节点需要兼容版本与相应 DNS，只有节点列表时先检查[各客户端的 DNS 要求](/account/fusion-dns#fusion-dns)。不要将配置或二维码上传到公开网站
