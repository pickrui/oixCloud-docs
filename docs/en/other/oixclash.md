---
description: Install oixClash on Merlin or OpenWrt, sign in, verify LAN access and update the plugin or core
---

# oixClash installation and configuration

Choose the guide that matches your router's menus. The packages are not interchangeable. Disable other transparent proxies before enabling oixClash.

| Menu | First installation | Daily use |
| --- | --- | --- |
| LuCI → System → Software | [OpenWrt: script or IPK](/en/other/oixclash-openwrt) | [Devices, DNS and nodes](/en/other/oixclash-openwrt#network) |
| KoolCenter → Software Center → Offline installation | [Merlin: upload the archive](/en/other/oixclash-merlin) | [Capture, DNS and nodes](/en/other/oixclash-network) |

Already installed? [Set up TUN and guest networks](/en/other/oixclash-network#tun) · [Check WebRTC protection](/en/other/oixclash-network#webrtc) · [Check streaming](#streaming) · [Merge subscriptions](/en/other/oixclash-subscriptions#merge)

## Choose a configuration source {#source}

- **oixCloud account or team token:** Sign in to use managed nodes. Team members should [check their sign-in method](#team-plan) first.
- **Independent subscriptions (v0.0.51 and later):** No oixCloud sign-in is needed. Both plugin and core must support imports. Stop the service before switching. See [OpenWrt import](/en/other/oixclash-openwrt#subscription) or [Merlin import](/en/other/oixclash-merlin#subscription).

## Team plans {#team-plan}

Sign in directly with a [team token](/en/account/team#token). No plan selection is needed. If you joined with a website account, disable automatic activation at sign-in and select your team on [OpenWrt](/en/other/oixclash-openwrt#team-plan) or [Merlin](/en/other/oixclash-merlin#team-plan).

## Update the oixClash plugin, core or nodes {#updates}

**Upgrading from an earlier release?** Back up first, then update the plugin. Reload the page and check for a core update too: upgrading the plugin can leave the old core installed. TUN, network tools and subscription merging require plugin v0.0.52 or later and a compatible core (`alpha-oix-c6be295` for this release). Updating nodes alone does not add these features.

Update the plugin for interface changes or the core for network fixes. In account mode, update nodes to sync nodes, groups and rules. Refresh independent subscriptions separately or reimport local files. Save edits and back up first. Installation can briefly interrupt connections.

- [OpenWrt: Maintenance](/en/other/oixclash-openwrt#update-openwrt)
- [Merlin: Diagnostics, backups and updates](/en/other/oixclash-merlin#update-merlin)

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
