# oixClash 流量接管、DNS 与节点选择 {#oixclash-network}

OpenWrt 与梅林默认都是标准模式，只接管主网设备的 IPv4 流量。想代理 IPv6 或加入访客网，请看 [TUN 设置](#tun)；只想阻止 WebRTC 探测公网地址，请看 [WebRTC 防泄漏](#webrtc)

让指定服务器直连，请用[绕过目标 IP 或端口](/other/oixclash-bypass)。给内网域名单独指定解析器或返回真实 IP，请用[覆写 DNS 和 Hosts](/other/oixclash-overrides#dns)

## 切换模式并验证设备接管 {#capture-mode}

「代理模式」决定进入内核的请求如何分流，「接管方式」决定哪些流量进入内核。日常按网站分流时选「规则」。即使选「全局」，也不会接管被排除的设备

- **OpenWrt**：在[运行状态](/other/oixclash-openwrt#network)选择代理模式，保存并应用
- **梅林**：在「运行」打开「开启」，等服务恢复。从「运行 → 主策略 → 切换节点」进入 MetaCubeXD，在「配置 → 核心配置 → 运行模式」选「规则」「全局」或「直连」

在接管范围内的设备上重新访问网站，到[实时连接](/other/oixclash#connections)按设备 IP 或域名核对出口。若找不到请求，先检查设备策略和默认网关。设置路由器接管不需要再给每台设备配置系统代理，也不要在 MetaCubeXD 另开 TUN

梅林和 OpenWrt 都默认开启[大陆 IP 直连](/other/oixclash-bypass#mainland)。命中清单的真实地址会绕过内核，即使开启全局模式也会直连。标准模式和 IPv4 TUN 只检查 IPv4，双栈 TUN 同时检查 IPv4 和 IPv6

### 阻止 IPv6 绕过 {#ipv6-bypass}

标准模式和「TUN · IPv4」不会代理 IPv6。防绕过默认关闭，不能与双栈接管同时使用。**开启后，受影响的设备无法访问仅提供 IPv6 的外部服务**。按 MAC 设置的直连设备不受影响。IPv6 规则不能按设备的 IPv4 地址区分，需单独指定设备时使用 MAC

OpenWrt 在「设备管理」勾选「IPv6 防绕过」，梅林在「高级设置」勾选「阻止 IPv6 绕过」，点「保存并应用」。检查运行状态是否提示规则未生效，再让设备断开网络并重连，用新连接验证 IPv4 接管。这项设置阻止外部 IPv6 连接，不会改为代理 IPv6

## 启用 TUN、IPv6 双栈和访客网 {#tun}

先[检查插件和内核版本](/other/oixclash#updates)，确认主网能正常使用。**切换接管方式会重启内核并中断连接**，先备份设置，在主网设备上操作

- **标准模式**：只接管主网 IPv4 TCP 和 DNS，UDP 可选
- **TUN · IPv4**：接管主网和选定访客网的 IPv4 TCP、UDP 和 DNS
- **双栈**：在上述范围增加 IPv6 TCP、UDP 和 DNS。OpenWrt 选「TUN · 双栈」，梅林选「TUN · IPv4 + IPv6」

TUN 需要可用的 `/dev/net/tun`、完整的 iproute2（OpenWrt 为 `ip-full`）、IPv4 转发、策略路由及相应防火墙组件。它会自动开启 UDP 转发，不要求标准模式的 TPROXY。双栈还需 IPv6 转发、默认路由、各受管接口的有效 IPv6 地址和 IPv6 防火墙及 NAT。插件不会自动安装这些依赖

1. **OpenWrt** 打开「服务 → oixClash → 高级接管 → 接管方式」；**梅林** 展开「高级设置 → 接管方式」。选择双栈前，先把代理和直连列表里的设备 IPv4 地址改为 MAC 地址，关闭 IPv6 防绕过
2. 只用主网就留空「访客网接口」。**只添加固件已允许上网、且已设置好隔离的网络**。填最多 3 个已启用、各有独立私网 IPv4 地址的网桥或 VLAN 设备名，空格分隔，如 OpenWrt 的 `br-guest br-iot` 或梅林的 `br1 br2`。不要填 Wi-Fi 名称、逻辑网络名、上行接口或桥成员
3. 点「保存并应用」。OpenWrt 变更 TUN 或访客网时，确认试运行会启用服务；梅林需要同时打开「开启」。检查运行状态，再从主网和选中的访客网各测试一次，双栈还要单独测试 IPv6。确认访客仍无法访问受保护的内网资源

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-tun-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="在 OpenWrt 设置双栈和访客网接口">
    <img src="/illustrations/oixclash-openwrt-tun-zh.svg?v=20261223-4" alt="在 OpenWrt 设置双栈和访客网接口" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

访客网和主网共用设备策略。插件不创建访客网，也不接管路由器自身或未选网络。选中的流量由内核发出，原有的上网限制、家长控制和多 WAN 策略需要重新验证。两端切换到 TUN 后仍沿用大陆 IP 直连设置

两端都要核对[常用端口和 QUIC 设置](/other/oixclash-lan#ports)。当流量嗅探设为自动时，OpenWrt 在启动时检查内存与负载，资源紧张时可能关闭嗅探，影响域名分流

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-tun-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="在梅林设置双栈和访客网接口">
    <img src="/illustrations/oixclash-merlin-tun-zh.svg?v=20261223-1" alt="在梅林设置双栈和访客网接口" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 应用失败或想退回标准模式 {#tun-recovery}

- 条件不足会拒绝应用并保留原设置；试运行失败会撤销新设置并尝试恢复原服务。先检查旧服务是否已恢复，不要反复应用
- OpenWrt 点「检查 TUN 接管」，异常时按已保存设置重新连接。梅林点「重建接管规则」，发现 TUN 规则异常时会重启服务
- 退出时选「标准模式」，重新核对 UDP 开关再保存。OpenWrt 若缺少标准模式的 UDP 组件，改回 Redir-Host 并关闭 UDP 转发。接管方式和访客接口不随备份迁移，换机后重新选择

## WebRTC 防泄漏 {#webrtc}

此功能默认关闭。**不能识别 STUN 时，兼容模式会限制相应协议栈的公网 UDP，可能影响游戏、通话和 QUIC**。如需恢复，请关闭此开关并保存

1. 确认浏览器所在设备由插件代理。把代理和直连名单中的单台设备改用 MAC 地址标识
2. OpenWrt 在「设备管理」、梅林在「高级设置」打开「WebRTC 防泄漏」，点「保存并应用」。查看运行状态，区分正在拦截公网 UDP STUN 请求、兼容模式与未生效提示
3. 结束现有通话，重开浏览器，再运行 WebRTC Leak Test。若网页本身仍显示宽带出口，另查分流规则和 IPv6 接管

它不会关闭浏览器 WebRTC 或隐藏本机接口地址。直连设备、路由器自身以及服务停止后的流量不受保护

## 在这台路由器设置 DNS {#configure-dns}

OpenWrt 请按 [LuCI 的 DNS 设置](/other/oixclash-openwrt#network)操作。以下步骤适用于梅林

<figure class="guide-figure">
  <a href="/illustrations/oixclash-dns-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Merlin 路由器的自定义直连 DNS、代理 DNS 与保存按钮">
    <img src="/illustrations/oixclash-dns-zh.svg?v=20261127-5" alt="Merlin 路由器的自定义直连 DNS、代理 DNS 与保存按钮" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 打开 oixClash 的「高级设置 → DNS 设置 → 展开 DNS 设置」。要沿用订阅的解析器，保持「使用自定义 DNS」未勾选；要在本机覆盖，勾选这一项
2. 「直连 DNS」可填 IPv4 地址（可带端口）或 HTTPS 地址；「代理 DNS」填 HTTPS 地址，由 `Proxy` 组发送，无需手加 `#Proxy`。每栏可填 1 至 4 个地址，用英文逗号分隔
3. 点「保存并应用」，等状态恢复后点「自检」。选择接管范围内的设备，以路由器为 DNS 解析一个新域名。想验证具体上游时，使用能查看查询记录的解析器核对该域名。「面板下发的 DNS」一直显示订阅原值
4. 要恢复面板设置，取消勾选「使用自定义 DNS」再保存。原来输入的地址会保留，方便以后再用

### DNS 返回虚拟 IP 或解析超时怎么办？ {#dns-bypass}

[大陆 IP 直连](/other/oixclash-bypass#mainland)和[自定义绕过](/other/oixclash-bypass#manual)只匹配真实目标地址。使用 Fake-IP 时，设备连接虚拟地址，由内核处理。过滤后返回的真实地址才会参与网段匹配

开启大陆 IP 直连时，梅林默认会给部分 Google Play 商店域名返回虚拟地址。OpenWrt 在「规则」或「全局」模式下，即使选择 Redir-Host 也有这个例外。这样可以让内核处理下载连接，避免因解析到大陆 CDN 地址而提前直连

- **Play 商店下载卡住**时，先确认设备使用路由器 DNS，检查私人 DNS 和自定义过滤是否改变了解析结果。关闭商店应用，重连 Wi-Fi 后重试
- **多个网站解析超时**时，先[检查内核版本](/other/oixclash#updates)。`alpha-oix-7c9e463` 改进了上游不可用或 IPv4、IPv6 查询响应速度相差较大时的恢复机制。在[网络检测](/other/oixclash#checks)中选一个预设网站，点「DNS」查看内核解析结果，再用设备打开该网站对比。若使用自定义 DNS，先记下设置，临时关闭并保存，复测后恢复原设置

### 让直连域名返回 IPv6 地址 {#ipv6-dns}

只想用 IPv6 直连 NAS，可以在标准模式下开启「IPv6 解析分流」，无需切到双栈 TUN。此功能从 v0.0.53 起提供，默认关闭，需要配套内核。它只影响 oixClash 接管的 DNS 查询，代理 IPv6 流量仍需[双栈 TUN](#tun)

1. 选择规则模式，在[覆写模块](/other/oixclash-overrides#rules)的 `+rules` 列表或对应来源的规则中加入 `DOMAIN,nas.example.com,DIRECT`，换成 NAS 的实际域名，确保前面的规则不会先命中
2. OpenWrt 在「设备管理」开启「IPv6 解析分流」。梅林在「高级设置 → DNS 设置 → 展开 DNS 设置」勾选「仅直连域名解析 IPv6」。确认其他草稿后点「保存并应用」
3. 在受接管设备上重连网络或清除 DNS 缓存，用路由器 DNS 查询 NAS 域名的 AAAA 记录。上游有记录时应返回真实 IPv6 地址。再测试一个命中代理规则的域名，预期无 AAAA 结果。拒绝的域名也不返回 IPv6 地址，IPv4 解析方式不变

公网 IPv6 直连还需要可用的 IPv6 网络。**关闭[防绕过](#ipv6-bypass)会允许设备直接访问外部 IPv6 地址**，仅在接受这一影响时关闭。若解析与预期不同，先检查代理模式、策略组选择和设备是否另用其他 DNS。按协议分流时，TCP 和 UDP 都直连才返回 IPv6 地址

### OpenWrt 追加 Fake-IP 过滤域名 {#fake-ip-filter}

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-dns-filter-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在 OpenWrt 选择 Fake-IP，区分 IPv6 解析分流和域名过滤">
    <img src="/illustrations/oixclash-openwrt-dns-filter-zh.svg?v=20261223-2" alt="在 OpenWrt 选择 Fake-IP，区分 IPv6 解析分流和域名过滤" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 打开「设备管理 → DNS 模式」，选 `Fake-IP`。标准模式先按[防火墙类型](/other/oixclash-openwrt#firewall)装好相关组件并开启 UDP 转发
2. 在「Fake-IP 过滤」每行写一个域名，最多 2048 个字符。`nas.example.com` 只匹配这个域名，`+.example.org` 同时匹配本域和所有子域。点「保存并应用」
3. 重连设备后重新解析，命中项应返回真实地址。**过滤只改变解析结果**。真实地址命中绕过列表时直连，进入内核的连接再按代理模式处理。清空手填内容仍保留内置列表，切回 Redir-Host 会保留手填内容并暂停使用。本机备份会保存这份列表

若页面还显示「流量嗅探」，通常保留「自动」。启动时资源紧张可能减少嗅探，影响依赖域名的规则。先检查设备是否使用路由器 DNS，再按需调整并用新连接验证

## 选择节点、策略组或中继入口 {#routing}

两端都可以在[网络工具 → 节点与策略](/other/oixclash#tools)直接切换手动组，不必打开控制面板。以下是梅林通过 MetaCubeXD 操作的方法

<figure class="guide-figure">
  <a href="/illustrations/metacubexd-groups-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="在 oixClash 打开的 MetaCubeXD 面板里选择节点">
    <img src="/illustrations/metacubexd-groups-zh.svg?v=20261127-5" alt="在 oixClash 打开的 MetaCubeXD 面板里选择节点" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在软件中心打开 oixClash，找到「运行 → 主策略」，点「切换节点」。在 MetaCubeXD 的「代理」中展开目标网站使用的手动选择组，点需要的节点。选中子组时，再打开子组选择成员
2. 想让一个网站走指定组，按下面的[账号自定义规则](/other/oixclash-rules#routing-rules)把域名指向该组。用局域网设备重新访问，在控制面板的「连接」查看命中规则和出口
3. 插件的节点切换页只负责选用已有出口。要让托管流量经过多跳，有相应权限的账户可在网站配置[内部中继](/account/relay#内部中继)，然后在路由器的手动选择组选中这条路径的**入口节点**
