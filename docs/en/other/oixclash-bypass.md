---
description: Set up mainland China IP bypass on Merlin or OpenWrt, check IPv4 and IPv6 coverage, and bypass specific IPs, networks or ports.
---

# oixClash mainland China IPs and custom bypass lists {#bypass}

For sites hosted in mainland China, check **Bypass mainland China IPs** first. For a specific office server, add its real IP instead. Both settings apply to traffic the router captures. DNS interception and leak protection remain active.

| Goal | Use |
| --- | --- |
| Bypass mainland China IPs or include them in Global mode | [Mainland China IP settings](#mainland) |
| Exclude one LAN device from capture | On OpenWrt, choose **Direct** for that device under **Devices**. On Merlin, open **设备管理 → 展开设备列表** and clear **使用代理** (Use proxy). Save and apply. Check manual proxy settings on the device separately. |
| Route a domain with changing addresses directly | [Domain rules in an override module](/en/other/oixclash-overrides#rules) |
| Bypass fixed servers or networks | [Manual entries](#manual) or a [bypass list subscription](#list) |
| Bypass one destination port across all servers | [A local module](#ports) |

## Bypass mainland China IPs {#mainland}

**On by default. Upgrades preserve an explicit off setting.** The router forwards connections to real IPs on the list directly, even in Global mode. These connections skip the core and do not appear in Live connections. To send these connections to the core, turn this option off and choose Rule or Global mode.

1. [Check the plugin and core versions](/en/other/oixclash#updates). On Merlin, open **软件中心 → oixClash → 高级设置 · 代理、DNS 与规则** (Software Center → oixClash → Advanced settings). On OpenWrt, open **Services → oixClash → Devices → Advanced routing**.
2. Select or clear **Bypass mainland China IPs** (大陆 IP 直连), review pending edits and select **Save & apply** (保存并应用). With the service running and bypass enabled, check **Overview** (运行状态) for the loaded IPv4 network count. [Dual-stack TUN](/en/other/oixclash-network#tun) also shows the IPv6 count.
3. Resolve the domain again on your device and [test a new connection](#verify). If it still goes direct after you turn bypass off, check device policies, custom bypass entries and [common port settings](/en/other/oixclash-lan#ports).

The geo-lite lists bundled with v0.0.66 contain 5,497 IPv4 networks and 2,016 IPv6 networks. They use none of your [custom bypass allowance](#large-lists). While the service runs with bypass enabled, it checks daily and validates each list separately. Counts can change after updates. If a list adds or removes more than 0.5% of the bundled address count, the router keeps the previous list. The other list can still update. If the download fails, the router uses the last valid copy or the bundled list.

If bypass shows as inactive, check [runtime logs](/en/other/oixclash#runtime-logs). On older firewalls without `ipset` support, the core handles the affected traffic. For Fake-IP or Play Store issues, see [real and virtual addresses](/en/other/oixclash-network#dns-bypass).

## Enter bypass destination IPs {#manual}

[Check the bypass limits](#large-lists) and [update the plugin and matching core](/en/other/oixclash#updates). Manual entries and local modules require v0.0.56 or later. Bypass list subscriptions require v0.0.64 or later. These settings stay on this router across personal accounts, teams and independent subscriptions.

- **Merlin** — Open **软件中心 → oixClash → 高级设置 · 代理、DNS 与规则 → 覆写与绕过** (Software Center → oixClash → Advanced settings → Overrides and exclusions).
- **OpenWrt** — Go to **Services → oixClash → Overrides → Overrides and exclusions**.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-bypass-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Enter destination IPs or subscribe to a bypass list on Merlin">
    <img src="/illustrations/oixclash-merlin-bypass-en.svg?v=20261223-2" alt="Enter destination IPs or subscribe to a bypass list on Merlin" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. In **Bypass destination IPs** (绕过目标 IP), enter real destination IPs or CIDRs. Replace these documentation addresses with your own. Separate entries with line breaks, spaces or commas. The manual field discards comments after `#`.

   ```text
   203.0.113.5
   198.51.100.0/24
   2001:db8::/48
   ```

2. **Review pending device and network edits** because **Save & apply** (保存并应用) commits them too. Reopen the page, check the saved addresses and [test new connections](#verify).
3. To undo a bypass, remove its entry and apply. Check enabled modules and subscriptions for other entries covering the same address.

## Subscribe to a bypass list {#list}

For a list shared across routers, host a plain text file on a trusted server using the example above. Keep it nonempty and omit `[General]`, domain names, ports and rules. Invalid addresses, Fake-IP ranges or other directives cause the whole update to fail.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-bypass-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Add a bypass list below the manual IP field and set its update interval on OpenWrt">
    <img src="/illustrations/oixclash-openwrt-bypass-en.svg?v=20261223-2" alt="Add a bypass list below the manual IP field and set its update interval on OpenWrt" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. Below the manual field, select **Subscribe to a bypass list** (订阅绕过 IP). Enter a name and public raw HTTPS URL. For a LAN server, check [LAN HTTP restrictions](/en/other/oixclash-overrides#lan) first and grant trust only for that source.
2. The default is 1440 minutes. Enter an integer from 15 to 10080, or `0` for manual updates only. Enable the list, review drafts and select **Save & apply** for the first download and validation.
3. After editing the hosted file, select **Update now** (立即更新) on the saved, enabled list. Check the result. Failed updates keep the last valid copy. See [update troubleshooting](/en/other/oixclash-overrides#refresh).
4. Disabling or removing a list and applying leaves manual entries and other modules active. An [override snapshot](/en/other/oixclash-overrides#snapshot) converts the list into a static module. Importing it does not start downloads.

## Bypass destination ports with a module {#ports}

**A port bypass applies to all destinations.** This example bypasses the listed addresses and, independently, all connections to destination port `5349`. Delete the port line for addresses only or the address line for a port only.

Open [Local override modules](/en/other/oixclash-overrides#rules), select **Add module**, paste and edit the example, enable it, review drafts and select **Save & apply**.

```ini
[General]
WAN_AC_BLACK_IPS = 203.0.113.5,198.51.100.0/24
WAN_AC_BLACK_PORTS = 5349
```

You can bypass up to 64 destination ports. IP addresses and networks have a separate limit.

## What if my bypass list exceeds 1024 entries? {#large-lists}

If you still see a 256-entry limit, [update the plugin and core](/en/other/oixclash#updates) and hard-refresh the admin page. From v0.0.66, manual entries, enabled IP subscriptions and enabled override modules share a limit of **1024 unique addresses or networks**.

- An address and its `/32` (IPv4) or `/128` (IPv6) form count once. Different prefixes count separately even if they overlap. Remove entries already fully covered by another network in the same list.
- Manual entries can use up to 48 KiB. Each remote file can use up to 64 KiB. IP subscriptions also count toward [module and total size limits](/en/other/oixclash-overrides#refresh). Check file sizes even if the entry count fits.

Splitting a list across subscriptions still uses the same limit. For services with changing addresses, try [domain rules](/en/other/oixclash-overrides#rules). These rules may miss connections made directly to an IP address.

For a large game update, you can temporarily bypass the router proxy if **all other apps on that device can also go direct**. Note the original device policy. Saving also checks other edits, so undo any pending changes that exceed the limit or disable the oversized list first. [Set the device to go direct](#bypass), save and apply, then restart the download. Restore the previous policy, save and reconnect when finished. Check any proxy configured on the device separately.

## Verify and troubleshoot {#verify}

1. Close existing connections and reconnect to the destination from the same managed device. If available, check the server’s access records for your direct exit address. Visit a site that normally uses the proxy and confirm its route in [Live connections](/en/other/oixclash#connections). Absence from the connection list alone cannot confirm success.
2. If a domain still uses the proxy, check whether its resolved address is on the list. Bypass matches real addresses only. In Fake-IP mode, [extend the Fake-IP filter](/en/other/oixclash-overrides#dns) for that domain and resolve it again. Keep the Fake-IP pool out of the bypass list.
3. Only [dual-stack TUN](/en/other/oixclash-network#tun) captures IPv6. For a destination with multiple IPv4 or IPv6 addresses, check the address used by each connection.
4. Before rolling back the plugin or core, [export a snapshot and remove incompatible subscriptions](/en/other/oixclash-overrides#rollback).
