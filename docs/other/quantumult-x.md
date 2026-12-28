# Quantumult X 下载完整配置

相关教程　[Surge iPhone / iPad](/other/surge-ios) · [第三方 Apple TV 配置](/other/apple-tv)

## 复制地址并下载 {#import}

以下适用于 iPhone / iPad。**保存下载的整份配置可能覆盖当前分流、DNS 和资源设置**。先导出原配置并确认可恢复，再继续。团队成员请用[团队地址](/account/team-member#import)

1. 在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选「Quantumult X」，复制「完整配置」网址。这个页签不提供完整配置的一键导入。请勿公开网址或二维码
2. 在 Quantumult X 点右下角风车进入设置，在配置文件区域找「下载」或「下载配置」。粘贴完整网址，核对来源和内容后点右上角勾号保存
3. 在 App 中更新节点资源，查看策略组，选一个节点启动并允许 VPN，重新访问网站。原有规则需保留时，可恢复之前导出的配置

<figure class="guide-figure">
  <a href="/illustrations/account-quantumult-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在 Quantumult X 页签复制完整配置地址">
    <img src="/illustrations/account-quantumult-zh.svg?v=20261223-3" alt="在 Quantumult X 页签复制完整配置地址" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 节点列表能代替完整配置吗 {#dns}

「节点列表」只适合已有配置引用。添加到 `[server_remote]` 不会补上 `[dns]` 设置，Quantumult X 也不支持用模块补齐这部分 DNS。部分 Fusion 节点已显示却连不上时，改用默认完整配置并在 App 内更新

## 更新并保留自定义资源 {#update}

保存最新版前，先导出正在使用的配置，另存自定义规则、资源地址和本地文件。只更新节点时刷新已有的节点资源即可。要更新整份配置，重新按上方步骤下载，逐项核对自定义资源的引用、启用状态和策略组。若更新后分流异常，载入之前导出的配置，刷新资源并用新请求验证

[官方配置示例](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf) · [下载配置操作参考](https://qx.atlucky.me/shi-yong-fang-fa/xia-zai-pei-zhi) · [核对 Fusion 筛选](/account/node-filters#preview-client)
