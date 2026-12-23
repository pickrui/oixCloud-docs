---
description: "严格 DNS、分流解析与三个独立 IPv6 设置的操作和验证"
---

# DNS 与 IPv6

适用于提供这些设置的 oixFlow iPhone / iPad 版本；Apple TV 的界面单独见 [电视端教程](/oixflow/apple-tv)。缺少下述开关时先核对客户端版本

<span id="configure-dns"></span>

## 先看当前生效来源

1. 打开「设置 → DNS」，查看顶部的「模式」「DNS 服务器」和「来源」。若显示「覆盖来源」，当前网络预设或模块提供了解析器，需要修改那个来源
2. 要改全局设置，在「自定义 DNS」填写当前网络可达的服务器，例如 `https://1.1.1.1/dns-query`。多个地址用逗号分隔，完成输入后离开输入框，核对顶部的实际服务器。需要恢复默认时清空输入框并完成编辑
3. 连接 VPN，打开「活动 → DNS」，输入一个可正常解析的新域名，点「测试 DNS」。查看返回地址，再展开「详情」核对「配置来源」和「DNS 出站」；发生系统 DNS 回退时结果会提示

<figure class="guide-figure">
  <a href="/illustrations/oixflow-dns-test-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="在活动里测试 DNS 并查看查询的配置来源和出站">
    <img src="/illustrations/oixflow-dns-test-zh.svg?v=20261127-5" alt="在活动里测试 DNS 并查看查询的配置来源和出站" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

可填写普通 IP、DoH、DoH3、DoQ、DoT 或 TCP 地址。要为一个域名单独指定解析器，使用下方的 DNS 规则

<span id="dns-泄漏-哪些设置有帮助"></span>

## 严格 DNS {#strict-dns}

希望由 VPN 处理的公共域名不回退到系统 DNS 时：

1. 先连接 VPN，在「设置 → DNS」开启「严格 DNS」
2. 核对顶部实际服务器和来源。未配置时采用默认 Cloudflare DoH；自定义服务器中只有加密 DNS 可用于公共查询，走代理的查询要求 `https://` DoH
3. 严格 DNS 会跳过基于 IP 的分流解析，并关闭系统 DNS 回退。这两个单独的开关在关闭严格 DNS 后才会显示
4. 重新建立目标连接，在 [请求与 DNS 检查](/oixflow/diagnostics) 查看解析与出口。公共查询失败时先检查有效服务器、代理和规则，不要把超时误认为账户 Token 失效

严格 DNS 会跳过基于 IP 的分流预解析，域名规则和最终路由仍生效，因此可能改变依赖 IP / GeoIP / ASN 判断的路由结果。关闭严格模式后，上述两个开关恢复各自保存的选择

此模式仅约束 VPN 接管的 DNS。局域网名称、代理节点的启动解析使用各自路径，应用自带 DoH/DoT、被排除的流量以及没有进入 VPN 的请求不由这个开关统一控制。VPN 捕获的公共 TCP/53 查询会被拒绝，不自动放行明文备用查询

## 两个独立的兼容选项

| 设置 | 实际作用 |
| --- | --- |
| 跳过分流 DNS 解析 | 减少为 IP 类规则而执行的本地解析；直连和 DNS 例外仍可能解析，不等于全部 DNS 经代理 |
| 允许回退系统 DNS | 自定义服务器无法回答时允许系统解析器接手；有效的不存在答复不会触发回退，严格模式始终禁止此回退 |

加密只保护到解析器这一段，并不自动选择代理出口。普通模式下，不能仅靠换成一个 `https://` 地址就认定没有本地 DNS 查询

## 为特定域名添加 DNS 规则

<figure class="guide-figure">
  <a href="/illustrations/oixflow-dns-zh.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · 添加分流 DNS 规则">
    <img src="/illustrations/oixflow-dns-zh.svg?v=20261123-1" alt="oixFlow · 添加分流 DNS 规则" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 进入「设置 → DNS → 新增 DNS 规则」
2. 选择精确、后缀或通配匹配，填写域名，例如自有内网的 `corp.example.com`
3. 按需要选择地址、别名、分流 DNS 或「返回真实 IP」，填写实际可达的服务器或地址
4. 保存并排序，从上到下第一个匹配项生效；重新请求目标，核对解析结果及到目标的路由

图中的 `192.0.2.53` 仅为文档地址，不能直接使用。内部域名交给公司 DNS 前，先确认公司网络和路由可达；获得正确地址不等于已经能连接

## 批量导入主机映射或真实 IP 例外 {#batch-import}

- 已知主机地址时，打开「设置 → DNS → 主机映射 → 导入主机映射」，每行填写一组，例如 `printer.example.com = 192.0.2.1` 或 `192.0.2.2 nas.example.com`。请换成实际主机和地址
- 要让某些域名返回真实地址，打开「设置 → DNS → 真实 IP 例外 → 导入域名后缀」，每行只写一个后缀。`example.com` 同时覆盖根域名及其所有子域名，不要误填范围过大的后缀

核对预览中的行号、重复项和错误，处理重复项和无效行，等「保存」可用后点它完成导入。回到对应列表检查条目，在「活动 → DNS」重新测试。返回真实 IP 本身不会指定直连

<figure class="guide-figure">
  <a href="/illustrations/oixflow-hosts-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="逐行核对主机映射预览">
    <img src="/illustrations/oixflow-hosts-zh.svg?v=20261223-3" alt="逐行核对主机映射预览" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 分开检查三个 IPv6 设置 {#ipv6-controls}

| 位置 | 控制范围 |
| --- | --- |
| 设置 → IPv6 → 自动 IPv6 / 应用 IPv6 流量 | VPN 是否接管应用 IPv6，顶部显示当前实际状态和来源；关闭自动后才能手动选择 |
| 设置 → DNS → IPv6 DNS 解析 | 本地域名解析是否请求 IPv6 地址，不会开启 VPN IPv6 接口，也不限制远端解析或直接填写的 IPv6 地址 |
| 设置 → IPv6 → 节点连接 → 服务器 IP 版本 | 连接代理服务器域名时的默认地址族；节点菜单或编辑器可单独覆盖，修改对新连接生效 |

网络预设可以覆盖全局 IPv6 设置。「隐藏 VPN 图标」或反射中的「本机工具兼容」也可能使 IPv6 绕过 VPN，先看顶部实际状态。关闭 IPv6 DNS 解析不等于关闭系统 IPv6，也不保证 IPv6 流量已被接管

## 只调整网站看到的出口地址 {#ipv4-only}

如果只希望目标网站看到 IPv4，使用网站上的 [IPv4 Only](/account/unlock#ipv4-only)。它限制所选支持节点连接目标的地址族，与上面的本机 IPv6 接管、DNS 查询及连接节点的地址族分别生效；不会关闭设备或中间链路的 IPv6，也不覆盖绕过该节点的直连流量

## 验证与排查

- 用随机新域名测试，避免缓存遮蔽路径；DNS 测试显示解析器，国家或 IP 与代理节点不同不能单独证明泄漏
- 分别核对 IPv4、IPv6、当前节点、DNS 来源、网络预设和模块；切换 Wi-Fi / 蜂窝或重连后再测
- 应用自带安全 DNS、系统 DNS 描述文件和其他 VPN 需单独检查；端口 53 检查不能覆盖所有加密 DNS
- 「包含所有网络」影响系统流量接管，不能替代 DNS 出站策略；启用前阅读界面中的兼容性和更新提示
- 只有个别域名失败时，检查对应 DNS 规则与局域网/Tailscale 路径；严格模式下公共域名全部失败时，优先核对可用的 HTTPS DNS 和代理

需要验证物理网络上的查询时，可在自己的路由器或网络抓包。一次网页 DNS 测试通过不代表所有应用或断线期间都受保护
