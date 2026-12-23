---
description: "按网络设置预设、共享本机代理并选择隧道兼容选项"
---

# 网络预设、直连与局域网代理

适用于 iPhone / iPad

## 按网络自动应用预设

<figure class="guide-figure">
  <a href="/illustrations/oixflow-networks-zh.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · 为特定网络应用预设">
    <img src="/illustrations/oixflow-networks-zh.svg?v=20261123-1" alt="oixFlow · 为特定网络应用预设" width="1120" height="982" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

打开「设置」，在「网络」分区选择「网络预设」；「网络」是分区标题，无需先进入一个同名页面

1. 添加当前 Wi-Fi、手动填写准确的 Wi-Fi 名称（SSID），或添加蜂窝网络预设
2. 按需要设置模式、兜底路由、路由规则、DNS 与 IPv6；「继承」使用全局设置
3. 保存并连接，在该网络下检查当前生效预设与实际请求
4. 切换到没有对应预设的网络，核对全局设置重新生效

| 设置 | 生效范围 |
| --- | --- |
| 直连模式 | 让流量直连 |
| 兜底路由设为直连 | 只影响未匹配规则的流量；命中规则的请求仍可走代理 |
| 自动连接 | 在对应网络自动启动 VPN；全局「始终开启」优先于此选项 |
| 继承 | 使用对应的全局设置 |

预设可以使用自己的路由规则。修改全局规则后结果不变时，先查看当前预设是否选择了自定义规则

### 用条件匹配多个网络 {#conditions}

在「设置 → 网络预设」的「网络条件」区域点「添加条件」。例如用 `SSID:Office-*` 匹配名称以 `Office-` 开头的 Wi-Fi，或用 `TYPE:WIRED` 匹配有线网络。设置模式、DNS 等并保存。提示预设已存在时直接编辑原项，蜂窝网络请用单独的蜂窝预设

连接时依次检查精确 BSSID、精确 SSID、网关、BSSID 模式、SSID 模式和网络接口。同级取第一条匹配项。若只想更换某组的出口，可改用[网络条件策略组](/oixflow/policies#network-conditions)

### 在受信任的 Wi-Fi 检测网关 {#gateway}

**网关的广播未经身份验证，收到响应后流量会切成直连**。仅在自己信任且运行 Anywhere Gateway 的接入点使用，公共 Wi-Fi 保持关闭

连接目标 Wi-Fi，在「设置 → 网络预设」核对当前网络，开启「在此 Wi-Fi 检测 Anywhere Gateway」。建立新连接并检查出口。要停止检测，在原网络关闭开关，换网后可点「忘记受信任的网关」

<figure class="guide-figure">
  <a href="/illustrations/oixflow-gateway-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在可信 Wi-Fi 上启用或关闭网关检测">
    <img src="/illustrations/oixflow-gateway-zh.svg?v=20261223-3" alt="在可信 Wi-Fi 上启用或关闭网关检测" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 网络预设与排除路由

网络预设按当前 Wi-Fi 或蜂窝环境选择设置；「代理 → 策略 → 路由规则 → 排除路由」按目标域名或网段指定直连，两者作用范围不同

排除路由优先于普通路由规则。填写公司网段前核对实际地址，避免把过大的网段全部绕过隧道

## 提供本地代理服务

在「设置」的「网络」分区打开「代理服务」，按页面说明设置端口与访问范围。另一台设备填写这台设备的局域网地址及相应代理端口

手机必须保持客户端连接、处于可访问的网络，另一台设备也必须支持所配置的代理协议。只在可信局域网内使用，不把监听端口转发到公网

### 管理接入的设备 {#clients}

仅在可信网络使用。在「设置 → 代理服务」开启「允许 Wi-Fi 访问」或「允许热点访问」后，才会显示「代理客户端」。只开启实际需要的访问方式

1. 在「代理服务 → 代理客户端」展开设备 IP，点「客户端连接」。这里只列本次会话的设备，闲置五分钟后会消失
2. 在「代理模式」选择跟随全局、直连、代理或规则。仅当前网络中该设备接下来的新连接受影响，设备记录失效后设置也失效
3. 要中断旧连接，先确认没有正在传输的数据。左滑某条连接点「断开连接」，或点「全部断开」并确认，再从该设备重新访问

<figure class="guide-figure">
  <a href="/illustrations/oixflow-clients-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="查看单台设备的连接和临时代理模式">
    <img src="/illustrations/oixflow-clients-zh.svg?v=20261223-3" alt="查看单台设备的连接和临时代理模式" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

需要长期设置时，先确认来源 IP 固定。**来源 IP 规则跨网络生效，地址重新分配后可能匹配其他设备**。返回设备列表，展开设备点「添加来源 IP 规则」，核对地址和目标再保存

## 高级网络开关

在「设置 → 高级设置 → 隧道」中，「包含所有网络」和「兼容性增强模式」不能同时开启。前者可能影响热点 IPv4 连接和系统更新。若开启后出现异常，先记下原值，关闭该项并重连，再测试同一操作

IPv6、兼容性增强模式与 Apple 推送接管解决不同问题。先保留默认值，只针对已确认的需求逐项调整；涉及包含所有网络或按需连接时，先阅读应用中的说明

如需从同一网络的浏览器查看本机状态和切换节点，请使用 [局域网控制](/oixflow/local-control)。HTTPS 控制端口与 HTTP / SOCKS5 代理服务端口分开，不能混填
