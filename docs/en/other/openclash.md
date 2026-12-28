---
description: Install OpenClash on OpenWrt, sign in, select the integrated profile and verify client traffic
---

# OpenClash installation and configuration

[OpenClash sign-in, import and startup](/en/other/openclash-connect) · [OpenClash updates, filters and troubleshooting](/en/other/openclash-update)

For OpenWrt / LuCI. [Upstream releases](https://github.com/vernesong/OpenClash/releases/latest) provide `.ipk` / `.apk` packages but do not guarantee [oixCloud account integration](/en/other/openclash-connect). Confirm that your installed maintained build includes that entry before following the account workflow. Changing only the core cannot add the account tab to a generic build.

**No oixCloud tab?** If your plan supports a regular subscription, [import its URL](/en/other/openclash-connect#import-url). For managed-only lines, use a build with account sign-in or [choose another supported client](/en/start/choose-client). Changing the core alone cannot add sign-in.

## Firmware and dependency requirements

| Item | Selection |
| --- | --- |
| Firmware | OpenWrt / LuCI with feeds supplying the required kernel modules and dependencies; the router model alone is insufficient. |
| Package manager | `.ipk` for `opkg`, `.apk` for `apk`. The LuCI plugin package is marked `all`; the proxy core still needs the correct CPU architecture. |
| Firewall | Match dependencies to Firewall4 / nftables or Firewall3 / iptables; see the [maintained repository's installation instructions](https://github.com/pickrui/OpenClash/tree/dev#快速开始). |
| Storage and memory | Reserve space for the plugin, core, configurations and runtime cache. Resolve firmware/feed mismatches if matching kernel modules are unavailable. |

## Install or update the plugin {#_1-install-or-update-the-plugin}

1. Existing users should back up under **Services → OpenClash → Plugin Settings → Version Update** first. Backups can contain credentials and subscription URLs.
2. Download the matching package from the relevant release page or the provider of your maintained build: `.ipk` for `opkg` firmware or `.apk` for `apk` firmware. Upload through **System → Software**.
3. Select dependencies for both the package manager and firewall: Firewall4/nftables and Firewall3/iptables require different combinations. Use the corresponding release instructions.
4. Check the CPU build architecture on the update page. To update the plugin, wait for download-address checks, select an available **Plugin** version and wait for the log to finish before refreshing.

The LuCI plugin and proxy core update separately. Updating only the core cannot add a new web menu. For installation failures, inspect the package error, free storage and firmware dependencies.

### Export and restore plugin backups {#restore}

1. In **Plugin Settings → Version Update**, use **Backup File** for settings and cores in ordinary mode. For another architecture, use **Backup Exclude Cores** and install a matching core. **Backup Core** alone cannot restore settings. **In small-flash mode, [save the active core separately](/en/other/openclash-core#save-core) first.**
2. **Restoring replaces covered settings and can interrupt the whole network.** Back up the destination first. Check the source is trusted, the architecture is compatible and space is sufficient. In **Config Manage → Upload File Type**, choose **Backup File**. Upload the full or core-excluded `.tar.gz` backup.
3. Check the success message, running profile, core version and access controls. Device-bound identity and some managed node data do not migrate. Sign in and update the profile if needed, then test from a LAN device.

<figure class="guide-figure">
  <a href="/illustrations/openclash-restore-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Choose the backup file type when restoring plugin settings">
    <img src="/illustrations/openclash-restore-en.svg?v=20261223-3" alt="Choose the backup file type when restoring plugin settings" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

After installation, continue with [OpenClash sign-in, import and startup](/en/other/openclash-connect).
