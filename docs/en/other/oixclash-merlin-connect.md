# oixClash on Merlin: sign in, start and filter nodes

After [choosing and installing the package](/en/other/oixclash-merlin), open oixClash in the software center. Disable other transparent proxies before starting.

## Sign in to oixCloud {#_3-sign-in-to-oixcloud}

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

With a [team token](/en/account/team-member#sign-in), select **登录令牌** (Sign-in token). Check the nodes before enabling the proxy. No plan selection is needed. The switching steps below apply only to website accounts.

**Switching [team seats](/en/account/team-member#switch) reloads nodes and may interrupt LAN connections.** Note the current node first.

Under **配置来源 → 连接套餐** (Configuration source → Connection plan), choose a team seat or **个人** (Personal) and select **切换** (Switch).

<figure class="guide-figure">
  <a href="/illustrations/oixclash-team-en.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="Switch plans on Merlin">
    <img src="/illustrations/oixclash-team-en.svg?v=20261214-51" alt="Switch plans on Merlin" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English labels for reference · The plugin interface is in Chinese</figcaption>
</figure>

Verify the plan and nodes. If you signed in without enabling the proxy, enable it before selecting **测试连接** (Test connection).

### Import an independent subscription without signing in {#subscription}

Available from v0.0.51. **Changing sources interrupts the proxy.** Make sure you can sign back in, then stop the service and sign out. Both plugin and core must support imports. If the core is incompatible, [update it first](/en/other/oixclash-merlin-update#update-merlin).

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

## Turn on the proxy {#_4-turn-on-the-proxy}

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
3. Click **自检** (Self-check), check free JFFS space and available memory, then verify a LAN connection in the next section.

| Change | What to consider |
| --- | --- |
| Store the core and dashboard on JFFS when space permits | Reduces memory used by files but needs more flash space. The proxy process still uses RAM. |
| Use a smaller GeoIP database | Covers only CN and a few other regions. Check matching if custom `GEOIP` rules reference other regions. |
| Set a soft memory target for the core | Earlier collection costs CPU time. Actual usage can exceed the target. It does not guarantee every configuration will run on a 256 MB router. |

After disabling memory optimization, a core already stored on JFFS stays there. A plugin update may also keep the existing storage method.

## Verify with a LAN device {#_5-verify-with-a-lan-device}

<span id="_5-用局域网设备验证"></span>

Under **设备管理 → 展开设备列表** (Device management → Expand device list), check **使用代理** (Use proxy) for the test device. Apply any changes with **保存并应用**.

1. Use the gateway and DNS assigned by the router. To isolate the effect of secure DNS in the browser, note its setting before temporarily turning it off.
2. Visit a site that should go direct and one that needs the proxy.
3. Click **切换节点** (Switch nodes; **打开控制面板** on older versions) (Open Dashboard) and check the destination, matched rule and outbound in the connection list.
4. Restore secure DNS if you changed it, then test again.

Under **设备管理 → 展开设备列表** (Device management → Expand device list), clear **使用代理** (Use proxy) for any device that should connect directly, then select **保存并应用** (Save and apply).

To bypass only mainland China IPs, keep **使用代理** (Use proxy) selected for the device and check [mainland China IP bypass](/en/other/oixclash-bypass#mainland) under **高级设置** (Advanced settings).

The router’s own traffic is not captured. Standard mode covers only the main LAN over IPv4. For guest networks or IPv6 proxying, use [TUN](/en/other/oixclash-network#tun). [Blocking IPv6 bypass](/en/other/oixclash-network#ipv6-bypass) restricts IPv6 instead of proxying it. For browser STUN requests, see [WebRTC leak protection](/en/other/oixclash-network#webrtc). The website’s [IPv4 Only](/en/account/unlock#ipv4-only) affects only the remote node’s exit.

## Nodes, filters and updates {#_6-nodes-filters-and-updates}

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

[Update the plugin or core on Merlin](/en/other/oixclash-merlin-update#updates)

## After the first connection

<span id="连接后的设置"></span>

- [Set router DNS, capture mode or active node](/en/other/oixclash-network)
- [Edit account rules](/en/other/oixclash-rules)
