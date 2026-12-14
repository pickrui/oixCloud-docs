---
description: Install oixClash on Merlin or OpenWrt, sign in, verify LAN access and update the plugin or core
---

# oixClash installation and configuration

Sign in to oixClash with your oixCloud account. You do not need OpenClash or a subscription URL. Match the menu in your router's admin page to one of these options:

| Router menu | Installation |
| --- | --- |
| Software Center → Offline Install | [Merlin: upload the archive without extracting it](#merlin) |
| LuCI → System → Software | [OpenWrt: upload an IPK or run the installer](#openwrt) |

**Already installed?** [Update on Merlin](#update-merlin) · [Update on OpenWrt](#update-openwrt). Disable any other transparent proxy before enabling oixClash. The plugin labels are in Chinese.

## Install and connect on OpenWrt {#openwrt}

Check the [latest stable release](https://github.com/pickrui/oixclash-merlin/releases/latest) for the IPK or script below. If the file is not listed, that option is not available in this release. Never upload a Merlin archive to OpenWrt.

For OpenWrt 23.05, 24.10 or 25.12 with LuCI, procd and firewall4, or ImmortalWrt with the same components. Supported architectures are x86_64, AArch64 and ARMv7 with NEON, VFPv3 or VFPv4. We recommend at least 512 MB RAM. Allow space for the compressed core (about 18–24 MB) and dependencies. The first install and sign-in require internet access.

**Browser only (opkg)**, typically on 23.05 and 24.10: in **System → Software**, click **Update lists**, then **Upload Package**. Choose `luci-app-oixclash_…_all.ipk` from the release and confirm the installation with its dependencies.

**For apk, or if unsure**, download `oixclash-openwrt.sh` from the release, transfer it to `/tmp` on the router and run this line in the router terminal. The script picks the package. Keep signature checks enabled.

```sh
sh /tmp/oixclash-openwrt.sh
```

Members who joined with website accounts should select **仅登录** (Sign in only), then [choose the team plan](#team-plan) before enabling the proxy to avoid using personal data.

1. Refresh LuCI and open **Services → oixClash**. Enter your email and password or click **用令牌登录** to use a [sign-in token](/en/account/access-tokens#manual-token). Click **登录并启用** (Sign in and enable). To sign in only, uncheck **登录后启用** and click **仅登录**. Click **启用** when ready to continue.
2. Wait for **已启用** (Enabled), then click **测试连接** (Test connection). Use a device on the main LAN to open both a direct site and a proxied site. A missing latency result for a group without a manual selector does not mean the connection is down.
3. To exclude a device, open **设备和网络** (Devices and network), find it by name, choose **直连** (Direct) and click **保存并应用** (Save and apply). Click **关闭** (Turn off) to stop capture.

By default only IPv4 TCP and DNS on `lan` are captured. Router traffic, other interfaces and IPv6 are excluded. UDP goes direct by default. To forward it, install `ip-full` and `kmod-nft-tproxy` from the matching firmware feeds before enabling UDP forwarding. Google sign-in and advanced DNS settings are Merlin-only.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Switch plans in oixClash on OpenWrt">
    <img src="/illustrations/oixclash-openwrt-team-en.svg?v=20261213-2" alt="Switch plans in oixClash on OpenWrt" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English labels for reference · The plugin interface is in Chinese</figcaption>
</figure>

[Update an existing OpenWrt installation](#update-openwrt)

## Install and connect on Merlin {#merlin}

Use router mode, not AP or repeater mode. You need Merlin or modified stock firmware with the KoolCenter software center. Visit the [download center](https://oixcloud.com/client#router) or [latest stable release](https://github.com/pickrui/oixclash-merlin/releases/latest). Choose **`oixclash_merlin.tar.gz`** if available. No CPU selection is needed: go straight to [step 2](#_2-install-offline). If the archive is missing, the software center is older or storage is limited, use the platform packages below.

## 1. Choose the package

Open **软件中心** (Software Center) in the router admin page, check the platform it reports, then click the matching package below to download it directly. You do not need to open GitHub:

<div class="oixclash-downloads">

| Platform | Package | Common models |
| --- | --- | --- |
| HND 32-bit (armv7) | [Download](https://dl.dler.io/oixclash_hnd_armv7.tar.gz) | RT-AX58U, TUF-AX5400 |
| HND 64-bit (arm64) | [Download](https://dl.dler.io/oixclash_hnd_arm64.tar.gz) | RT-AX86U, RT-AX88U, GT-AX6000, GT-AX11000 |
| mtk | [Download](https://dl.dler.io/oixclash_mtk.tar.gz) | TUF-AX4200Q, TX-AX6000, RT-AX57 Go and similar |
| qca | [Download](https://dl.dler.io/oixclash_qca.tar.gz) | RT-AX89X |
| ipq32 | [Download](https://dl.dler.io/oixclash_ipq32.tar.gz) | ZenWiFi BD4 |
| ipq64 | [Download](https://dl.dler.io/oixclash_ipq64.tar.gz) | Model code TUF_6500 |

</div>

These links follow the latest stable release. You can also download the [SHA256 checksums](https://dl.dler.io/oixclash-SHA256SUMS) to verify file integrity. If a direct link is unavailable, use the matching platform file from the [latest GitHub release](https://github.com/pickrui/oixclash-merlin/releases/latest).

In-plugin updates choose the architecture automatically, including the first update from an older version. Only HND platform packages require you to check the architecture. For those packages, run `uname -m` over SSH on the router. Choose the 32-bit package for `armv7l` or `armv8l` and the 64-bit package for `aarch64`. Both packages include the core. The original `oixclash_hnd.tar.gz` link also works and requires the router to be online to fetch the matching package.

Online updates prefer a lightweight package that reuses a compatible core. If the core is missing or incompatible, the updater switches to the full package. If the installer reports insufficient space, it preserves the previous version and settings. Free the amount of space shown in the log and try again. Models with 512 MB of RAM or more can use the defaults; smaller models, including 256 MB routers, can use [memory optimization](#low-memory), available from 0.0.3. In normal mode, extracting the core into RAM consumes memory in addition to the running proxy, GeoIP data and dashboard. The amount depends on the build and architecture.

## 2. Install offline

1. Open **软件中心 → 离线安装** (Software Center → Offline Install) and upload the downloaded package.
2. Keep the file name. Remove any `(1)` a browser adds to repeated downloads, or the software center refuses the package.
3. When the installation finishes, return to the software center and open oixClash.

If the platform does not match, the software center says so and stops; install the package for your platform instead.

## 3. Sign in to oixCloud

<figure class="guide-figure">
  <a href="/illustrations/oixclash-login-en.svg?v=20261127-3" target="_blank" rel="noopener" aria-label="oixClash · Sign in to oixClash">
    <img src="/illustrations/oixclash-login-en.svg?v=20261127-3" alt="oixClash · Sign in to oixClash" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

Members who joined with website accounts should select **仅登录** (Sign in only), then [choose the team plan](#team-plan) before enabling the proxy.

On newer versions, enter your email and password or use a sign-in token and click **登录并启用** (Sign in and enable). To sign in only, uncheck **登录后自动启用** and click **仅登录**. Older versions use **登录** (Sign in) as shown above. The available methods are:

- **登录令牌** (sign-in token) — paste the full [Access Token shown when you create it](/en/account/access-tokens#manual-token), then use the sign-in button.
- **邮箱和密码** (email and password) — enter your oixCloud email and password, then use the sign-in button. The password is used only for this sign-in.
- **Google 登录** (Google sign-in) — open the plugin at the router’s LAN address or `router.asus.com`. Click **Google 登录**, allow the pop-up and choose the email of your existing oixCloud account. Keep the router page open until your account appears.

After signing in, the page shows the account, plan, expiry date and traffic. The router can then load managed nodes without device approval. The first sign-in sends a new-device alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval).

### Switch team plans {#team-plan}

With a [team token](/en/account/team#token), use **用令牌登录** on OpenWrt or **登录令牌** on Merlin. Check the nodes before enabling the proxy. No plan selection is needed. The switching steps below apply only to website accounts.

**Switching [team seats](/en/account/team#switch) reloads nodes and may interrupt LAN connections.** Note the current node first. OpenWrt clears the previous plan’s cache and node selection.

- **OpenWrt:** Expand **套餐与账号** (Plan and account), choose a team seat or **个人套餐** (Personal plan) and select **切换套餐** (Switch plan).
- **Merlin:** Under **oixCloud 账号 → 连接套餐** (oixCloud account → Connection plan), choose a team seat or **个人** (Personal) and select **切换** (Switch).

<figure class="guide-figure">
  <a href="/illustrations/oixclash-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Switch plans on Merlin">
    <img src="/illustrations/oixclash-team-en.svg?v=20261213-2" alt="Switch plans on Merlin" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English labels for reference · The plugin interface is in Chinese</figcaption>
</figure>

Verify the plan and nodes. If you signed in without enabling the proxy, enable it before selecting **测试连接** (Test connection).

## 4. Turn on the proxy

<figure class="guide-figure">
  <a href="/illustrations/oixclash-running-en.svg?v=20261030-en1" target="_blank" rel="noopener" aria-label="oixClash · Enable proxying and optimize memory">
    <img src="/illustrations/oixclash-running-en.svg?v=20261030-en1" alt="oixClash · Enable proxying and optimize memory" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

1. If not already running, turn on the switch under **运行** (Run). Newer versions apply saved settings immediately. On older versions click **保存并应用** (Save and Apply).
2. Wait for the log to report a successful start. The first run also downloads GeoIP data and takes a moment.
3. **运行状态** (Status) shows the core as running with its version. This confirms startup; verify a LAN connection in the next section.

oixClash captures main-LAN DNS and eligible TCP according to device and port settings. From 0.0.14, **运行 → 仅代理常用端口** (Run → Common ports only) is enabled by default: common web/mail destination ports are captured and other ports go direct. An existing disabled setting is preserved.

For a game, call or other service using uncommon ports, disable **仅代理常用端口** if needed and save. UDP also requires **UDP 转发** (UDP forwarding); verify after the status reports it active. Without UDP forwarding, keep **屏蔽 QUIC** (Block QUIC) on for browser TCP fallback.

Port filtering cannot identify every BT/P2P transfer; downloads on common ports can still use the proxy. Device bypass, DNS capture and QUIC blocking retain their own settings, so the UDP switch alone does not establish capture. QUIC blocking does not affect private networks such as the LAN or a VPN.

### Small-memory routers {#low-memory}

On newer versions, expand **高级设置 · 代理、DNS 与规则** for memory and network options. Find diagnostics, backups and updates under **诊断、备份与更新**.

From oixClash 0.0.3, **内存优化** (Memory Optimization) turns on automatically at first installation when detected total memory is below 384 MB. Upgrades preserve an existing choice. You can also change it under **运行 → 内存优化**.

1. Enable **内存优化** and click **保存并应用**. Applying settings stops the proxy before checking the configuration, so LAN traffic temporarily goes direct. If validation fails, inspect the recovery result: current versions attempt to restore the previous settings and running state. Do not assume the new settings were applied.
2. After startup, check the text below this option. **内核在 JFFS 上运行** means the core file runs from flash. **JFFS 空间不足，内核仍解压到内存** means it is still extracted to RAM; free space used by unneeded plugins, then save and verify again.
3. Click **自检** (Self-check), check free JFFS space and available memory, then verify a LAN connection as described below.

| Change | What to consider |
| --- | --- |
| Store the core and dashboard on JFFS when space permits | Reduces memory used by files but needs more flash space. The proxy process still uses RAM. |
| Use a smaller GeoIP database | Covers only CN and a few other regions. Check matching if custom `GEOIP` rules reference other regions. |
| Set a soft memory target for the core | Earlier collection costs CPU time. Actual usage can exceed the target. It does not guarantee every configuration will run on a 256 MB router. |

After disabling memory optimization, a core already stored on JFFS stays there. A plugin update may also keep the existing storage method.

## 5. Verify with a LAN device

1. Let the test device use the gateway and DNS the router hands out, and turn off the browser's secure DNS before testing.
2. Visit a site that should go direct and one that needs the proxy.
3. Click **切换节点** (Switch nodes; **打开控制面板** on older versions) (Open Dashboard) and check the destination, matched rule and outbound in the connection list.

The router’s own traffic and guest networks are outside oixClash. The plugin captures IPv4 only, so devices may still connect directly over IPv6. Check the [effects of blocking IPv6 bypass](/en/other/oixclash-network#ipv6-bypass) before changing this. The website’s [IPv4 Only](/en/account/unlock#ipv4-only) affects only the remote node’s exit.

## 6. Nodes, filters and updates

<figure class="guide-figure">
  <a href="/illustrations/oixclash-filter-en.svg?v=20261127-3" target="_blank" rel="noopener" aria-label="Node Filter beside the oixClash account and Update Nodes at the bottom">
    <img src="/illustrations/oixclash-filter-en.svg?v=20261127-3" alt="Node Filter beside the oixClash account and Update Nodes at the bottom" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

- **Switch nodes**: click **切换节点** (Switch nodes; **打开控制面板** on older versions) and pick a node in a proxy group; the choice survives restarts.
- **Filter nodes:** The [owner assigns team lines](/en/account/team#manage). For your own plan, use **节点筛选** (Node Filter) beside the account. Preview and save on the website, then return to the plugin, click **更新节点** (Update Nodes) and check the dashboard. A running plugin also updates daily. A stopped plugin fetches nodes the next time you enable it.
- **刷新** (Refresh) beside the account updates plan and traffic details. The node filter follows the subscription URL used by the router. [Subscriptions and filters](/en/account/subscriptions).

[Update the plugin or core on Merlin and OpenWrt](#updates)

### Back up and restore local settings {#settings-backup}

1. Under **本机设置备份** (Local settings backup), select **导出已保存设置** (Export saved settings). The file includes switches, device policies, notes and DNS, not account credentials, LAN proxy credentials or account rules.
2. Preserve any unsaved edits first. Select **导入备份文件** (Import backup), review the differences and select **载入为草稿** (Load as draft). This replaces the draft without changing the running proxy.
3. Check the draft, click **保存并应用** (Save and apply) and verify service status and device traffic. If saved settings cannot be read, wait for the automatic retry rather than configuring from the displayed defaults.

If applying fails, check the recovery message. For **设置恢复失败** (Settings recovery failed), use **维护与诊断 → 重试恢复设置** (Maintenance and diagnostics → Retry settings recovery). **设置已恢复，内核恢复失败** means the settings are back but the core did not restart. Check core status and logs separately.

## After the first connection

- [Set router DNS, capture mode or active node](/en/other/oixclash-network)
- [Edit account rules](/en/other/oixclash-rules)

## Update oixClash: plugin, core or nodes {#updates}

**Choose the right update.** Update the plugin for interface changes and features. Update the core for fixes to network processing or resource use. A plugin upgrade can keep the existing core. **更新节点** (Update nodes) refreshes nodes, groups and rules without upgrading either component.

Connections may be interrupted. Save pending edits, export a backup and note the plugin version, core version and selected plan. Choose a time when a short interruption is acceptable.

### Update on Merlin {#update-merlin}

1. **Plugin:** click **检查更新** (Check for updates) by the version number, or open **诊断、备份与更新 → 插件更新 → 重新检查更新**. Review the notes, click **更新到 x.y.z** (Update to x.y.z), then refresh the page after installation.
2. **Core:** under **内核更新** (Core updates), click **检查内核更新** and then **更新到…** if available. Checking alone does not install anything. If the new core fails and a backup is available, select **回退上一版内核** (Revert to previous core).
3. If the old plugin cannot update online, get a full package from [Merlin installation](#merlin) and install over the old version via **软件中心 → 离线安装**. Never bypass a failed integrity check. Download again and compare the SHA256 for that release.

### Update on OpenWrt {#update-openwrt}

1. **Plugin:** do not uninstall first. Download the **new** `oixclash-openwrt.sh` from the [latest release](https://github.com/pickrui/oixclash-merlin/releases/latest), replace the old script in `/tmp` on the router and run `sh /tmp/oixclash-openwrt.sh`. The installer contains version-specific packages, so rerunning an old script does not upgrade the plugin. With opkg you can also [upload the new IPK in LuCI](#openwrt).
2. **Core:** refresh LuCI, open **Services → oixClash → 高级设置 → 版本与维护** (Advanced → Versions and maintenance) and click **更新内核** (Update core). If a previous core is available, **回退内核** restores it without changing the plugin.
3. **Sign out before reverting to an older plugin.** Older versions may ignore a team seat and use personal traffic. Rename the saved older installer to `oixclash-old.sh`, upload it to `/tmp` and run `sh /tmp/oixclash-old.sh rollback`. Do not use a version without team support for a team seat.

### Check the update {#verify-update}

Refresh the page and check both versions, the selected plan and enabled state. After a normal upgrade, confirm that a previously enabled service is running. If you signed out before reverting, capture stays off. Sign in again, confirm the plan and enable the service manually. Click **测试连接** (Test connection), then open a direct site and a proxied site from the main LAN. If the previous core is incompatible with your team plan, keep a compatible version rather than switching to personal traffic.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| Offline install reports a platform mismatch or a bad file name | Download the package for the platform the software center reports and remove `(1)` from the file name |
| **运行状态** shows 登录已失效 (sign-in expired) | Click 退出登录 (Sign out), then sign in again |
| Status shows 账号没有可用的套餐 (no active plan) | Renew, then click **保存并应用** |
| Status shows 路由器时间尚未同步 (router time not synchronized), or the log says the time is wrong | Check the time zone and NTP server under **Administration → System**; the plugin starts by itself once the time syncs |
| Not enough memory; the core cannot start | Enable memory optimization, close unneeded plugins, then click **保存并应用**. After a memory failure, the watchdog retries every 30 minutes. |
| Memory optimization is on, but the core is still extracted to RAM | Check JFFS space and the plugin log, free flash space, then save again. Enabling the option alone does not confirm a successful move. |
| The in-plugin updater cannot verify a package | Download the package for your platform and install it offline; do not skip integrity verification. |
| UDP forwarding does not take effect | Click **自检** (Self-check) and look at the TPROXY and policy routing items; firmware without support only loses UDP, TCP stays proxied |
| Conflict with fancyss or MerlinClash | Turn off the other proxy plugin; only one can run |
| The router runs but a device still misbehaves | Check the device's gateway, DNS and IPv6, then the dashboard's connection list |
| The same node is slower through the router than on a phone or computer | • **Check the core architecture**: Click **自检** (Self-check) and check the core—64-bit hnd models should show **使用 arm64 内核** (using the arm64 core); to switch from armv7, install the HND 64-bit package offline. 32-bit models are limited by the CPU.<br>• **Check port filtering**: Speed tests on uncommon ports go direct, so turn off **仅代理常用端口** (Common ports only) temporarily before comparing |

Before contacting support, open **维护与诊断 → 运行诊断** (Maintenance and diagnostics → Run diagnostics), then select **下载脱敏报告** (Download redacted report). Review it for personal information before sharing.
