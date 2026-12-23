---
description: 局域网代理、本地认证、按 Wi-Fi 或 Android 网络条件暂停代理
---

# 局域网代理与网络排除

<figure class="guide-figure">
  <a href="/illustrations/flclash-lan-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 找到局域网代理与端口">
    <img src="/illustrations/flclash-lan-zh.svg?v=20261223-4" alt="FlClash for oixCloud · 找到局域网代理与端口" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

## 让其他设备使用本机代理

1. 保持 FlClash for oixCloud 已启动并有可用配置
2. 在「工具 → 常规 → 入站」开启「局域网代理」，到「端口」查看混合端口
3. 查看本机局域网 IP，在另一设备的代理设置中填写该 IP 与混合端口，选择客户端支持的 HTTP 或 SOCKS 协议
4. 允许可信局域网范围内的防火墙访问，再用目标应用验证并查看连接记录

远端设备不能把 `127.0.0.1` 当成本机的地址。开启共享不会自动接管整个家庭网络，需要在使用代理的设备或应用中设置

### 使用本地代理认证

在「工具 → 常规 → 入站」开启「本地代理认证」，再点「账户 / 密码」查看或修改凭据；另一设备的代理设置也要填写相同凭据。这是本地监听的认证，不是 oixCloud 登录密码

启用认证后，客户端不会自动设置系统 HTTP 代理。需要手动代理的应用必须支持填写用户名与密码；本机是否需要 TUN 应按实际接管场景选择，见 [系统代理与虚拟网卡](/flclash/capture)

只在可信网络开放端口，不要通过路由器端口转发暴露到公网；不同网络隔离或防火墙仍可能阻止其他设备连接

### 连接本机网页面板 {#controller}

在 v0.9.5 中，使用托管配置时可到「工具 → 常规 → 入站」为当前配置开启外部控制器。保持仅本机监听，使用页面显示的地址和认证信息连接自己的面板。仅在可信网页面板需要时开启「允许跨域访问」，用完关闭。它控制客户端，不能用作局域网代理端口

## Windows 系统代理的本地主机名

系统代理绕过列表里的 `<local>` 让不含点的主机名（例如 `printer`）直连。需要这些名称也走系统代理时，在 Windows 的绕过列表移除这一项并重新应用设置。macOS 和 Linux 忽略这一项

## 按网络自动选节点 {#scenes}

1. 确认当前配置，在「工具」的「网络」分区打开「网络场景」，点添加。选择手动选择型代理组和节点
2. 选择 Wi-Fi、指定 Wi-Fi（SSID）、蜂窝或以太网。指定 Wi-Fi 时填写准确的名称，读不到时检查系统定位权限
3. 完成选择后自动保存，新规则排在最前。每份配置最多 64 条，同组只用第一条匹配项。把指定 SSID 放在通用 Wi-Fi 前面，切网后查看该组并用新连接验证

<figure class="guide-figure">
  <a href="/illustrations/flclash-scenes-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="让同一手动组在指定 Wi-Fi 使用不同节点">
    <img src="/illustrations/flclash-scenes-zh.svg?v=20261223-3" alt="让同一手动组在指定 Wi-Fi 使用不同节点" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

[手动选节点](/flclash/proxies#choose-outbound)会优先到下次切网。要立即改回自动匹配，在菜单选「恢复场景」。若同时命中暂停代理条件，暂停优先

## 连接指定 Wi-Fi 时暂停

打开「工具 → 常规 → 启动与后台 → 按需运行」，选择「暂停代理的 Wi-Fi」。也可以在工具中搜索「按需运行」

1. 添加准确的 Wi-Fi 名称，连接该网络时暂停代理
2. Android / macOS 若无法识别名称，按界面的定位权限提示授权；无法读取 SSID 时不能依靠名称匹配
3. 离开该 Wi-Fi 后，仅当应用仍处于启动状态时恢复；手动停止应用不会被这个功能自动启动
4. 用加入列表的 Wi-Fi 与未加入的网络各检查一次连接状态，再核对目标应用

同名 Wi-Fi 并不能证明是同一个可信网络，不要把网络名称当作身份认证

## Android：按 IP 或网关暂停代理

当前「按 IP 或网关暂停代理」入口仅在 Android 显示，位于同一「按需运行」页面。它可匹配 Wi-Fi / 以太网的 IPv4、网段或网关，最多 16 条，使用逗号分隔，例如：

```text
192.168.1.0/24,gateway:192.168.1.1
```

填写前换成自己实际网络；这项不接受 IPv6 条件。匹配后暂停转发，离开后按应用运行状态恢复。常用网段会在不同网络重复出现，检查筛选范围，避免误暂停

## 暂停与分流的区别

按网络暂停针对当前网络环境；分流规则针对目标；Android 访问控制针对应用。排查时先确认是否因网络条件暂停，再查看节点、DNS 与规则，避免把预期的暂停当成节点故障
