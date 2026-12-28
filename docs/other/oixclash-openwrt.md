# oixClash 在 OpenWrt 上安装与连接 {#openwrt}

使用软件中心的华硕路由器请看[梅林版](/other/oixclash-merlin)

## 选择安装方式 {#install}

先在[最新正式版](https://github.com/pickrui/oixclash-merlin/releases/latest)中找下面的 IPK 或脚本。如果附件里没有对应文件，说明该版本暂不提供这种安装方式。不要把梅林的压缩包上传到 OpenWrt

需要 LuCI 和 procd，支持 x86_64、AArch64 和带 NEON、VFPv3 或 VFPv4 的 ARMv7。OpenWrt 和 ImmortalWrt 都要核对实际组件，不能只看版本号。建议至少 512 MB 内存，预留内核压缩包（约 18–24 MB）和依赖所需空间。256 MB 设备建议使用小型订阅

### 检查防火墙与依赖 {#firewall}

| 防火墙 | 默认 TCP 和 DNS 所需组件 | 标准模式下 UDP 转发或 Fake-IP 另需 |
| --- | --- | --- |
| firewall4（22.03 起常见） | `fw4`、`nft` | `ip-full`、`kmod-nft-tproxy` |
| firewall3（v0.0.51 起支持，仅 opkg，按 21.02.7 适配） | `fw3`、1.8 legacy 版 `iptables` 和 `iptables-restore`、`iptables-mod-extra` | `ip-full`、`iptables-mod-tproxy` |

同时具备两种后端时优先使用 firewall4，不用更换系统防火墙。firewall3 开启 IPv6 防绕过还需 legacy 版 `ip6tables` 和 `ip6tables-restore`。依赖和内核模块请从匹配当前固件的软件源安装，不要强制安装不匹配的包

旧固件没有 ucode 时可使用 IPK 内置的运行环境，仍需匹配架构的 musl、`libjson-c.so.5` 和 `libgcc_s.so.1`。若已装部分 ucode 模块，请从当前固件的软件源补齐原生组件

### 用脚本安装或上传 IPK {#package}

**切换前**，备份现有插件设置并保留原安装文件。升级 oixClash 时，另存旧版安装脚本，供[回退](#update-openwrt)使用。先核对新包和依赖，准备好从局域网登录路由器。实际安装前再停用其他透明代理，两个插件不能同时接管。若切换失败，先停用新插件，再恢复原插件及设置

**推荐脚本，尤其是 apk 或 firewall3 系统**：下载 v0.0.51 或更新版的 `oixclash-openwrt.sh`，上传到路由器的 `/tmp`。确认脚本版本后，在路由器终端先运行只读检查：

```sh
sh /tmp/oixclash-openwrt.sh check
```

**旧脚本没有只读检查模式**。确认固件、架构、防火墙和包管理器符合要求，并检查软件源、内存和可用空间，再运行下方命令安装。脚本会自动选包，firewall3 缺少 `iptables-mod-extra` 时会尝试安装

**覆盖升级前请先应用或撤销路由器上待提交的设置**。v0.0.66 的离线安装脚本完成升级后，如果旧服务仍在运行，会短暂重启服务以加载新的 DNS 和防火墙规则。安装后刷新 LuCI，核对[运行状态](#status)和[插件、内核版本](#update-openwrt)

```sh
sh /tmp/oixclash-openwrt.sh
```

**只用网页安装（opkg）**：firewall3 先装好 `iptables-mod-extra`。在「系统 → 软件包」点「更新列表」，再点「上传软件包」，选择正式版中的 `luci-app-oixclash_…_all.ipk` 并确认依赖。不要关闭签名校验

## 登录与启用 {#login}

刷新 LuCI，打开「服务 → oixClash」。不用账号时请跳过登录，直接[导入独立订阅](#subscription)。顶部地球按钮可切换中文和 English。**接受网站邀请的成员先取消「登录后启用」**，以免先用个人流量

- **邮箱登录**：输入邮箱和密码，点「登录并启用」。首次连接要准备内核，请等进度完成
- **令牌登录**：点「用令牌登录」，粘贴[个人 Access Token](/account/access-tokens#manual-token) 或[团队 Token](/account/team-member#sign-in)。团队 Token 直接使用该席位
- **使用 Google 登录**：通过路由器局域网地址打开 LuCI，允许弹窗，选择已注册的邮箱，授权后返回原页面

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-login-zh.svg?v=20261214" target="_blank" rel="noopener" aria-label="在 LuCI 选择登录方式">
    <img src="/illustrations/oixclash-openwrt-login-zh.svg?v=20261214" alt="在 LuCI 选择登录方式" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 切换团队套餐 {#team-plan}

**切换会清除原套餐缓存和节点选择，可能短暂断网**。使用网站账户时点「仅登录」，打开「套餐与账号」，选团队席位或「个人套餐」，点「切换套餐」。确认所选套餐后打开总开关，重新检查节点。团队席位失效不会自动切回个人套餐

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-team-zh.svg?v=20261214" target="_blank" rel="noopener" aria-label="在套餐与账号切换团队">
    <img src="/illustrations/oixclash-openwrt-team-zh.svg?v=20261214" alt="在套餐与账号切换团队" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 导入独立订阅（无需登录） {#subscription}

从 v0.0.51 起可选。**切换来源会中断代理**，先确认能重新登录，再关闭服务并退出账号。插件和内核都要支持导入；提示内核不支持时，先[更新内核](#update-openwrt)

1. 在「服务 → oixClash → 运行状态」打开「独立订阅 → 导入订阅或托管配置」
2. 填写便于识别的名称，输入公网 HTTPS 订阅地址或选择本地文件，二选一。只使用可信来源，不要把订阅地址写进名称
3. 点「导入订阅」。**导入不会自动启用**，在列表中点「使用」，确认「当前使用」后再开启服务，测试局域网连接

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-subscription-zh.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="OpenWrt：在运行状态导入独立订阅">
    <img src="/illustrations/oixclash-openwrt-subscription-zh.svg?v=20261214-51" alt="OpenWrt：在运行状态导入独立订阅" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

- **导入失败**：最多 8 份，每份不超过 1 MiB。使用自包含的 Clash / Mihomo YAML 或兼容的节点链接列表（可用 Base64 编码）。不加载第三方 DNS、脚本或外部提供器；节点、策略组或规则不兼容时，请提供方导出精简配置
- **更新**：远程订阅默认每日更新，仅运行中的当前来源会自动刷新。失败时保留上次保存的配置，也可点「更新订阅」。本地文件需重新导入
- **切回账号**：先停用服务，点「切回 oixCloud」再登录。独立订阅不使用账号套餐、节点筛选或账号规则同步，设置备份不包含订阅地址和节点凭据

v0.0.52 起，配套内核支持[筛选和合并订阅](/other/oixclash-subscriptions#merge)、[本机优先规则](/other/oixclash-subscriptions#local-rules)和[远程规则集](/other/oixclash-subscriptions#remote-rules)。远程规则集需单独绑定，不会自动加载第三方 YAML 引用的提供器

## 检查连接和主策略 {#status}

1. 在「运行状态」确认内核运行中，点「主策略」或「切换节点」选节点，再点「测试连接」
2. 用主局域网设备分别打开直连和代理网站。直连模式不测代理延迟，主策略不是手动选择组时，单项测速不可用不等于断网
3. 账号模式下，套餐进度条表示剩余额度。下方 60 秒图表统计主网与已接管访客网接口的流量，包含直连流量，不是套餐账单

顶部的[网络工具](/other/oixclash#tools)可以测速、[不切换节点检测流媒体](/other/oixclash#streaming)，也能按设备[查看实时连接](/other/oixclash#connections)

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-status-zh.svg?v=20261214" target="_blank" rel="noopener" aria-label="核对运行状态、主策略与模式">
    <img src="/illustrations/oixclash-openwrt-status-zh.svg?v=20261214" alt="核对运行状态、主策略与模式" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 设备管理、DNS 与代理模式 {#network}

新装默认接管主网 `lan` 的常用端口 IPv4 TCP 和 DNS，屏蔽 UDP/443，UDP 转发默认关闭。标准模式不代理路由器自身、其他接口或 IPv6。升级旧配置时先核对[高级接管与局域网代理](/other/oixclash-lan)。记录原设置，「保存并应用」可能短暂中断连接

在「高级接管 → 接管方式」可[开启 TUN、双栈或访客网](/other/oixclash-network#tun)。接管方式与访客接口不随备份迁移。浏览器暴露公网地址时，请另查 [WebRTC 防泄漏](/other/oixclash-network#webrtc)

- **设备管理**：按名称或 IP 查找设备，选「直连」可让该设备不经代理。批量操作会影响当前筛选结果中的离线设备，请先核对范围
- **代理模式**：日常选「规则」，账号模式下可[编辑账号规则](/other/oixclash-rules)。全局模式不接管已排除的设备。「直连」仍保留 DNS 等设置，要停止接管请关闭总开关
- **大陆 IP 直连**默认开启，在「设备管理 → 高级接管」调整。若全局模式下国内网站仍然直连，先[检查网段和开关](/other/oixclash-bypass#mainland)
- **DNS 模式**默认使用 Redir-Host，通常返回真实地址。[Play 商店部分域名例外](/other/oixclash-network#dns-bypass)。标准模式使用 Fake-IP 前，先按[防火墙类型](#firewall)安装相应组件并开启 UDP 转发。TUN 会自动开启 UDP。应用后重连设备或清理 DNS 缓存
- **自定义 DNS**：每组填 1–4 个地址，用逗号分隔。代理组用带路径的 HTTPS 地址，直连组也可填 IPv4 或 IPv4:端口
- **IPv6 防绕过**：开启后受影响设备不能访问外部纯 IPv6 服务，并非代理 IPv6。设备例外按 MAC 匹配

需要通过 IPv6 直连 NAS，查看[IPv6 解析分流](/other/oixclash-network#ipv6-dns)。只想给部分域名返回真实 IP，查看[Fake-IP 过滤](/other/oixclash-network#fake-ip-filter)

## 备份与更新 {#update-openwrt}

在「设置备份」导出已保存设置。跨平台备份保留设备策略、备注和 UDP 开关，本机备份还包含模式、DNS、IPv6 设置、绕过地址及覆写模块快照。跨平台迁移覆写需另行[导出已保存的覆写](/other/oixclash-overrides#snapshot)。均不迁移账号、节点或启用状态。导入后核对草稿，再点「保存并应用」。备份可能含设备地址，请勿公开

局域网代理开关及其凭据不会迁移。恢复后如需使用，请重新配置并验证手动连接

下载或启动失败时，先[查看运行日志](/other/oixclash#runtime-logs)，必要时[手动上传或修复内核](/other/oixclash#core-upload)

升级后强制刷新管理页，按[版本要求](/other/oixclash#updates)分别检查插件和内核。若仍提示「覆写数据损坏」，请保留原数据，勿清空草稿。回退前先[导出快照，检查旧版容量与订阅兼容性](/other/oixclash-overrides#rollback)

**安装可能短暂断网**。点顶部版本号或打开「版本与维护」：

1. **更新插件**：「检查插件更新 → 下载并校验 → 安装更新」。旧版没有入口时，按[安装步骤](#install)重新下载并运行新版脚本，重复运行旧脚本不会升级
2. **更新内核**：「检查内核更新 → 下载并安装内核」。有备份时可「回退内核」，回退的构建不会再被静默装回
3. **更新节点**：账号模式下只同步节点、策略组和规则，不改变插件或内核版本。网页修改个人节点筛选后也要更新节点

「静默自动更新」默认开启，关闭代理不等于关闭自动更新。仅在路由器当地时间 02:00–05:00，主网和已接管访客网的上下行流量合计连续 5 分钟每分钟平均都低于 64 KiB/s 时才尝试安装，下载后还会复查。正在操作面板、接口变化或流量未知时暂缓。取消勾选后仍会检查并提醒，安装需手动确认

**回退旧插件前先退出登录**，否则旧版可能改用个人流量。将保留的旧版安装脚本上传为 `/tmp/oixclash-old.sh`，执行 `sh /tmp/oixclash-old.sh rollback`。不要关闭签名校验。回退后重新登录，确认版本支持所需套餐，再手动启用并[验证连接](#status)
