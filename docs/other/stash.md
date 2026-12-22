# Stash 导入配置与 DNS 覆写

以下适用于 iPhone / iPad 上的个人套餐。使用 AnyTLS Fusion 时，请按 [oixCloud 软件中心](https://oixcloud.com/client#apple)的建议使用 Stash 3.4 或以上版本。团队成员请用[团队地址](/account/team#import)

## 下载并选中完整配置 {#import}

1. 先保留原配置。在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选「Clash / Stash」，复制「完整配置」
2. 在 Stash 首页点当前配置文件名，选「从 URL 下载」，粘贴后下载。若已在网站点「导入」并确认，请勿重复添加
3. 确认选中刚下载的配置，回首页启动并允许 VPN。查看策略组和节点，访问目标网站。若无法加载，检查[格式与 Smart 策略组提示](/account/subscriptions#format-warning)

<figure class="guide-figure">
  <a href="/illustrations/account-stash-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在 Clash / Stash 页签找到完整配置和 DNS 覆写">
    <img src="/illustrations/account-stash-zh.svg?v=20261223-3" alt="在 Clash / Stash 页签找到完整配置和 DNS 覆写" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 只把节点加到现有配置 {#dns}

「节点列表」需由自己的配置作为代理提供者引用，并分配到策略组。只导入列表时，部分 Fusion 节点还需在同一页签导入「DNS 覆写」，在 Stash 中为使用的配置启用 `oixCloud DNS`。不要分享这两条地址

节点存在但连不上时，检查原配置是否设置了[独立节点 DNS](https://stash.wiki/features/dns-server)，例如 `proxy-server-nameserver`。先记录原值，关闭该项或改用默认完整配置，再在 Stash 内更新并重连。默认完整配置已含所需 DNS

[Stash 配置下载说明](https://stash.wiki/get-started) · [Fusion 节点与筛选](/account/subscriptions#fusion-dns)
