# OpenClash 流量接管与 DNS {#openclash-network}

## 切换代理模式或启用 TUN {#capture-mode}

<figure class="guide-figure">
  <a href="/illustrations/openclash-modes-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="OpenClash 运行状态里的代理模式、DNS 模式和 TUN">
    <img src="/illustrations/openclash-modes-zh.svg?v=20261127-5" alt="OpenClash 运行状态里的代理模式、DNS 模式和 TUN" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 在 LuCI 打开「服务 → OpenClash → 运行状态」。要按网站分流，在「代理模式」点「规则」；要把进入内核的普通连接交给全局组，点「全局」；需要临时直连时点「直连」
2. 需要路由器用虚拟网卡接管时，在同页「运行模式」选择「TUN」，等待服务恢复运行。这里的 Fake-IP / Redir-Host 决定 DNS 返回地址的方式，可以保留原选择
3. 用以这台路由器为网关、已纳入访问控制的设备重新访问一个网站。在控制面板「连接」按域名或设备 IP 找到这条新连接，核对出口。若看不到，检查[端口范围](/other/openclash-connect#common-ports)和绕过设置

## 指定哪些局域网设备经过代理 {#devices}

1. 先记录测试设备当前 IP 和 MAC。到「插件设置 → 黑白名单 → 局域网访问控制模式」。要让少数设备直连，选「黑名单模式」，填入不走代理的设备。只想代理少数设备时，先准备好完整名单，再选「白名单模式」并添加要代理的设备
2. 使用 Fake-IP 时，直连设备的 DNS 必须绕过内核，被接管设备的 DNS 要经过内核。缺少 IP 列表时检查 DNS 劫持方式，按页面提示使用防火墙转发
3. 保存应用后，分别用一台列入和一台未列入的设备发起新连接，在面板按来源 IP 检查。若 IP 会变化，可在路由器固定租约。设备使用私有 MAC 时以当前 Wi-Fi 的地址为准

<figure class="guide-figure">
  <a href="/illustrations/openclash-devices-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="只让白名单中的局域网设备进入代理">
    <img src="/illustrations/openclash-devices-zh.svg?v=20261223-3" alt="只让白名单中的局域网设备进入代理" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 解析到 198.18.x.x，Ping 不通怎么办？ {#fake-ip}

在「运行状态」查看是否使用 Fake-IP。默认范围内的 `198.18.x.x` 可以是内核分配的虚拟地址，Ping 失败无法说明 DNS 是否正常

在同一台局域网设备上用**原域名**打开网站，再在控制面板「连接」查域名、来源设备和出口。能打开且出口符合预期时，无需修改 DNS。没有记录时，先核对[设备接管范围](#devices)，确认 DNS 查询和后续连接都经过这台路由器

## 设置并验证路由器 DNS {#configure-dns}

<figure class="guide-figure">
  <a href="/illustrations/openclash-dns-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="在覆写设置为普通域名填写 DNS 上游并应用配置">
    <img src="/illustrations/openclash-dns-zh.svg?v=20261127-5" alt="在覆写设置为普通域名填写 DNS 上游并应用配置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 日常使用可保留配置自带的 DNS。在「插件设置 → DNS 设置 → 本地 DNS 劫持」查看局域网 DNS 如何转给 OpenClash，按当前网络使用 Dnsmasq 转发或防火墙转发
2. 要更换解析器，打开「覆写设置 → DNS 设置」，勾选「自定义上游 DNS 服务器」。在下方的服务器表添加或编辑 `nameserver` 项，填写可达解析器的地址、协议和端口，启用该行，点「应用配置」
3. 等服务恢复，在「配置管理」打开当前配置的「⋯」菜单，选择「下载运行配置」，核对 `dns.nameserver`。在局域网设备上运行 `nslookup example.com 路由器的局域网IP`，将最后一项换成实际地址，确认收到应答。要验证上游确实收到某次查询，可使用能查看查询记录的解析器和未缓存的新域名
