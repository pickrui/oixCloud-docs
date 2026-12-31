# Stash 导入配置与 DNS 覆写

相关教程　[Surge iPhone / iPad](/other/surge-ios) · [第三方 Apple TV 配置](/other/apple-tv)

以下适用于 iPhone / iPad 上的个人套餐。使用 AnyTLS Fusion 时，请按 [oixCloud 软件中心](https://oixcloud.com/client#apple)的建议使用 Stash 3.4 或以上版本。团队成员请用[团队地址](/account/team-member#import)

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

### 下载后提示 `yaml: unmarshal errors` {#yaml-error}

配置还未加载，先排查导入格式。若提示 `cannot unmarshal !!seq into string`，表示某个只接受单个值的字段收到了列表。单凭行号无法判断是哪个 DNS 设置或节点出了问题

1. 确认**出错设备**上的 Stash 版本，在 iPhone / iPad 上先更新到 3.4 或以上。保留原配置
2. 在 Stash 内直接[下载默认完整配置](#import)，不要把「节点列表」或「DNS 覆写」当成完整配置，也不要通过浏览器或转换工具中转。服务会根据客户端版本调整 DNS 格式
3. 确认新配置能选中并启动。若仍失败，在[服务单](/help/support)中提供设备系统、Stash 版本、导入类型和脱敏后的错误行号及原文，无需提供完整 YAML 或网址

## 只把节点加到现有配置 {#dns}

「节点列表」需由自己的配置作为代理提供者引用，并分配到策略组。只导入列表时，部分 Fusion 节点还需在同一页签导入「DNS 覆写」，在 Stash 中为使用的配置启用 `oixCloud DNS`。不要分享这两条地址

若节点存在但连不上，按[节点 DNS 查询顺序](https://stash.wiki/features/dns-server)检查 `hosts`、`proxy-server-nameserver-policy` 和 `proxy-server-nameserver`。域名策略优先于通用节点 DNS，保留策略时不能单独删除后者，否则配置会加载失败。先备份，换用默认完整配置更新并重连做对照，再决定是否成对移除自定义设置

[Stash 配置下载说明](https://stash.wiki/get-started) · [Fusion 节点与筛选](/account/fusion-dns#fusion-dns)
