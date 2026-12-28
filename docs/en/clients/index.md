---
pageClass: guide-index
description: Find connection and settings guides for your device and app
---

# Client guides

[Choose a client for your device](/en/start/choose-client), then visit the [Download Center](https://oixcloud.com/client).

| Device | App and guide |
| --- | --- |
| <span class="platform gi-apple">iPhone / iPad</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow](/en/oixflow/) |
| Third-party apps on iPhone / iPad | [Surge](/en/other/surge-ios) · [Shadowrocket](/en/other/shadowrocket) · [Loon](/en/other/loon) · [Stash](/en/other/stash) · [Quantumult X](/en/other/quantumult-x) |
| <span class="platform gi-apple">Apple TV</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow: Apple TV setup and sync](/en/oixflow/apple-tv) |
| Use Surge, Stash or Quantumult X on TV | [Third-party apps on Apple TV](/en/other/apple-tv) |
| <span class="platform gi-android">Android TV</span> | [Set up FlClash for oixCloud](/en/flclash/android-tv) |
| <span class="platform gi-windows">Windows</span> <span class="platform gi-apple">macOS</span> <span class="platform gi-android">Android</span> <span class="platform gi-linux">Linux</span> | [<span class="gi gi-flclash" aria-hidden="true"></span>FlClash for oixCloud](/en/flclash/) |
| <span class="platform gi-openwrt">OpenWrt router</span> | [<span class="gi gi-openclash" aria-hidden="true"></span>OpenClash](/en/other/openclash) · [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/en/other/oixclash-openwrt) |
| <span class="platform gi-router">Merlin router</span> | [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/en/other/oixclash-merlin) |
| <span class="platform gi-apple">Mac running Surge</span> | [Import AnyTLS Fusion directly](/en/other/surge-fusion#native-fusion) · [<span class="gi gi-helper" aria-hidden="true"></span>oixCloud Helper](/en/other/surge#downloads) |

## Downloads and system requirements {#requirements}

| Client and device | Current requirements | Download |
| --- | --- | --- |
| oixFlow: iPhone / iPad | iOS / iPadOS 18.0 or later | [Sign, install or renew](/en/oixflow/connect#self-sign) · [Which Bundle ID?](/en/oixflow/connect#bundle-id) |
| oixFlow: Apple TV | tvOS 18.0 or later; account and configuration sync also needs a compatible iPhone / iPad | [Sign the TV app](/en/oixflow/apple-tv#self-sign) · [Sync](/en/oixflow/apple-tv) |
| FlClash for oixCloud: desktop and Android | Windows 10+; macOS 13.0+; Android 7.0+; Linux needs a desktop and compatible runtime libraries | [Packages and architectures](/en/flclash/connect#downloads) · [Update on macOS](/en/flclash/macos) |
| oixCloud Helper: Mac | Main builds for macOS 14+; Legacy for macOS 12 / 13 | [Downloads and Surge setup](/en/other/surge#downloads) |
| oixCloud Helper: Linux / NAS | Docker Engine and Compose; amd64 / arm64 | [Container deployment](/en/other/helper-linux) |
| OpenClash / oixClash: routers | OpenClash uses OpenWrt / LuCI. oixClash supports OpenWrt with LuCI and firewall4 or compatible firewall3, or Merlin with KoolCenter | [OpenClash](/en/other/openclash), [oixClash installation](/en/other/oixclash) |

The [Software Center](https://oixcloud.com/client#apple) currently lists the App Store and TestFlight options for oixFlow as unavailable. The iPhone/iPad IPA is not for Apple TV. You can also [import a subscription](/en/start/quick-start#import-subscription) in a compatible third-party app, but the available [Fusion nodes](/en/account/nodes#fusion-access) may differ.

## Find an operation

| I want to… | Guide |
| --- | --- |
| Get started | [Your first connection](/en/start/quick-start) |
| Import my own subscription URL | [oixFlow](/en/oixflow/import-nodes#third-party-subscription) · [FlClash for oixCloud](/en/flclash/import-nodes#other-subscription) · [OpenClash](/en/other/openclash-connect#import-url) · [oixClash OpenWrt](/en/other/oixclash-openwrt#subscription) · [oixClash Merlin](/en/other/oixclash-merlin-connect#subscription) |
| Filter or refresh managed oixCloud nodes | [Find the controls for each client](/en/account/node-filters#apply-filter) |
| Import a subscription into another compatible client | [Subscriptions and filters](/en/account/subscriptions) |
| Switch modes or enable a system proxy, VPN or TUN | [iPhone / iPad](/en/oixflow/connect#capture-mode) · [Apple TV](/en/oixflow/apple-tv#capture-dns) · [FlClash for oixCloud](/en/flclash/capture#mode) · [OpenClash](/en/other/openclash-network#capture-mode) · [oixClash OpenWrt](/en/other/oixclash-openwrt#network) · [oixClash Merlin](/en/other/oixclash-network#capture-mode) · [Surge Mac](/en/other/surge-routing#capture-mode) |
| Change DNS and verify the resolver | [iPhone / iPad](/en/oixflow/dns#configure-dns) · [Apple TV](/en/oixflow/apple-tv#capture-dns) · [FlClash for oixCloud](/en/flclash/dns#configure-dns) · [OpenClash](/en/other/openclash-network#configure-dns) · [oixClash OpenWrt](/en/other/oixclash-openwrt#network) · [oixClash Merlin](/en/other/oixclash-network#configure-dns) · [Surge Mac](/en/other/surge-routing#configure-dns) |
| Choose a node or switch groups | [iPhone / iPad](/en/oixflow/policies#choose-outbound) · [Apple TV](/en/oixflow/apple-tv#routing) · [FlClash for oixCloud](/en/flclash/proxies#choose-outbound) · [OpenClash](/en/other/openclash-routing#routing) · [oixClash OpenWrt](/en/other/oixclash-openwrt#status) · [oixClash Merlin](/en/other/oixclash-network#routing) · [Surge Mac](/en/other/surge-routing#routing) |
| Route a website | [oixFlow](/en/oixflow/routing#website-rule) · [FlClash for oixCloud](/en/flclash/rules#website-rule) · [OpenClash router rules](/en/other/openclash-routing#routing-rules) · [oixClash account rules](/en/other/oixclash-rules#routing-rules) · [Surge profile](/en/other/surge-routing#routing-rules) |
| Change router-only rules or bypass a server | [oixClash overrides](/en/other/oixclash-overrides) · [Bypass IPs and ports](/en/other/oixclash-bypass) |
| Create a proxy chain | [oixFlow](/en/oixflow/proxy-chains#create-chain) · [FlClash for oixCloud](/en/flclash/proxy-chains#create-chain) · [OpenClash](/en/other/openclash-routing#create-chain) · [Internal relays for managed nodes](/en/account/relay#internal-relay) |
| Understand nodes, groups and traffic capture | [Core concepts](/en/start/concepts) |
| Fix browsing after connecting | [Connection and speed troubleshooting](/en/help/troubleshooting) |
| Repair missing DLLs on Windows | [FlClash for oixCloud: missing DLL repair](/en/flclash/windows-dll) |
| Replace or update the OpenClash oix core | [Replace or update the oix core](/en/other/openclash-core) |
| Sign in and start the router plugin | [OpenClash](/en/other/openclash-connect) · [oixClash on Merlin](/en/other/oixclash-merlin-connect) |
| Update and troubleshoot a router plugin | [OpenClash](/en/other/openclash-update) · [oixClash on Merlin](/en/other/oixclash-merlin-update) |
| Connect Helper to Surge Mac | [Choose a mode and verify](/en/other/helper-surge) |
| Use Home ISP residential exits via relays or chains | [Home ISP user guide](/en/account/home-isp) |
| Find Helper ports and LAN settings | [Helper local ports and LAN access](/en/other/helper-mapping) |
| Run Helper on Linux | [Helper on Linux and diagnostics](/en/other/helper-linux) |

::: info Follow your platform's guide
Features vary by app and platform. For plans, traffic and account settings, see [Account & service](/en/account/).
:::
