---
pageClass: guide-index
description: 按设备与应用查找连接和设置教程
---

# 客户端教程

还没决定用哪个应用？先[按设备选择客户端](/start/choose-client)，再到[软件中心](https://oixcloud.com/client)下载

| 设备 | 应用与教程 |
| --- | --- |
| <span class="platform gi-apple">iPhone / iPad</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow](/oixflow/) |
| iPhone / iPad 第三方 App | [Surge](/other/surge-ios) · [Shadowrocket](/other/shadowrocket) · [Loon](/other/loon) · [Stash](/other/stash) · [Quantumult X](/other/quantumult-x) |
| <span class="platform gi-apple">Apple TV</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow：Apple TV 连接与同步](/oixflow/apple-tv) |
| 在电视使用 Surge、Stash 或 Quantumult X | [Apple TV 第三方客户端](/other/apple-tv) |
| <span class="platform gi-android">Android TV</span> | [FlClash for oixCloud 安装与配置](/flclash/android-tv) |
| <span class="platform gi-windows">Windows</span> <span class="platform gi-apple">macOS</span> <span class="platform gi-android">Android</span> <span class="platform gi-linux">Linux</span> | [<span class="gi gi-flclash" aria-hidden="true"></span>FlClash for oixCloud](/flclash/) |
| <span class="platform gi-openwrt">OpenWrt 路由器</span> | [<span class="gi gi-openclash" aria-hidden="true"></span>OpenClash](/other/openclash) · [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/other/oixclash-openwrt) |
| <span class="platform gi-router">Merlin 路由器</span> | [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/other/oixclash-merlin) |
| <span class="platform gi-apple">使用 Surge 的 Mac</span> | [直接导入 AnyTLS Fusion](/other/surge-fusion#native-fusion) · [<span class="gi gi-helper" aria-hidden="true"></span>oixCloud Helper](/other/surge#downloads) |

## 下载与系统要求 {#requirements}

| 客户端与设备 | 当前系统要求 | 下载入口 |
| --- | --- | --- |
| oixFlow：iPhone / iPad | iOS / iPadOS 18.0 及以上 | [自签安装与续签](/oixflow/connect#self-sign) · [Bundle ID 填哪个？](/oixflow/connect#bundle-id) |
| oixFlow：Apple TV | tvOS 18.0 及以上；账户与配置同步还需兼容的 iPhone / iPad | [电视版自签安装](/oixflow/apple-tv#self-sign) · [同步](/oixflow/apple-tv) |
| FlClash for oixCloud：桌面与 Android | Windows 10+；macOS 13.0+；Android 7.0+；Linux 需图形环境与兼容运行库 | [安装包与架构](/flclash/connect#downloads) · [macOS 手动更新](/flclash/macos) |
| oixCloud Helper：Mac | macOS 14+ 用普通版；macOS 12 / 13 用 Legacy | [下载与 Surge 接入](/other/surge#downloads) |
| oixCloud Helper：Linux / NAS | Docker Engine 与 Compose；amd64 / arm64 | [容器部署](/other/helper-linux) |
| OpenClash / oixClash：路由器 | OpenClash 需要兼容的 OpenWrt / LuCI；oixClash 可用带 LuCI 的 OpenWrt（firewall4 或符合条件的 firewall3） 或带 KoolCenter 软件中心的梅林固件 | [OpenClash](/other/openclash)、[oixClash 安装方式](/other/oixclash) |

oixFlow 的 App Store 和 TestFlight 入口暂不可用，以[软件中心](https://oixcloud.com/client#apple)为准。iPhone / iPad 的自签 IPA 不能用于 Apple TV。也可以在兼容的第三方 App 中[导入订阅](/start/quick-start#import-subscription)，但可用的 [Fusion 节点](/account/nodes#fusion-access)可能不同

## 按操作查找

| 我想要 | 阅读教程 |
| --- | --- |
| 准备开始使用 | [第一次使用](/start/quick-start) |
| 导入自己的订阅网址 | [oixFlow](/oixflow/import-nodes#third-party-subscription) · [FlClash for oixCloud](/flclash/import-nodes#other-subscription) · [OpenClash](/other/openclash-connect#import-url) · [oixClash OpenWrt](/other/oixclash-openwrt#subscription) · [oixClash Merlin](/other/oixclash-merlin-connect#subscription) |
| 筛选或刷新 oixCloud 托管节点 | [查看各客户端的入口与保存步骤](/account/node-filters#apply-filter) |
| 把订阅导入其他兼容客户端 | [订阅与筛选](/account/subscriptions) |
| 切换代理模式、开启系统代理或 VPN / TUN | [iPhone / iPad](/oixflow/connect#capture-mode) · [Apple TV](/oixflow/apple-tv#capture-dns) · [FlClash for oixCloud](/flclash/capture#mode) · [OpenClash](/other/openclash-network#capture-mode) · [oixClash OpenWrt](/other/oixclash-openwrt#network) · [oixClash Merlin](/other/oixclash-network#capture-mode) · [Surge Mac](/other/surge-routing#capture-mode) |
| 更改 DNS 并确认解析器 | [iPhone / iPad](/oixflow/dns#configure-dns) · [Apple TV](/oixflow/apple-tv#capture-dns) · [FlClash for oixCloud](/flclash/dns#configure-dns) · [OpenClash](/other/openclash-network#configure-dns) · [oixClash OpenWrt](/other/oixclash-openwrt#network) · [oixClash Merlin](/other/oixclash-network#configure-dns) · [Surge Mac](/other/surge-routing#configure-dns) |
| 选择节点或切换策略组 | [iPhone / iPad](/oixflow/policies#choose-outbound) · [Apple TV](/oixflow/apple-tv#routing) · [FlClash for oixCloud](/flclash/proxies#choose-outbound) · [OpenClash](/other/openclash-routing#routing) · [oixClash OpenWrt](/other/oixclash-openwrt#status) · [oixClash Merlin](/other/oixclash-network#routing) · [Surge Mac](/other/surge-routing#routing) |
| 给网站指定出口 | [oixFlow](/oixflow/routing#website-rule) · [FlClash for oixCloud](/flclash/rules#website-rule) · [OpenClash 本机规则](/other/openclash-routing#routing-rules) · [oixClash 账号规则](/other/oixclash-rules#routing-rules) · [Surge 配置](/other/surge-routing#routing-rules) |
| 只改路由器的规则或绕过目标服务器 | [oixClash 覆写模块](/other/oixclash-overrides) · [绕过目标 IP 与端口](/other/oixclash-bypass) |
| 设置代理链 | [oixFlow](/oixflow/proxy-chains#create-chain) · [FlClash for oixCloud](/flclash/proxy-chains#create-chain) · [OpenClash](/other/openclash-routing#create-chain) · [托管节点内部中继](/account/relay#内部中继) |
| 区分节点、策略组与流量接管 | [基础概念](/start/concepts) |
| 排查已连接但无法访问 | [连接与速度排查](/help/troubleshooting) |
| 修复 Windows 缺少 DLL | [FlClash for oixCloud 缺少 DLL 修复](/flclash/windows-dll) |
| 为 OpenClash 更换或更新 oix 专用内核 | [更换与更新 oix 内核](/other/openclash-core) |
| 登录并启动 OpenClash 或 oixClash 梅林 | [OpenClash](/other/openclash-connect) · [oixClash 梅林](/other/oixclash-merlin-connect) |
| 路由器插件更新与排查 | [OpenClash](/other/openclash-update) · [oixClash 梅林](/other/oixclash-merlin-update) |
| 将 Helper 接入 Surge Mac | [选择模式并验证](/other/helper-surge) |
| 使用 Home ISP 住宅 IP 并设置中继或代理链 | [Home ISP 使用指南](/account/home-isp) |
| 查找 Helper 的端口与局域网设置 | [Helper 本地端口与局域网](/other/helper-mapping) |
| 在 Linux 运行 Helper | [Helper Linux 与诊断](/other/helper-linux) |

::: info 按实际平台操作
不同应用与平台支持的功能不同，请按对应教程操作；套餐、流量和账户设置统一在 [账户与服务](/account/) 查找
:::
