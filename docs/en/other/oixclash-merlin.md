# oixClash on Merlin {#merlin}

Disable other transparent proxies first. For LuCI, see [OpenWrt](/en/other/oixclash-openwrt).

Use router mode, not AP or repeater mode. You need Merlin or modified stock firmware with the KoolCenter software center. Visit the [download center](https://oixcloud.com/client#router) or [latest stable release](https://github.com/pickrui/oixclash-merlin/releases/latest). Choose **`oixclash_merlin.tar.gz`** if available. No CPU selection is needed: go straight to [step 2](#_2-install-offline). If the archive is missing, the software center is older or storage is limited, use the platform packages below.

## 1. Choose the package

<span id="_1-选择安装包"></span>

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

Online updates prefer a lightweight package that reuses a compatible core. If the core is missing or incompatible, the updater switches to the full package. After a lightweight update, open [Core updates](#update-merlin) to check the [required core version](/en/other/oixclash#updates).

If the installer reports insufficient space, it preserves the previous version and settings. Free the amount of space shown in the log and try again. Models with 512 MB of RAM or more can use the defaults; smaller models, including 256 MB routers, can use [memory optimization](#low-memory), available from 0.0.3. In normal mode, extracting the core into RAM consumes memory in addition to the running proxy, GeoIP data and dashboard. The amount depends on the build and architecture.

## 2. Install offline

<span id="_2-离线安装"></span>

1. Open **软件中心 → 离线安装** (Software Center → Offline Install) and upload the downloaded package.
2. Keep the file name. Remove any `(1)` a browser adds to repeated downloads, or the software center refuses the package.
3. When the installation finishes, return to the software center and open oixClash.

If the platform does not match, the software center says so and stops; install the package for your platform instead.

## 3. Sign in to oixCloud

<span id="_3-登录-oixcloud"></span>

Sign in under **配置来源** (Configuration source), or skip sign-in and [import an independent subscription](#subscription).

<figure class="guide-figure">
  <a href="/illustrations/oixclash-login-en.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="oixClash · Sign in to oixClash">
    <img src="/illustrations/oixclash-login-en.svg?v=20261214-51" alt="oixClash · Sign in to oixClash" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

Members who joined with website accounts should select **仅登录** (Sign in only), then [choose the team plan](#team-plan) before enabling the proxy.

On newer versions, enter your email and password or use a sign-in token and click **登录并启用** (Sign in and enable). To sign in only, uncheck **登录后自动启用** and click **仅登录**. The available methods are:

- **登录令牌** (sign-in token) — paste a team token or the full [Access Token shown when you create it](/en/account/access-tokens#manual-token), then use the sign-in button.
- **邮箱和密码** (email and password) — enter your oixCloud email and password, then use the sign-in button. The password is used only for this sign-in.
- **Google 登录** (Google sign-in) — open the plugin at the router’s LAN address or `router.asus.com`. Click **Google 登录**, allow the pop-up and choose the email of your existing oixCloud account. Keep the router page open until your account appears.

After signing in, the page shows the account, plan, expiry date and traffic. The router can then load managed nodes without device approval. The first sign-in sends a new-device alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval).

### Switch team plans {#team-plan}

With a [team token](/en/account/team#token), select **登录令牌** (Sign-in token). Check the nodes before enabling the proxy. No plan selection is needed. The switching steps below apply only to website accounts.

**Switching [team seats](/en/account/team#switch) reloads nodes and may interrupt LAN connections.** Note the current node first.

Under **配置来源 → 连接套餐** (Configuration source → Connection plan), choose a team seat or **个人** (Personal) and select **切换** (Switch).

<figure class="guide-figure">
  <a href="/illustrations/oixclash-team-en.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="Switch plans on Merlin">
    <img src="/illustrations/oixclash-team-en.svg?v=20261214-51" alt="Switch plans on Merlin" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English labels for reference · The plugin interface is in Chinese</figcaption>
</figure>

Verify the plan and nodes. If you signed in without enabling the proxy, enable it before selecting **测试连接** (Test connection).

### Import an independent subscription without signing in {#subscription}

Available from v0.0.51. **Changing sources interrupts the proxy.** Make sure you can sign back in, then stop the service and sign out. Both plugin and core must support imports. If the core is incompatible, [update it first](#update-merlin).

1. Under **配置来源** (Configuration source) in Software Center → oixClash, open **独立订阅 → 导入订阅或托管配置** (Independent subscriptions → Import subscription or hosted configuration).
2. Enter a descriptive name. Supply either a public HTTPS subscription URL or a local file, not both. Only use trusted sources. Never put the URL in the name.
3. Select **导入订阅** (Import subscription). **Importing does not start the service.** Select **使用** (Use) in the list, verify the active source, then enable the service and test a LAN connection.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-subscription-en.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="Merlin: import an independent subscription">
    <img src="/illustrations/oixclash-subscription-en.svg?v=20261214-51" alt="Merlin: import an independent subscription" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

- **Import failed:** Keep up to eight profiles, each no larger than 1 MiB. Use a self-contained Clash/Mihomo YAML or a compatible list of node links, optionally Base64-encoded. Third-party DNS, scripts and external providers are not loaded. Ask for a simplified profile if nodes, groups or rules are incompatible.
- **Refresh:** Remote subscriptions default to daily updates. Only the active source updates automatically while running. Failed refreshes keep the last saved profile. Select **更新订阅** (Refresh subscription) for a manual update. Reimport local files.
- **Return to your account:** Stop the service, select **切回 oixCloud** (Switch to oixCloud) and sign in again. Independent subscriptions do not sync account plans, node filters or account rules. Settings backups exclude subscription URLs and node credentials.

From v0.0.52 with a matching core, [filter or merge subscriptions](/en/other/oixclash-subscriptions#merge), add [local priority rules](/en/other/oixclash-subscriptions#local-rules) or attach a [remote rule set](/en/other/oixclash-subscriptions#remote-rules). Importing a profile still does not load external providers embedded in its YAML.

## 4. Turn on the proxy

<span id="_4-开启代理"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixclash-running-en.svg?v=20261214" target="_blank" rel="noopener" aria-label="oixClash · Enable proxying and optimize memory">
    <img src="/illustrations/oixclash-running-en.svg?v=20261214" alt="oixClash · Enable proxying and optimize memory" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

1. If not already running, turn on the switch under **运行** (Run). Newer versions apply saved settings immediately. On older versions click **保存并应用** (Save and Apply).
2. Wait for the log to report a successful start. The first run also downloads GeoIP data and takes a moment.
3. **运行状态** (Status) shows the core as running with its version. This confirms startup; verify a LAN connection in the next section.

By default, oixClash captures main-LAN DNS and eligible TCP according to device and port settings. From 0.0.14, **高级设置 → 仅代理常用端口** (Advanced settings → Common ports only) is enabled by default: common web/mail destination ports are captured and other real-address ports normally go direct. Fake-IP connections still reach the core. An existing disabled setting is preserved.

For a game, call or other service using uncommon ports, disable **仅代理常用端口** if needed and save. TUN enables UDP automatically. In Standard mode, UDP requires **UDP 转发** (UDP forwarding); check whether UDP is captured, restricted or not captured before testing. Without UDP forwarding, keep **屏蔽 QUIC** (Block QUIC) on. Only apps with fallback support may retry over TCP.

Port filtering cannot identify every BT/P2P transfer; downloads on common ports can still use the proxy. Device bypass, DNS capture and QUIC blocking retain their own settings, so the UDP switch alone does not establish capture. QUIC blocking does not affect private networks such as the LAN or a VPN.

For manual proxy settings, check [how Merlin LAN authentication affects SOCKS5 UDP](/en/other/oixclash-lan#merlin) first.

### Small-memory routers {#low-memory}

On newer versions, expand **高级设置 · 代理、DNS 与规则** for memory and network options. Find diagnostics, backups and updates under **诊断、备份与更新**.

From oixClash 0.0.3, **内存优化** (Memory Optimization) turns on automatically at first installation when detected total memory is below 384 MB. Upgrades preserve an existing choice. You can also change it under **高级设置 → 内存优化**.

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

<span id="_5-用局域网设备验证"></span>

Under **设备管理 → 展开设备列表** (Device management → Expand device list), check **使用代理** (Use proxy) for the test device. Apply any changes with **保存并应用**.

1. Use the gateway and DNS assigned by the router. To isolate the effect of secure DNS in the browser, note its setting before temporarily turning it off.
2. Visit a site that should go direct and one that needs the proxy.
3. Click **切换节点** (Switch nodes; **打开控制面板** on older versions) (Open Dashboard) and check the destination, matched rule and outbound in the connection list.
4. Restore secure DNS if you changed it, then test again.

Under **设备管理 → 展开设备列表** (Device management → Expand device list), clear **使用代理** (Use proxy) for any device that should connect directly, then select **保存并应用** (Save and apply).

To bypass only mainland China IPs, keep **使用代理** (Use proxy) selected for the device and check [mainland China IP bypass](/en/other/oixclash-bypass#mainland) under **高级设置** (Advanced settings).

The router’s own traffic is not captured. Standard mode covers only the main LAN over IPv4. For guest networks or IPv6 proxying, use [TUN](/en/other/oixclash-network#tun). [Blocking IPv6 bypass](/en/other/oixclash-network#ipv6-bypass) restricts IPv6 instead of proxying it. For browser STUN requests, see [WebRTC leak protection](/en/other/oixclash-network#webrtc). The website’s [IPv4 Only](/en/account/unlock#ipv4-only) affects only the remote node’s exit.

## 6. Nodes, filters and updates

<span id="_6-节点、筛选与更新"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixclash-filter-en.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="Node Filter beside the oixClash account and Update Nodes at the bottom">
    <img src="/illustrations/oixclash-filter-en.svg?v=20261214-51" alt="Node Filter beside the oixClash account and Update Nodes at the bottom" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

- [Network tools](/en/other/oixclash#tools): next to **主策略**, open **网络工具** to test nodes, [check streaming](/en/other/oixclash#streaming) or [inspect live connections](/en/other/oixclash#connections)
- **Switch nodes**: click **切换节点** (Switch nodes; **打开控制面板** on older versions) and pick a node in a proxy group; the choice survives restarts.
- **Filter nodes:** The [owner assigns team lines](/en/account/team#manage). For your own plan, use **节点筛选** (Node Filter) beside the account. Preview and save on the website, then return to the plugin, click **更新节点** (Update Nodes) and check the dashboard. A running plugin also updates daily. A stopped plugin fetches nodes the next time you enable it.
- **刷新** (Refresh) beside the account updates plan and traffic details. The node filter follows the subscription URL used by the router. [Subscriptions and filters](/en/account/subscriptions).

[Update the plugin or core on Merlin](#updates)

### Back up and restore local settings {#settings-backup}

1. Under **本机设置备份** (Local settings backup), select **导出已保存设置** (Export saved settings). The file includes switches, device policies, notes, DNS, bypass destinations and [module snapshots](/en/other/oixclash-overrides#snapshot), not account credentials, LAN proxy credentials or account rules.
2. Preserve any unsaved edits first. Select **导入备份文件** (Import backup), review the differences and select **载入为草稿** (Load as draft). This replaces the draft without changing the running proxy.
3. Check the draft, click **保存并应用** (Save and apply) and verify service status and device traffic. If saved settings cannot be read, wait for the automatic retry rather than configuring from the displayed defaults.

If applying fails, check the recovery message. For **设置恢复失败** (Settings recovery failed), use **诊断、备份与更新 → 重试恢复设置** (Diagnostics, backups and updates → Retry settings recovery). **设置已恢复，内核恢复失败** means the settings are back but the core did not restart. Check core status and logs separately.

## After the first connection

<span id="连接后的设置"></span>

- [Set router DNS, capture mode or active node](/en/other/oixclash-network)
- [Edit account rules](/en/other/oixclash-rules)

## Update oixClash: plugin, core or nodes {#updates}

**Choose the right update.** Update the plugin for interface changes and features. Update the core for fixes to network processing or resource use. A plugin upgrade can keep the existing core. In account mode, **更新节点** (Update nodes) refreshes nodes, groups and rules without upgrading either component.

Connections may be interrupted. Save pending edits, export a backup and note the plugin version, core version and selected plan. Choose a time when a short interruption is acceptable.

If download or startup fails, [check runtime logs](/en/other/oixclash#runtime-logs) or [upload and repair the core](/en/other/oixclash#core-upload).

After upgrading, hard-refresh the admin page and [check both versions](/en/other/oixclash#updates). If the page still reports corrupt overrides, keep your data and draft intact. Before rolling back, [export a snapshot and check the older version’s size limits and subscription support](/en/other/oixclash-overrides#rollback).

### Update on Merlin {#update-merlin}

1. **Plugin:** click **检查更新** (Check for updates) by the version number, or open **诊断、备份与更新 → 插件更新 → 重新检查更新**. Review the notes, click **更新到 x.y.z** (Update to x.y.z), then refresh the page after installation.
2. **Core:** under **内核更新** (Core updates), click **检查内核更新** and then **更新到…** if available. Checking alone does not install anything. If the new core fails and a backup is available, select **回退上一版内核** (Revert to previous core).
3. If the old plugin cannot update online, get a full package from [Merlin installation](#merlin) and install over the old version via **软件中心 → 离线安装**. Never bypass a failed integrity check. Download again and compare the SHA256 for that release.

Silent automatic updates are on by default, even when the proxy is off. Between 02:00 and 05:00 router time, combined upload and download across the main LAN and all managed guest networks must average below 64 KiB/s in each of five consecutive minutes. The router checks again after downloading. Panel activity, missing traffic data or a change of interfaces postpones installation. Turn the option off to keep notifications but require manual confirmation.

**Sign out before reverting to an older plugin.** A version without team support could use personal data instead.

### Check the update {#verify-update}

Refresh the page and check both versions, the selected plan and enabled state. After a normal upgrade, confirm that a previously enabled service is running. If you signed out before reverting, capture stays off. Sign in again, confirm the plan and enable the service manually. Click **测试连接** (Test connection), then open a direct site and a proxied site from the main LAN. If the previous core is incompatible with your team plan, keep a compatible version rather than switching to personal traffic.

## Troubleshooting

<span id="常见问题"></span>

| Symptom | Next step |
| --- | --- |
| Offline install reports a platform mismatch or a bad file name | Download the package for the platform the software center reports and remove `(1)` from the file name |
| **运行状态** shows 登录已失效 (sign-in expired) | Click 退出登录 (Sign out), then sign in again |
| Status shows 账号没有可用的套餐 (no active plan) | Renew, then click **保存并应用** |
| Status shows 路由器时间尚未同步 (router time not synchronized), or the log says the time is wrong | Check the time zone and NTP server under **Administration → System**; the plugin starts by itself once the time syncs |
| Not enough memory; the core cannot start | Enable memory optimization, close unneeded plugins, then click **保存并应用**. After a memory failure, the watchdog retries every 30 minutes. |
| Memory optimization is on, but the core is still extracted to RAM | Check JFFS space and the plugin log, free flash space, then save again. Enabling the option alone does not confirm a successful move. |
| The in-plugin updater cannot verify a package | Download the package for your platform and install it offline; do not skip integrity verification. |
| UDP forwarding fails in Standard mode | Click **自检** (Self-check) and look at the TPROXY and policy routing items; firmware without support only loses UDP, TCP stays proxied |
| Conflict with fancyss or MerlinClash | Turn off the other proxy plugin; only one can run |
| The router runs but a device still misbehaves | Check the device's gateway, DNS and IPv6, then the dashboard's connection list |
| The same node is slower through the router than on a phone or computer | • **Check the core architecture**: Click **自检** (Self-check) and check the core—64-bit hnd models should show **使用 arm64 内核** (using the arm64 core); to switch from armv7, install the HND 64-bit package offline. 32-bit models are limited by the CPU.<br>• **Check port filtering**: Speed tests on uncommon real-address ports may go direct, so turn off **仅代理常用端口** (Common ports only) temporarily before comparing |

Before contacting support, open **诊断、备份与更新 → 运行诊断** (Diagnostics, backups and updates → Run diagnostics), then select **下载脱敏报告** (Download redacted report). Review it for personal information before sharing.
