# 第三方客户端的 Fusion DNS 与测速

先[确认套餐和客户端支持 Fusion](/account/nodes#fusion-access)，再按导入的配置类型检查 DNS

## 第三方客户端的 Fusion DNS 设置 {#fusion-dns}

iPhone / iPad 导入教程　[Surge](/other/surge-ios) · [Shadowrocket](/other/shadowrocket) · [Loon](/other/loon) · [Stash](/other/stash) · [Quantumult X](/other/quantumult-x)

请直接在 [Surge Mac](/other/surge-fusion#native-fusion) 或 iPhone、iPad、Apple TV 上的兼容 App 中更新订阅。用浏览器或订阅转换工具获取同一地址，可能缺少[兼容的 Fusion 节点](/account/nodes#fusion-access)。节点已经出现却连不上时，先核对导入方式：

- **默认完整配置**：已包含所需的 DNS 设置，不用另外安装模块。若自行改过 Clash 模板或关闭了配置中的 DNS，先换回默认完整配置再更新
- **Shadowrocket 通用订阅，或 Loon、Stash、Surge 节点列表**：在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选中对应客户端，在「oix DNS 模块」一行点「导入」，或点「复制」后在 App 中添加。Loon 中这一行叫「DNS 插件」；Stash 的「DNS 覆写」在「Clash / Stash」页。若 Stash 已配置独立节点 DNS，先[核对关联策略](/other/stash#dns)，或改用默认完整配置
- **Quantumult X 节点列表**：不支持通过模块修改 DNS。要连接依赖这些 DNS 设置的 Fusion 节点，请改用完整配置

oix DNS 模块只在套餐含 Fusion 且对应客户端有可用模块时显示。模块地址和订阅地址一样属于你的账户，不要分享

第三方 App 的这项 DNS 设置仅用于 Fusion 托管域名。解析这些域名时，客户端可能同时向加密和明文 DNS 服务器发起查询，并非所有查询都经过加密

<figure class="guide-figure">
  <a href="/illustrations/account-dns-module-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="在 Shadowrocket 页签找到 oix DNS 模块">
    <img src="/illustrations/account-dns-module-zh.svg?v=20261223-1" alt="在 Shadowrocket 页签找到 oix DNS 模块" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## Shadowrocket 启用 oix DNS 模块后的测速设置 {#shadowrocket-connect}

在 Shadowrocket 中启用 **oix DNS 模块**（模块名为 **oixCloud DNS**）后，默认的 **ICMP** 无法批量测速，请先改用 **CONNECT**。未启用该模块时无需更改

1. 打开「设置 → 延迟测试方法」，选择 **CONNECT**。长按首页的「连通性测试」只会临时切换一次
2. 回到首页，点「连通性测试」。可用节点旁会显示以毫秒（ms）为单位的延迟

<figure class="guide-figure">
  <a href="/illustrations/shadowrocket-connect-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="在 Shadowrocket 将延迟测试方法设为 CONNECT">
    <img src="/illustrations/shadowrocket-connect-zh.svg?v=20261223-1" alt="在 Shadowrocket 将延迟测试方法设为 CONNECT" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>模块状态、延迟测试方法和首页分区示意</figcaption>
</figure>
