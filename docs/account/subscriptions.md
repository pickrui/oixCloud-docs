---
description: 选择订阅格式、设置节点筛选、恢复默认并确认多设备的生效范围
---

# 订阅与筛选

收到[团队 Token](/account/team#token)可直接登录支持的客户端，用网站账户加入的成员请[选择团队套餐](/account/team#switch)。第三方 App 请[导入团队订阅](/account/team#import)。以下地址和筛选用于自己的套餐

[复制订阅网址](/start/quick-start#import-subscription) · [新增独立地址](#add-url) · [找不到节点](#missing-nodes) · [预览筛选](#preview-client)

## 先选择接入方式

oixFlow、FlClash for oixCloud、集成账户入口的 OpenClash、Merlin 或 OpenWrt 上的 oixClash 和 oixCloud Helper 可以登录账户获取托管配置。其他兼容客户端在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选中所用的客户端，复制「完整配置」（Shadowrocket 为「通用订阅」），再[导入客户端](/start/quick-start#import-subscription)。[订阅管理](https://oixcloud.com/user/sub_manage)用于管理各地址与筛选，列表中的「复制 Token」只复制订阅 Token

「节点列表」只有节点，要由客户端已有的配置引用，不能当作完整配置直接启动。Access Token 是登录凭据，也不是订阅网址

### 用独立 Access Token 给一台设备单独筛选节点 {#add-url}

适用于支持 Access Token 登录的客户端和个人套餐。**同款客户端用邮箱密码、Google 或旧版 Apple 登录时，即使设备分别登录，修改订阅绑定仍会一起生效**。只想改变一台设备时，请使用仅供这台设备使用的手动 Access Token

1. 打开[订阅管理 → 第三方客户端订阅](https://oixcloud.com/user/sub_manage#personal-subscriptions)，点「新增」。列表为空时显示「新增地址」。达到数量上限时不会显示入口
2. 在「备注」填便于识别的设备名，例如「书房电脑」，不超过 30 个字符，不用保留名 `main`。可选项参数先留空，点「确认」，核对新记录
3. 进入 [Access Token 管理](https://oixcloud.com/user/token)，[新增个人 Token](/account/access-tokens#manual-token)或选用仅这台设备使用的手动 Token，在「订阅配置」选择刚才的备注。保存完整 Token，在目标设备用它登录。不要修改「已登录的客户端」里的绑定
4. 在新地址上[预览并保存筛选](#preview-client)，回到目标设备[刷新节点](#apply-filter)，核对两台设备各自的列表

**「复制 Token」只复制订阅标识**，不能用来登录或直接当订阅网址。普通第三方 App 需要主订阅时，请从[用户中心](https://oixcloud.com/user#subscription-details)复制对应格式的完整网址。删除地址会让旧网址失效并移除筛选，先确认没有其他设备使用

### 格式变更或 Smart 策略组提示 {#format-warning}

- **地址或引用的节点列表格式已变更**：在「订阅地址」的提示中点「编辑主订阅」，或在[订阅管理](https://oixcloud.com/user/sub_manage)打开「主订阅 → 编辑」。检查「可选项参数」和「订阅加密」中的 Age 设置。只移除不再需要的参数。未标记的地址和 oix DNS 模块不受影响
- **完整配置要求支持 Smart 策略组**：若客户端不支持，在主订阅的「可选项参数」中移除 `mihomo` 参数（例如 `mihomo=true`）和对应的分隔符，保留其他设置。如果「节点列表」未标记格式变更，也可在自己的配置中引用它

### 修改第三方订阅的可选项参数 {#parameters}

1. 在「使用 → 订阅管理」找到客户端实际使用的第三方订阅，点「编辑」。专用客户端订阅不显示这个输入框
2. 展开「可选项参数说明」，按客户端选择需要的参数。多个参数用 `&` 连接，例如 `&tfo=true&emoji=false` 表示启用 TCP Fast Open 并隐藏节点名前的国旗。留空使用默认设置。线路、地区和名称请在「节点筛选」设置
3. 保存的同名参数会覆盖网址中的值，并影响共用此地址的设备。核对后点「确认」，在目标 App 更新订阅并检查结果

<figure class="guide-figure">
  <a href="/illustrations/account-parameters-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="编辑第三方订阅的可选项参数">
    <img src="/illustrations/account-parameters-zh.svg?v=20261213-2" alt="编辑第三方订阅的可选项参数" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 第三方客户端的 Fusion DNS 设置 {#fusion-dns}

iPhone / iPad 导入教程　[Surge](/other/surge-ios) · [Shadowrocket](/other/shadowrocket) · [Loon](/other/loon) · [Stash](/other/stash) · [Quantumult X](/other/quantumult-x)

请直接在 [Surge Mac](/other/surge#native-fusion) 或 iPhone、iPad、Apple TV 上的兼容 App 中更新订阅。用浏览器或订阅转换工具获取同一地址，可能缺少[兼容的 Fusion 节点](/account/nodes#fusion-access)。节点已经出现却连不上时，先核对导入方式：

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

### Shadowrocket 启用 oix DNS 模块后的测速设置 {#shadowrocket-connect}

在 Shadowrocket 中启用 **oix DNS 模块**（模块名为 **oixCloud DNS**）后，默认的 **ICMP** 无法批量测速，请先改用 **CONNECT**。未启用该模块时无需更改

1. 打开「设置 → 延迟测试方法」，选择 **CONNECT**。长按首页的「连通性测试」只会临时切换一次
2. 回到首页，点「连通性测试」。可用节点旁会显示以毫秒（ms）为单位的延迟

<figure class="guide-figure">
  <a href="/illustrations/shadowrocket-connect-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="在 Shadowrocket 将延迟测试方法设为 CONNECT">
    <img src="/illustrations/shadowrocket-connect-zh.svg?v=20261223-1" alt="在 Shadowrocket 将延迟测试方法设为 CONNECT" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>模块状态、延迟测试方法和首页分区示意</figcaption>
</figure>

## 网站节点列表能看到的节点，在客户端代理列表里找不到 {#missing-nodes}

1. 在[节点列表](https://oixcloud.com/user/node)按线路分类查找。找不到高级或旗舰节点时，分别打开 [Fusion (Advanced)](https://oixcloud.com/user/node?node_level=Fusion_Advanced) 和 [Fusion (Premium)](https://oixcloud.com/user/node?node_level=Fusion_Premium)。卡片名称可能省略档位后缀。若整档缺失，先核对当前套餐的线路权限，团队成员还需请所有者核对分配的权限
2. 打开**这台设备实际使用的订阅**。在网站[按客户端类型预览](#preview-client)，核对线路、地区和名称条件，检查该节点是否被保留。使用默认智能订阅时，在下方「空筛选与恢复默认」查看套餐的默认线路
3. 在 oixFlow（iPhone / iPad）或 FlClash for oixCloud 的「oixCloud」账户页点「刷新节点」。旧版 FlClash for oixCloud 分开显示「刷新」和「同步」时，选「同步」。普通订阅客户端则更新已导入的地址，并选中更新后的配置
4. 回到客户端节点列表搜索同一名称。仍然缺少时，记录客户端版本、订阅格式以及节点是否出现在预览中，提交服务单时隐藏完整订阅地址

普通第三方订阅支持有权限且格式兼容的 **Edge、Home ISP 和独享 IP**。Surge Mac 和 iPhone、iPad、Apple TV 上的兼容第三方 App 还可获取部分 Fusion 节点。CIA、托管 [IXP](/account/ixp) 和 GIA 请用支持对应线路的专用客户端登录

### 在网页按客户端类型预览 {#preview-client}

1. 打开[订阅管理](https://oixcloud.com/user/sub_manage)，找到正在使用的地址，点「编辑 → 节点筛选」
2. 使用 Surge Mac 等第三方 App 时，在「预览客户端」中选「第三方客户端」。预览汇总各 App 可用的节点，**单个 App 可能只收到其中一部分**。专用客户端订阅无需选择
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
| 普通个人订阅地址 | 默认返回套餐允许、格式兼容且可默认下发的节点。套餐含 Fusion 时，[兼容的第三方客户端](#fusion-dns)默认只获取可用的 Fusion 节点，没有兼容节点时才回退到其他默认线路 |

在 oixFlow、FlClash for oixCloud 或 macOS Helper 中，点「恢复默认」并确认会清空当前筛选草稿。要把已保存的自定义筛选改回智能优选，还需点「保存」并等待托管节点更新

恢复默认不提高套餐权限，也不保证每种订阅格式都支持相同节点。旧教程中的「所有节点」「海外网络环境」「应急模式」已由可视化筛选取代

## 将 Home ISP 加入订阅 {#home-isp}

静态和动态 Home ISP 都按节点控制默认下发。含 CIA、IXP、Fusion 或 GIA 的套餐通常优选自己的线路。若默认线路没有可用节点，回退结果可能包含账户有权使用且已开启默认下发的 Home ISP。要使用其他家宽节点，请手动保留 Home ISP 线路

1. 在网页的「节点筛选」中将 **Home ISP** 设为「仅保留」，其他需要的线路也要一起设为「仅保留」
2. 按需结合地区和名称筛选，等待预览完成，确认目标节点及保留数量
3. 保存并更新客户端订阅，重新选择节点连接；静态与动态家宽均属于 Home ISP，Edge 是另一条线路

仅按地区或名称筛选不会自动加入这类节点。恢复默认后，未默认下发的 Home ISP 会再次从结果中移除。中继与代理链配置步骤见 [Home ISP 使用指南](/account/home-isp)，节点的路由资格见[流量路由限制](/account/home-isp#isp-routing)

## 哪些设备会一起改变？

筛选跟着**订阅地址**走。用邮箱/密码、Google 或历史 Apple 登录的同款官方客户端共用该客户端的绑定地址。手动创建的 Access Token 使用自己的绑定。两台设备只要使用同一条地址，修改筛选后都会在下次刷新时看到变化

- 已绑定个人订阅地址时，保存或恢复默认都会改动那条地址
- 未绑定个人地址时，面板能识别的官方客户端首次保存会自动创建或复用客户端专用地址，主订阅的筛选保留
- 普通第三方工具或脚本使用未绑定的 Access Token 时，可以读取和预览。要保存或恢复默认，先到 [Access Token 管理](https://oixcloud.com/user/token)，把这个 Token 的「订阅配置」设为一条个人订阅地址

### 长期未绑定的订阅什么时候会删除？ {#unlinked-clients}

每日任务首次发现一条专用客户端订阅没有绑定任何客户端登录或有效的 Access Token 时开始计时。折叠和删除从同一天算起，下线时不会立即删除订阅

- **连续未绑定满 60 天**，订阅默认折叠。前往[订阅管理](https://oixcloud.com/user/sub_manage) →「专用客户端订阅」，展开「连续 60 天未绑定的订阅」，可查看节点筛选和最早清理日期
- **连续未绑定满 180 天**，每日任务会删除这条订阅和节点筛选，旧地址失效，筛选无法恢复。主订阅和手动创建的订阅不受影响

要保留订阅，请在最早清理日期前打开 [Access Token 管理](https://oixcloud.com/user/token)，在对应客户端登录或有效 Access Token 的「订阅配置」中选择这条订阅。重新绑定会清空计时，订阅回到展开的列表。**只使用订阅地址或只编辑筛选不会重置计时**

如果订阅已被清理，先核对「订阅配置」。使用「默认主订阅」时，在专用客户端保存筛选会创建或复用该客户端的专用订阅。**已绑定其他地址时，保存会改动那条地址的筛选**，共用它的设备也会受影响

手动「删除」同样会移除筛选并使原地址失效。绑定这条订阅的客户端下次同步时会改用主订阅

## 账号自定义规则 {#account-rules}

网站 [自定义规则](https://oixcloud.com/user/rule) 按账号共用，修改会影响实际使用这份规则的订阅或客户端；节点筛选则按订阅地址保存，可因客户端而不同

如果保存时提示策略组大小写有误，按提示的行号和组名修改。使用自有节点或特定模板的组名时，保存后还要检查目标订阅；生成 Clash 配置时，找不到对应目标的规则会跳过

oixClash 使用这份账号规则，支持的插件版本可直接读取和编辑；网站保存后，在插件点「更新节点」获取，操作步骤见 [oixClash 账号规则](/other/oixclash-rules)。oixFlow App 内添加的本地分流规则仍在 App 中单独管理

清空并保存会删除账号规则，先保留需要的内容。保存成功后，还需确认客户端配置更新成功，并用新连接核对实际命中结果

## 常见问题

| 现象 | 检查方式 |
| --- | --- |
| 找不到筛选入口 | 团队线路由所有者分配。使用自己的套餐时，请确认客户端支持筛选。Pass Iron 也可以筛选其有权使用的节点 |
| 能预览但保存被拒绝 | 先读错误提示。若提示需要独立地址，按上方说明给当前 Token 绑定个人订阅地址 |
| 保存后仍是旧节点 | 核对设备使用的订阅地址、同步结果，以及使用同一地址的其他设备是否改过筛选 |
| 想保留独享 IP | 在预览中确认它被保留，不要把空筛选理解为官方客户端的全部节点 |
| 修改 URL 的旧地区参数无效 | 官方客户端的智能订阅使用可视化筛选；已启用筛选的普通地址也会忽略旧地区、名称和模式参数 |

精简规则、TCP Fast Open 等请按客户端支持情况[编辑可选项参数](#parameters)
