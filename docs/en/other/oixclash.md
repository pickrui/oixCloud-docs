---
description: Install oixClash on Merlin or OpenWrt, sign in, verify LAN access and update the plugin or core
---

# oixClash installation and configuration

Choose the guide that matches your router's menus. The packages are not interchangeable. Disable other transparent proxies before enabling oixClash.

| Menu | First installation | Daily use |
| --- | --- | --- |
| LuCI → System → Software | [OpenWrt: script or IPK](/en/other/oixclash-openwrt) | [Devices, DNS and nodes](/en/other/oixclash-openwrt#network) |
| KoolCenter → Software Center → Offline installation | [Merlin: upload the archive](/en/other/oixclash-merlin) | [Capture, DNS and nodes](/en/other/oixclash-network) |

## Choose a configuration source {#source}

- **oixCloud account or team token:** Sign in to use managed nodes. Team members should [check their sign-in method](#team-plan) first.
- **Independent subscriptions (v0.0.51 and later):** No oixCloud sign-in is needed. Both plugin and core must support imports. Stop the service before switching. See [OpenWrt import](/en/other/oixclash-openwrt#subscription) or [Merlin import](/en/other/oixclash-merlin#subscription).

## Team plans {#team-plan}

Sign in directly with a [team token](/en/account/team#token). No plan selection is needed. If you joined with a website account, disable automatic activation at sign-in and select your team on [OpenWrt](/en/other/oixclash-openwrt#team-plan) or [Merlin](/en/other/oixclash-merlin#team-plan).

## Update the oixClash plugin, core or nodes {#updates}

Update the plugin for interface changes or the core for network fixes. In account mode, update nodes to sync nodes, groups and rules. Refresh independent subscriptions separately or reimport local files. Save edits and back up first. Installation can briefly interrupt connections.

- [OpenWrt: Maintenance](/en/other/oixclash-openwrt#update-openwrt)
- [Merlin: Diagnostics, backups and updates](/en/other/oixclash-merlin#update-merlin)

## Check the update {#verify-update}

Refresh the page and verify both versions, the plan and service status. Run the connection test and try both a direct and a proxied website from the main LAN.
