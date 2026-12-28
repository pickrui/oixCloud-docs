---
description: Bypass destination IPs, CIDRs and ports in oixClash on OpenWrt or Merlin, subscribe to a plain text list and verify direct connections.
---

# oixClash destination IP and port bypass {#bypass}

To reach an office server directly from managed devices while keeping other routes, add the server’s real IP to the bypass list. The firewall forwards matching connections directly, before core rules or Global mode can apply. DNS interception and leak protection remain active.

| Goal | Use |
| --- | --- |
| Exclude one LAN device from capture | On OpenWrt, choose **Direct** for that device under **Devices**. On Merlin, open **设备管理 → 展开设备列表** and clear **使用代理** (Use proxy). Save and apply. Check manual proxy settings on the device separately. |
| Route a domain with changing addresses directly | [Domain rules in an override module](/en/other/oixclash-overrides#rules) |
| Bypass fixed servers or networks | [Manual entries](#manual) or a [bypass list subscription](#list) |
| Bypass one destination port across all servers | [A local module](#ports) |

## Enter bypass destination IPs {#manual}

[Update the plugin and matching core](/en/other/oixclash#updates). Manual entries and local modules require v0.0.56 or later. Bypass list subscriptions require v0.0.64 or later. These settings stay on this router across personal accounts, teams and independent subscriptions.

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

Manual entries, subscriptions and enabled modules are combined and deduplicated. The limits are 256 addresses or networks and 64 ports in total. List subscriptions also count toward [module and size limits](/en/other/oixclash-overrides#refresh).

### What if my bypass list exceeds 256 entries? {#large-lists}

Splitting a list across subscriptions still uses the same limit. For services with changing addresses, try [domain rules](/en/other/oixclash-overrides#rules). These rules may miss connections made directly to an IP address.

For a large game update, you can temporarily bypass the router proxy if **all other apps on that device can also go direct**. Note the original device policy. Saving also checks other edits, so undo any pending changes that exceed the limit or disable the oversized list first. [Set the device to go direct](#bypass), save and apply, then restart the download. Restore the previous policy, save and reconnect when finished. Check any proxy configured on the device separately.

## Verify and troubleshoot {#verify}

1. Close existing connections and reconnect to the destination from the same managed device. If available, check the server’s access records for your direct exit address. Visit a site that normally uses the proxy and confirm its route in [Live connections](/en/other/oixclash#connections). Absence from the connection list alone cannot confirm success.
2. If a domain still uses the proxy, check whether its resolved address is on the list. Bypass matches real addresses only. In Fake-IP mode, [extend the Fake-IP filter](/en/other/oixclash-overrides#dns) for that domain and resolve it again. Keep the Fake-IP pool out of the bypass list.
3. Only [dual-stack TUN](/en/other/oixclash-network#tun) captures IPv6. For a destination with multiple IPv4 or IPv6 addresses, check the address used by each connection.
4. Before rolling back the plugin or core, [export a snapshot and remove incompatible subscriptions](/en/other/oixclash-overrides#rollback).
