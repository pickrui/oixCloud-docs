---
pageClass: node-guide
description: "比较线路类型、套餐权限和不同客户端可用的 Fusion 节点"
---

# 节点与连接方式

## 怎样选择节点？

先按需要的地区与账户可见节点选择，再参考延迟和实际访问效果。延迟低不等于下载快，也不保证流媒体解锁；同一地区的不同入口、出口和线路可能有不同表现

打开[节点列表](https://oixcloud.com/user/node)，先选择线路分类，再按地区筛选。搜索可以匹配节点原名、译名、外部转发备注和目标地址。多后端节点会标出已识别的运营商，同一运营商的多个后端用编号区分

需要长期使用同一出口地址，可查看[独享 IP 的使用方式、购买与续费](/account/dedicated-ip)

## 各类节点介绍 {#node-types}

以下介绍参考 [官网首页](https://oixcloud.com/#network)。线路、速率、流量及功能按套餐与节点提供，选择前请查看当前套餐、[节点列表](https://oixcloud.com/user/node) 和客户端要求

| 节点类型 | 网络特点与定位 |
| --- | --- |
| <span id="edge"></span>**Edge**<br>全球网络 | 以 Tier 1 骨干网络与上游互联提供全球接入，适合不需要中国大陆专项路由优化的访问需求。面向国际网络环境，从部分地区（如中国大陆）接入时，无法保证连接的可用性与稳定性，可尝试启用 [AnyTLS with CDN](https://oixcloud.com/user/anytls) 功能，以改善连接表现，实际效果取决于当地网络环境 |
| <span id="isp"></span>**[Home ISP](/account/home-isp)**<br>家庭宽带 | 家庭宽带落地，分为静态 IP 与动态 IP。面向国际网络环境，不作任何承诺，不提供 SLA 保障 |
| <span id="cia"></span>**CIA**<br>基础优化网络 | 在国际骨干网络上加入 CMIN2 或同等级资源，为中国大陆方向提供尽力而为的路由优化 |
| **[IXP](/account/ixp)**<br>云网互联 | 通过互联网交换中心连接云服务商与内容网络，依托优质云网专线，减少公网绕行 |
| <span id="fusion"></span>**Fusion**<br>专网互联 | 以香港为国际枢纽，经广港专线接入，再由香港连接全球节点 |
| <span id="fusion-advanced"></span>**Fusion Advanced**<br>专网互联 | 提供更高调度优先级与链路冗余，并增加沪日专线，面向多设备与持续传输需求 |
| <span id="fusion-premium"></span>**Fusion Premium**<br>专网互联 | 提供最高等级调度优先级与多重冗余，面向更重视延迟、抖动与持续可用性的需求 |
| <span id="gia"></span>**GIA**<br>旗舰优化网络 | 整合 Tier 1 骨干网络与包括 CN2 GIA 在内的 Premium Transit 资源，面向需要更高等级中国优化路由的访问需求 |

### 专线接入对照 {#dedicated-lines}

| 节点类型 | 广港专线 | 沪日专线 |
| --- | --- | --- |
| IXP | 华南互联网交换点 → 香港 | 华东互联网交换点 → 日本 |
| Fusion | 华南接入点 → 香港 | — |
| Fusion Advanced | 华南接入点 → 香港 | 华东接入点 → 日本 |
| Fusion Premium | 华南接入点 → 香港 | 华东接入点 → 日本 |

IXP 为云网专线接入，Fusion 系列为专线接入；「—」表示首页未列出该接入方向

## 如何使用 Fusion 节点？ {#fusion-access}

Pass Bronze 已包含 Fusion。先在[节点列表](https://oixcloud.com/user/node)查看当前套餐开放的线路，Fusion、Fusion Advanced 和 Fusion Premium 分别按权限显示

| 使用方式 | 怎样连接 |
| --- | --- |
| 专用客户端 | 登录账户并刷新托管节点，选择支持 Hollow 的 Fusion 节点。若还想使用套餐内的 IXP，在[节点筛选](/account/node-filters#设置节点筛选)中同时保留所需的 Fusion 线路和 IXP |
| Surge Mac 6.4.3 及以上版本 | [在 Surge Mac 直接导入订阅](/other/surge-fusion#native-fusion)，无需 Helper 即可使用支持 AnyTLS 的 Fusion 节点。完整配置自带 DNS 设置，只引用节点列表时请查看 [oix DNS 模块说明](/account/fusion-dns#fusion-dns) |
| iPhone、iPad 或 Apple TV 上的兼容第三方 App | 在设备的 App 内更新订阅，只能获取提供相应 AnyTLS 入口的 Fusion 节点。使用节点列表时，按[对应 App 的 DNS 说明](/account/fusion-dns#fusion-dns)操作 |

同名节点在两类客户端中可能使用不同入口。即使端口相同，也不要把一种客户端的协议或地址抄到另一种。网站没有显示可导入的 AnyTLS 配置，不代表专用客户端不能使用该节点。若只有某台设备找不到节点，先[按客户端类型预览筛选结果](/account/node-filters#preview-client)

## 规则、全局与直连

| 模式 | 流量去向 |
| --- | --- |
| 规则 | 按目标匹配分流策略 |
| 全局 | 将被客户端接管的流量交给所选代理 |
| 直连 | 不通过代理节点 |

::: info 全局模式与流量接管是两件事
全局模式不代表系统中的每个应用都已被接管，仍取决于 VPN、TUN 或系统代理是否生效
:::

## 协议、端口与高级选项

优先使用客户端生成的托管配置，避免照抄旧教程中的端口或协议组合。只有节点和客户端都支持的选项才有效；不确定时保留默认值，修改后刷新配置并验证实际连接

需要调整客户端到节点的传输时，查看 [HTTP/3 与智能回退](/account/http3)。保存后须更新客户端订阅；独享 IP 按地址分别设置

## 第一次选节点的步骤


<figure class="guide-figure">
  <a href="/illustrations/account-nodes-zh.svg?v=20261102-3" target="_blank" rel="noopener" aria-label="oixCloud · 在节点列表查看具体节点">
    <img src="/illustrations/account-nodes-zh.svg?v=20261102-3" alt="oixCloud · 在节点列表查看具体节点" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

1. 在 [节点列表](https://oixcloud.com/user/node) 核对账户可用节点、地区、线路和倍率
2. 更新客户端的托管配置；节点不在列表时先查 [筛选条件](/account/node-filters#missing-nodes)，不要把没有显示直接当成故障
3. 选择一条符合用途的节点，先测试同一个目标网站或应用
4. 延迟正常但业务失败时，在连接记录确认流量确实经它出站，再换同地区另一节点作对照

需要特定流媒体地区时查看 [流媒体设置](/account/streaming)；需要自动切换时使用客户端的策略组。每次只改一个变量，便于区分本地接管、路由、节点和目标服务的问题

## 支持节点的独立 IPv6 {#dedicated-ipv6}

在 [流量路由总览](https://oixcloud.com/user/route) 的「账户通用设置」里查看「独立 IPv6」及支持节点列表，按需开启。仅列出的支持节点会使用为账户分配的独立 IPv6 出口，其他节点不受影响；没有可用支持节点时不显示此设置

保存后等待节点同步，以新连接验证目标服务看到的出口。这里控制服务端节点的出口，与本机是否接管 IPv6、是否请求 AAAA 记录及连接节点使用的地址族不同，不能用客户端的一个 IPv6 开关代替核对

若希望目标网站只看到 IPv4 出口，使用 [IPv4 Only](/account/unlock#ipv4-only)；该限制在所选支持节点上优先生效，独立 IPv6 设置本身会保留

## 查看服务状态 {#service-status}

登录后打开 [服务状态](https://oixcloud.com/status)，按当前账户可见的节点范围查看状态与更新时间。页面会自动刷新，刷新失败时会提示并稍后重试；节点状态不等于从你当前网络到目标服务的连接测试

若状态正常但仍无法访问，在客户端更新配置后用同一目标做对照，并按 [故障排查](/help/troubleshooting) 提交节点名称、时间与具体错误
