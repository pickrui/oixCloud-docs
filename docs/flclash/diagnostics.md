---
description: "运行网络自检、核对请求并查看 FlClash for oixCloud 日志"
---

# 网络自检与连接记录

## Windows / macOS 网络自检

<figure class="guide-figure">
  <a href="/illustrations/flclash-diagnostics-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 运行网络自检">
    <img src="/illustrations/flclash-diagnostics-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 运行网络自检" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 保持出现问题时的配置与网络环境
2. 进入「工具 → 网络自检」，点「开始自检」
3. 先看失败和需要关注项，再按具体建议操作
4. 每次修复后重新检查，并复测原来的应用

自检会检查当前配置、内核响应、本地代理、系统代理、虚拟网卡、DNS、UDP 连通性与少量 HTTPS 访问。通过并不代表所有节点、UDP、IPv6 或全部应用都正常

## 如何理解结果

| 结果 | 后续操作 |
| --- | --- |
| 没有流量接管 | 开启系统代理或 TUN，或配置目标应用的独立代理 |
| 本地端口失败 | 检查内核是否运行、端口是否被占用 |
| 系统代理不一致 | [对照本地代理和系统设置](#system-proxy) |
| TUN 路由不符 | 核对管理员授权、其他 VPN 与路由 |
| 系统路径正常、代理失败 | 优先查看节点、规则与内核 DNS |

“系统网络路径”仍可能经过 TUN，不一定是物理直连。诊断取消或配置发生变化时，结果可能不完整

### 操作系统报告代理未开启 {#system-proxy}

1. 保持连接，在「工具 → 网络自检」分别看「本地代理入口」和「通过本地代理访问」。前者失败先查混合端口和内核。后者失败先查节点、分流和 [DNS](#dns-checks)。两项都通过，说明自检可以直接使用本机代理，浏览器是否采用它还要看系统设置
2. 在「系统代理设置 → 排查与手动设置」查看本机地址和当前混合端口。对照[正在用的网络服务](/flclash/capture#桌面系统代理)。如需手动设置，先记录原值并保留例外列表。Windows 分开填写地址和端口，地址不加 `http://`。macOS 的网页代理和安全网页代理都要核对
3. 若手动设置后已经能用，保留现有设置。**Mac 上「重新设置系统代理」可能改动多个网络服务的代理和忽略列表，并关闭自动代理发现和自动配置**。有受管设置时请先联系管理员
4. 重新自检，用浏览器访问原网站。若设置始终没变或稍后被改回，记下使用的是 Wi-Fi 还是以太网，以及设置何时变化，附上[对应时段的脱敏日志](#other-platforms-and-routing)。手动设置后请留意[退出后的联网情况](/flclash/capture#offline-after-exit)

### 系统 DNS 正常，内核 DNS 或 oix DNS 却超时 {#dns-checks}

`0/2`、`0/3` 表示本次该组抽查没有通过。系统 DNS 和内核 DNS 检查公共域名，oix DNS 最多抽查三个托管节点域名，不一定抽到当前节点。若只看到 `context canceled`，先[核对查询有没有影响实际访问](/flclash/dns#inspect)

1. 在「仪表盘」确认连接已启动。用系统代理访问网页时，检查「系统代理」是否已开启。先打开原来失败的网站，区分网页无法访问和仅延迟测试失败
2. **内核 DNS 失败**时，查看当前配置的 DNS 覆写。**oix DNS 失败**时，核对系统时间和「关于」中的完整版本号，在「oixCloud」刷新节点后重新连接。无需重置订阅地址
3. 若系统路径正常但通过本地代理访问失败，保留配置、节点和目标网站，换一个可用网络（例如手机热点）复测。先比较两次自检和实际访问结果，无需先改系统 DNS
4. 仍失败时，请提供测试时间和时区、网络运营商、节点名及失败项原文。截图遮住账号、设备地址和订阅链接，避免上传完整访问记录

### UDP 自检通过，语音通话仍卡顿 {#voice}

「UDP 连通性」通过只说明按当前规则至少有一次 STUN 测试收到了响应。它不能衡量通话期间的持续丢包和延迟波动

通话时到[请求 → 连接](#other-platforms-and-routing)按应用或 UDP 筛选，核对实际出口。只开系统代理时，应用的 UDP 流量可能没有进入客户端。没有对应记录时，先查[虚拟网卡的接管范围](/flclash/capture#tun)。已有记录时，保持节点不变，换网络对比同一应用的通话质量

## 各平台如何查看域名、命中规则和出口？ {#other-platforms-and-routing}

<span id="其他平台与规则排查"></span>

桌面侧栏点「请求」。手机或窄屏先看底栏，没有「请求」时从「工具 → 更多 → 请求」进入。v0.9.5 起，「最近请求」和「运行中」合并为「连接」，DNS 查询也在这一页

1. 重新访问目标网站，在「连接」选「全部」「活动」或「失败」，按域名搜索。还可按应用、出口、规则、协议或 IP 缩小范围
2. 点新记录，检查命中规则、出口和时间线。失败时查看原因，按需从菜单点「复制摘要」
3. 检查解析时切到 [DNS](/flclash/dns#inspect)。列表只保留最近 2,000 条连接和 3,000 次 DNS 查询，复现后及时查看

例如刚访问的网站命中视频策略组，出口显示该组当前选择的节点，且网页加载成功，说明这次访问走了预期线路。[其他结果怎么判断？](/start/verify-connection#connected)

<figure class="guide-figure">
  <a href="/illustrations/flclash-connections-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="按域名查找连接的命中规则和出口">
    <img src="/illustrations/flclash-connections-zh.svg?v=20261223-1" alt="按域名查找连接的命中规则和出口" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

需要日志时，先在「工具 → 常规 → 日志与诊断」开启「日志捕获」，再复现问题，到「工具 → 更多 → 日志」查看。手机上点一条日志可查看时间、级别和完整消息

发送摘要、日志或诊断报告前，遮住账户资料、订阅地址和令牌。通过[服务单](/help/support)提供版本、时间、网络类型和复现步骤

可收藏常用筛选、反选结果或关注应用。按目标和原因检查近期失败项，展开日志中折叠的相同警告。要验证另一条路线，可以从[连接详情临时分流](/flclash/routing-tools#temporary)。比较解析器请用 [DNS 诊断](/flclash/dns#diagnose)

## 查看本机流量和保存历史 {#usage}

1. 连接后进「工具 → 流量统计」，按应用、域名、节点、策略组或网络查看用量。「网络」指当时的联网环境。统计包含直连与代理流量，不能直接与[套餐计费](/account/traffic)对账
2. v0.9.5 正式版在「显示 → 流量历史」开启「保存流量总量」，默认关闭。只在本机保存上下行总量，按小时保留 7 天、按日 90 天、按月 12 个月，日和月按 UTC 统计
3. **关闭保存并确认会删除已有历史**。「清除数据」清理历史，当前计数仍保留。要暂停记录并保留历史，先看[测试版的独立开关](/flclash/beta#trust)

<figure class="guide-figure">
  <a href="/illustrations/flclash-usage-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="区分当前流量和本地历史总量">
    <img src="/illustrations/flclash-usage-zh.svg?v=20261223-3" alt="区分当前流量和本地历史总量" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

还可在仪表盘添加应用流量排行、节点质量或清零前流量卡片，快速查看摘要

## 按结果进入修复入口

当前 Windows / macOS 版本可从自检结果复制本地代理地址，并按问题进入端口、DNS 或虚拟网卡设置，也提供手动配置系统代理的引导。先阅读该项检查的说明，完成一次修改后返回重新自检，再复测原应用

复制的是当前本机监听地址；它不是订阅地址，也不意味着同一局域网的其他设备可以直接使用。若更改端口，手动填写过代理地址的软件也要更新

## 连接记录没有进程名称

先检查目标流量是否进入客户端、当前配置是否应用，以及是否需要进程类规则。当前版本可按规则需要才查找进程，普通连接没有进程名并不一定异常；设置位置与判断方法见 [查找进程](/flclash/rules#process-lookup)
