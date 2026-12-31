# 筛选节点与恢复默认

找不到节点？先核对网站和客户端。要改变列表，请先确认[这台设备使用的订阅](/account/subscriptions#add-url)，再调整筛选

## 网站有节点，客户端却找不到 {#missing-nodes}

1. 在[节点列表](https://oixcloud.com/user/node)按线路分类查找。找不到高级或旗舰节点时，分别打开 [Fusion (Advanced)](https://oixcloud.com/user/node?node_level=Fusion_Advanced) 和 [Fusion (Premium)](https://oixcloud.com/user/node?node_level=Fusion_Premium)。卡片名称可能省略档位后缀。若整档缺失，先核对当前套餐的线路权限，团队成员还需请所有者核对分配的权限
2. 打开**这台设备实际使用的订阅**。在网站[按客户端类型预览](#preview-client)，核对线路、地区和名称条件，检查该节点是否被保留。使用默认智能订阅时，在下方「空筛选与恢复默认」查看套餐的默认线路
3. 在 oixFlow（iPhone / iPad）或 FlClash for oixCloud 的「oixCloud」账户页点「刷新节点」。旧版 FlClash for oixCloud 分开显示「刷新」和「同步」时，选「同步」。普通订阅客户端则更新已导入的地址，并选中更新后的配置
4. 回到客户端节点列表搜索同一名称。仍然缺少时，记录客户端版本、订阅格式以及节点是否出现在预览中，提交服务单时隐藏完整订阅地址

普通第三方订阅支持有权限且格式兼容的 **Edge、Home ISP 和独享 IP**。Surge Mac 和 iPhone、iPad、Apple TV 上的兼容第三方 App 还可获取部分 Fusion 节点。CIA、托管 [IXP](/account/ixp) 和 GIA 请用支持对应线路的专用客户端登录

**只有 Fusion，找不到 Edge？** 套餐含 Fusion 时，兼容的第三方 App 默认优先获取 Fusion。要同时显示 Edge，请在[节点筛选](#preview-client)里将 Edge 和要保留的各档 Fusion 都设为「仅保留」。只选 Edge 会把 Fusion 排除

**同一订阅在 iPhone 有 Fusion，Mac 上却没有？** macOS 的普通订阅目前仅支持 [Surge Mac 直接接入 Fusion](/other/surge-fusion#native-fusion)。Mac 版 Shadowrocket 等其他 App 不会因添加 DNS 模块而获得这些节点。可改用 [FlClash for oixCloud](/flclash/connect#managed-login) 登录

### 在网页按客户端类型预览 {#preview-client}

1. 打开[订阅管理](https://oixcloud.com/user/sub_manage)，找到正在使用的地址，点「编辑 → 节点筛选」
2. 若显示「预览客户端」，按获取节点的方式选择。Surge 直接导入网址选「第三方客户端」，Surge Mac 通过 [oixCloud Helper](/other/helper-surge#apply-helper) 获取节点则选「专用客户端」。专用客户端订阅无需选择。第三方预览汇总多个 App 的结果，**单个 App 可能只收到其中一部分**
3. 将需要的线路分别设为「仅保留」。Fusion、Fusion (Advanced) 和 Fusion (Premium) 要按需逐项选择，想同时使用 Edge 或 Home ISP 也要选中对应线路。核对「预计保留」数量，检查地区和名称条件是否排除了目标节点
4. 点「确认」，在[实际使用的客户端中更新订阅](#apply-filter)，核对目标节点。**所有使用同一地址的设备共用筛选条件**，需要不同筛选时请使用不同地址

<figure class="guide-figure">
  <a href="/illustrations/account-subscription-preview-zh.svg?v=20261215-1" target="_blank" rel="noopener" aria-label="预览第三方客户端的节点并同时保留 Fusion 与 Edge">
    <img src="/illustrations/account-subscription-preview-zh.svg?v=20261215-1" alt="预览第三方客户端的节点并同时保留 Fusion 与 Edge" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>筛选预览示意 · 省略其他字段，节点为虚构示例</figcaption>
</figure>

第三方订阅设置了自定义筛选后，如果更新时没有兼容节点，会提示「筛选后没有适用于此客户端的节点」或返回 HTTP 422，不会忽略条件改发其他节点。可放宽条件，或点「清除筛选」恢复默认线路，点「确认」后在客户端更新。清除筛选也会影响共用此地址的其他设备

## 设置节点筛选


<figure class="guide-figure">
  <a href="/illustrations/oixflow-filter-zh.svg?v=20261127-3" target="_blank" rel="noopener" aria-label="oixFlow · 筛选线路、地区与名称">
    <img src="/illustrations/oixflow-filter-zh.svg?v=20261127-3" alt="oixFlow · 筛选线路、地区与名称" width="1120" height="982" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>oixFlow iPhone / iPad 界面示例 · 其他客户端按对应教程操作</figcaption>
</figure>

1. 在 oixFlow 或 FlClash for oixCloud 打开「oixCloud → 节点筛选」，macOS Helper 打开「节点 → 节点筛选」。路由器的「节点筛选」会打开网站编辑器，也可在[订阅管理](https://oixcloud.com/user/sub_manage)编辑设备实际使用的地址
2. 点线路或地区，在「不筛选 → 仅保留 → 排除」间切换；线路与地区的条件共同作用
3. 需要时填写「名称包含」或「名称排除」，等待预览完成，检查保留数量和目标节点
4. 保存后按下表检查客户端刷新结果，再重新选择可用节点并连接

<span id="apply-filter"></span>

| 客户端 | 保存后如何应用 |
| --- | --- |
| oixFlow | 自动刷新托管节点，检查刷新结果与当前出口 |
| FlClash for oixCloud | 自动刷新账户，同步成功后切换到托管配置。若同步失败，按提示处理后在账户页点「刷新节点」重试 |
| macOS Helper | 自动获取节点并更新映射。按需在控制面板「接入」页重新接入 Surge，也可在首次手动接入后开启自动接入 |
| OpenClash | 从 oixCloud 标签打开「节点筛选」。网站保存后回到同一标签点「更新配置」，核对正在运行的 `oixCloud.yaml` |
| oixClash | 点账号旁的「节点筛选」，网站保存后回插件点「更新节点」。插件未运行时会在下次开启时获取 |
| 普通订阅客户端 | 更新所导入的那条订阅地址，并确认选中了新配置 |

「名称包含」和「名称排除」按**节点原名**匹配，支持不区分大小写的正则表达式，例如 `香港|日本`。预览中的搜索只用于查找，不会改变筛选。保存自定义筛选前，确认所选客户端类型至少保留一个可用节点

图解见 [oixFlow](/oixflow/proxies#更新与筛选) 和 [FlClash for oixCloud](/flclash/profiles#托管订阅选项)

### 更改节点名称语言 {#node-language}

在[订阅管理](https://oixcloud.com/user/sub_manage)的「节点名称语言」选择简体中文或 English，再刷新客户端。这个设置适用于账户的**所有订阅和托管配置**，不随网站或 App 的界面语言切换，也不会改写自定义备注和按原名匹配的筛选条件

## 空筛选与恢复默认

| 地址用途 | 没有自定义条件时 |
| --- | --- |
| 官方客户端的智能订阅 | 按套餐下发智能优选的默认线路：<br>• **含 Fusion 的套餐**：有权限的 Fusion 系列，有 GIA 权限时还包括 GIA（不含独享 IP 和 Home ISP）<br>• **有 CIA／IXP 但无 Fusion 的套餐**：CIA + IXP（不含独享 IP 和 Home ISP）<br>• **仅含 Edge 的套餐**：Edge、允许默认下发的 Home ISP 及账户独享 IP<br>仅当上述默认集合为空时，才回退到有权限且允许默认下发的节点 |
| 普通个人订阅地址 | 默认返回套餐允许、格式兼容且可默认下发的节点。套餐含 Fusion 时，[兼容的第三方客户端](/account/fusion-dns#fusion-dns)默认只获取可用的 Fusion 节点，没有兼容节点时才回退到其他默认线路 |

在 oixFlow、FlClash for oixCloud 或 macOS Helper 中，点「恢复默认」并确认会清空当前筛选草稿。要把已保存的自定义筛选改回智能优选，还需点「保存」并等待托管节点更新

恢复默认不提高套餐权限，也不保证每种订阅格式都支持相同节点。旧教程中的「所有节点」「海外网络环境」「应急模式」已由可视化筛选取代

## 将 Home ISP 加入订阅 {#home-isp}

静态和动态 Home ISP 都按节点控制默认下发。含 CIA、IXP、Fusion 或 GIA 的套餐通常优选自己的线路。若默认线路没有可用节点，回退结果可能包含账户有权使用且已开启默认下发的 Home ISP。要使用其他家宽节点，请手动保留 Home ISP 线路

1. 在网页的「节点筛选」中将 **Home ISP** 设为「仅保留」，其他需要的线路也要一起设为「仅保留」
2. 按需结合地区和名称筛选，等待预览完成，确认目标节点及保留数量
3. 保存并更新客户端订阅，重新选择节点连接；静态与动态家宽均属于 Home ISP，Edge 是另一条线路

仅按地区或名称筛选不会自动加入这类节点。恢复默认后，未默认下发的 Home ISP 会再次从结果中移除。中继与代理链配置步骤见 [Home ISP 使用指南](/account/home-isp)，节点的路由资格见[流量路由限制](/account/home-isp#isp-routing)

## 常见问题

| 现象 | 检查方式 |
| --- | --- |
| 找不到筛选入口 | 团队线路由所有者分配。使用自己的套餐时，请确认客户端支持筛选。Pass Iron 也可以筛选其有权使用的节点 |
| 能预览但保存被拒绝 | 先读错误提示。若提示需要独立地址，[给当前 Token 绑定个人订阅地址](/account/subscriptions#add-url) |
| 保存后仍是旧节点 | 核对设备使用的订阅地址、同步结果，以及使用同一地址的其他设备是否改过筛选 |
| 想保留独享 IP | 在预览中确认它被保留，不要把空筛选理解为官方客户端的全部节点 |
| 修改 URL 的旧地区参数无效 | 官方客户端的智能订阅使用可视化筛选；已启用筛选的普通地址也会忽略旧地区、名称和模式参数 |

精简规则、TCP Fast Open 等请按客户端支持情况[编辑可选项参数](/account/subscriptions#parameters)
