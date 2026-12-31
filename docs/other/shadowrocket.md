# Shadowrocket 通用订阅与测速

在 iPhone 或 iPad 上使用个人套餐时，通用订阅只更新节点，保留原来的分流规则。受邀成员请先看[团队订阅](/account/team-member#import)

## 导入通用订阅 {#import}

1. 在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选择「Shadowrocket」，点「通用订阅」旁的「导入」，在 App 中确认
2. 需要手动添加时复制同一行的网址。打开「首页 → ＋」，类型选 `Subscribe`，粘贴到 URL，保存。两种方式选一种即可
3. 在 Shadowrocket 内更新订阅，展开后选择一个有权限的节点。开启连接并允许系统添加 VPN 配置，再访问目标网站

<figure class="guide-figure">
  <a href="/illustrations/account-dns-module-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在 Shadowrocket 页签区分通用订阅与 oix DNS 模块">
    <img src="/illustrations/account-dns-module-zh.svg?v=20261223-3" alt="在 Shadowrocket 页签区分通用订阅与 oix DNS 模块" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

**订阅里没有 Fusion？** 先[核对设备、线路权限和订阅筛选](/account/node-filters#missing-nodes)。以下模块只帮助解析已有节点的域名

## 节点已有，Fusion 连不上 {#dns}

部分 Fusion 节点需要专用 DNS。回到同一页签，在「oix DNS 模块」一行点「导入」，到「配置 → 模块」确认 `oixCloud DNS` 已启用。手动添加时复制模块地址，在模块列表点「＋」粘贴并下载。该地址只用于模块，切勿公开

**启用该模块后**，在「设置 → 延迟测试方法」选 `CONNECT`，再回首页点「连通性测试」。长按测试按钮选择方法只影响当次。若仍失败，选一个节点实际连接，分别检查订阅更新和模块状态

<figure class="guide-figure">
  <a href="/illustrations/shadowrocket-connect-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="将批量延迟测试改为 CONNECT">
    <img src="/illustrations/shadowrocket-connect-zh.svg?v=20261223-3" alt="将批量延迟测试改为 CONNECT" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

订阅更新成功只表示取得了节点。若 CONNECT 测试失败但实际访问正常，先换一个测试目标，检查测速方法。若测速成功但网站打不开，检查当前分流是否命中所选节点，再看目标网站报错。两者都失败时，先换同一订阅中的另一节点。若全部超时，保留已启用的模块，固定一个节点和目标网站，有蜂窝网络时与 Wi-Fi 分别测试。记录是在哪个网络失败，以及实际访问的错误提示，无需反复导入模块

[检查 Fusion 节点与筛选](/account/node-filters#missing-nodes) · [Shadowrocket 社区手册](https://github.com/LOWERTOP/Shadowrocket/wiki/)
