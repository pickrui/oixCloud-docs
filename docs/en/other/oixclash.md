---
description: Install oixClash on Merlin or OpenWrt, sign in, verify LAN access and update the plugin or core
---

# oixClash installation and configuration

Choose the guide that matches your router's menus. The packages are not interchangeable. Disable other transparent proxies before enabling oixClash.

| Menu | First installation | Daily use |
| --- | --- | --- |
| LuCI → System → Software | [OpenWrt: script or IPK](/en/other/oixclash-openwrt) | [Devices, DNS and nodes](/en/other/oixclash-openwrt#network) |
| KoolCenter → Software Center → Offline installation | [Merlin: upload the archive](/en/other/oixclash-merlin) | [Capture, DNS and nodes](/en/other/oixclash-network) |

Merlin shortcuts · [Sign in and start](/en/other/oixclash-merlin-connect) · [Back up, update and troubleshoot](/en/other/oixclash-merlin-update)

Already installed? [Set up TUN and guest networks](/en/other/oixclash-network#tun) · [Check WebRTC protection](/en/other/oixclash-network#webrtc) · [Check streaming](#streaming) · [Merge subscriptions](/en/other/oixclash-subscriptions#merge)

For this router only, [bypass mainland China IPs](/en/other/oixclash-bypass#mainland), [bypass destinations or ports](/en/other/oixclash-bypass), [add an override module](/en/other/oixclash-overrides), [subscribe to remote overrides](/en/other/oixclash-overrides#remote) or [transfer a snapshot](/en/other/oixclash-overrides#snapshot).

## Choose a configuration source {#source}

- **oixCloud account or team token:** Sign in to use managed nodes. Team members should [check their sign-in method](#team-plan) first.
- **Independent subscriptions (v0.0.51 and later):** No oixCloud sign-in is needed. Both plugin and core must support imports. Stop the service before switching. See [OpenWrt import](/en/other/oixclash-openwrt#subscription) or [Merlin import](/en/other/oixclash-merlin-connect#subscription).

## Team plans {#team-plan}

Sign in directly with a [team token](/en/account/team-member#sign-in). No plan selection is needed. If you joined with a website account, disable automatic activation at sign-in and select your team on [OpenWrt](/en/other/oixclash-openwrt#team-plan) or [Merlin](/en/other/oixclash-merlin-connect#team-plan).

Usage refreshes automatically while the service runs. A dash indicates unavailable data. Check the selected plan before assuming zero usage.

- **OpenWrt** — **Overview** shows pool usage and **Your usage today**. For your usage this period, open **Account** and check **Your usage** with a team token or a selected team. Automatic refresh stops with the service. Use **Refresh plan** to update manually.
- **Merlin** — The **流量** (Traffic) row shows the shared pool and your own usage this period. Look for **本人本期** with a team token or **本期我用了** with a website account and a team selected.

## Update the oixClash plugin, core or nodes {#updates}

**Save edits and back up first.** Installation can briefly interrupt connections. Check the core version separately after updating the plugin. A lightweight package or in-place upgrade may keep the previous core. Hard-refresh the admin page after updating the core.

On Merlin and OpenWrt, use `alpha-oix-7c9e463` or a later core with [v0.0.66](https://github.com/pickrui/oixclash-merlin/releases/tag/v0.0.66) for [mainland China IP bypass](/en/other/oixclash-bypass#mainland) and [1024 custom bypass entries](/en/other/oixclash-bypass#large-lists). This core also improves recovery from [DNS resolver failures and timeouts](/en/other/oixclash-network#dns-bypass).

Minimum plugin versions are v0.0.52 for TUN, network tools and subscription merging, v0.0.56 for local overrides, v0.0.58 for remote HTTPS modules and v0.0.64 for LAN HTTP sources and bypass list subscriptions. Each feature also requires a compatible core.

From v0.0.65, use [Advanced routing](/en/other/oixclash-lan) on OpenWrt to configure common ports, QUIC blocking and the LAN proxy. Upgrades retain saved choices.

Updating nodes syncs account nodes, groups and rules. Refresh independent subscriptions separately or reimport local files. These actions leave the plugin and core versions unchanged.

- [OpenWrt: Maintenance](/en/other/oixclash-openwrt#update-openwrt)
- [Merlin: Diagnostics, backups and updates](/en/other/oixclash-merlin-update#update-merlin)

### Upload or repair the core manually {#core-upload}

If the router cannot download the core, use a computer or phone to get the original `.gz` for its architecture. **Keep the original name and compression. A plugin archive will not work here. Installation briefly interrupts proxy service.** Save and back up first. If the stored core is missing or damaged, repair it before rebooting even if the copy in memory still runs.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-core-upload-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Check for a core update on Merlin, download the matching archive and upload it">
    <img src="/illustrations/oixclash-merlin-core-upload-en.svg?v=20261223-2" alt="Check for a core update on Merlin, download the matching archive and upload it" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

- **OpenWrt** — For an installed core, open **Maintenance → Check for core updates**. If an update or repair is available, select **Download the matching .gz file** in the dialog. For first installation, select **Install core manually** at the top. This uses the bundled manifest by default. Select **Check again** for an expired link. Select **Upload core**, choose the file and confirm.
- **Merlin** — Expand **诊断、备份与更新 → 内核更新** (Diagnostics, backups and updates → Core update). Select **检查内核更新 → 下载对应内核** (Check for core updates → Download matching core). Select **上传并安装** (Upload and install), choose the original file and confirm.

When using an online check, upload within 24 hours of the successful check. Check again after a router restart, expiry or version change. For a verification failure, get the file specified by the page again. Keep verification enabled.

For **Repair core** (修复内核), you can reinstall a matching file of the same version. This keeps existing rollback and skipped-build records. [Check the installation](#verify-update). If an older plugin cannot repair the core, use the offline path below.

**For an offline plugin upgrade too**, on OpenWrt put the original `.gz` matching this release’s manifest and architecture in a `core/` folder beside `oixclash-openwrt.sh`, then follow the [script installation steps](/en/other/oixclash-openwrt#install). On Merlin use the universal or platform-specific full package for [offline installation](/en/other/oixclash-merlin). An upgrade checks core log redaction support and may keep a compatible core.

## Check the update {#verify-update}

Refresh the page and verify both versions, the plan and service status. Run the connection test and try both a direct and a proxied website from the main LAN.

## Network tools: switch nodes and test latency {#tools}

Enable the service first. On OpenWrt, select **Network tools** at the top of the oixClash page in LuCI. On Merlin, select **网络工具** next to **运行 → 主策略** (Run → Main policy). If the core is incompatible, [check both versions](#updates).

1. Open **Nodes & policies** (节点与策略). Select the manual group that handles the site. Filter by name or protocol, or star nodes for this session.
2. Select **Test** (测速) for one node or **Test filtered nodes** (测速筛选结果) to test individual nodes in sequence. This measures latency, not download speed. It does not switch nodes.
3. Select **Switch** (切换), check for **Active** (当前使用) and start a new connection from a managed device. If the exit has not changed, look at the matched rule in [Live connections](#connections). Switching the main policy does not change other groups.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-tools-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Switch nodes in Network tools">
    <img src="/illustrations/oixclash-openwrt-tools-en.svg?v=20261223-1" alt="Switch nodes in Network tools" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### Check streaming {#streaming}

- **Test a group:** Open **Streaming** (流媒体) and check **Group to check** (检测策略组). It keeps the previously selected group. To test the main policy, select `Proxy`. Then select **Check service** (检测服务) or **Check all services** (检测全部服务).
- **Compare another node:** In **Nodes & policies**, select **Check streaming** (流媒体检测) on a node card. Verify the group and node names before starting. The current selection stays unchanged. **Stop checks** (停止检测) cancels subsequent requests.

The checks access public Netflix, YouTube Premium, Disney+ and Prime Video pages without signing in. Region and test-title results do not confirm membership or playback. If the result is **Inconclusive**, check in the app.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-streaming-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Check the streaming group and read the results">
    <img src="/illustrations/oixclash-openwrt-streaming-en.svg?v=20261223-1" alt="Check the streaming group and read the results" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### Check sites, DNS and exit IP {#checks}

**Network checks → Test site** (网络检测 → 访问检测) requests the listed site through the main policy. This may differ from the route used in Rule mode. Select **DNS** to query the core resolver. If an old answer persists after a DNS change, select **Clear core DNS cache** (清理内核 DNS 缓存) and retry.

Confirming **Check exit IP** (检测出口 IP) contacts `ipify.org` separately from the browser and through the main policy. Addresses are hidden by default. The browser may also use the router proxy, so matching results do not rule out [WebRTC leaks](/en/other/oixclash-network#webrtc).

### Inspect live connections {#connections}

Open **Live connections** (实时连接), revisit the site from the device and filter by device IP or domain. Check the matched rule and outbound. **Disconnecting interrupts that connection and the app may reconnect.** Verify the entry before selecting **Disconnect** (断开) and confirming. Hide device addresses and domains in screenshots.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-live-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Trace a domain to its rule and outbound">
    <img src="/illustrations/oixclash-openwrt-live-en.svg?v=20261223-1" alt="Trace a domain to its rule and outbound" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

This view samples every three seconds while open. It shows up to 96 devices and 36 active connections visible to the core. Filters cover only returned data. Estimated rates are not billing figures. **Activity** (操作记录) keeps up to 100 tool actions. Like favorites and latency results, these last only for this tools session.

## Inspect runtime logs {#runtime-logs}

From v0.0.55, both account mode and independent subscriptions show service starts and stops, configuration changes, updates and common connection failures. Use **Runtime logs** to investigate startup failures. The network tools activity list tracks actions taken on the tools page.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-logs-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Filter runtime logs on OpenWrt and download the current results">
    <img src="/illustrations/oixclash-openwrt-logs-en.svg?v=20261223-2" alt="Filter runtime logs on OpenWrt and download the current results" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. On OpenWrt, select **Runtime logs** on **Overview**. On Merlin, select **运行日志** next to the **运行** switch. Check the latest startup failure first, then events around the incident.
2. While visible, the viewer refreshes about every two seconds. Scrolling up pauses it. Filter by **Error** (错误) or **Warning** (警告). Return to all levels for context and select **Resume** (继续刷新).
3. **Copy logs** (复制日志) and **Download logs** (下载日志) include **only the current filter results**. Select all levels for context. The viewer keeps up to 100 recent redacted events. Review the content before sharing.
4. For repeated OpenWrt disconnects, compare the system boot ID and uptime before and after. A changed ID indicates a router restart. With the same ID and continuous uptime, check core exits, control interface issues and network failures first. A missing shutdown notification alone cannot explain a restart.

**Save any records you need before clearing.** **Clear logs** (清空日志) removes the log and last startup failure. On OpenWrt it also clears diagnostic summaries saved across restarts. Keep a copy before changing accounts, plans or subscription sources too.
