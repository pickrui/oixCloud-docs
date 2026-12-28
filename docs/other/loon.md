# Loon 完整配置与 DNS 插件

在 iPhone 或 iPad 使用个人套餐时，先决定是否保留自己的路由规则。应用完整配置会改变当前规则和策略组，请先保留原配置。团队成员请用[团队地址](/account/team-member#import)

## 第一次使用完整配置 {#import}

1. 在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选择「Loon」，在「完整配置」一行点「导入」，确认由 Loon 打开
2. 在 Loon 中确认选用导入的配置，更新订阅，打开策略组查看可选节点。默认完整配置已含部分 Fusion 节点所需的 DNS
3. 选中节点并启动，按系统提示允许 VPN。访问目标网站，检查命中的策略组。若切回原配置，原配置的规则会重新生效

<figure class="guide-figure">
  <a href="/illustrations/account-loon-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在 Loon 页签选择完整配置或节点列表与 DNS 插件">
    <img src="/illustrations/account-loon-zh.svg?v=20261223-3" alt="在 Loon 页签选择完整配置或节点列表与 DNS 插件" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 保留自己的配置 {#dns}

1. 复制「节点列表」地址，作为[订阅节点](https://nsloon.app/docs/Node/subscription/)添加到原配置的 `[Remote Proxy]`。让已有策略组引用该来源并更新节点。组内为空时先核对来源和节点筛选
2. 使用需要对应 DNS 的 Fusion 节点时，在「Loon → DNS 插件」点「导入」，在 Loon 的插件列表确认 `oixCloud DNS` 已启用，再重新连接。订阅和插件地址都请保密

Loon 3.5.2（996）起，订阅和节点都能[单独设置解析服务器](https://nsloon.app/docs/Node/subscription/)。若启用插件后仍失败，记录并检查订阅或节点上的 `server-dns`。用默认完整配置对照测试，确认后再调整自己的配置

没有「导入」或出现格式提示时，先处理[订阅格式变更](/account/subscriptions#format-warning)。[Loon 导入说明](https://nsloon.app/docs/Scheme/)
