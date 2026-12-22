---
description: "Select profiles to restore, compare Compatible and Override, and migrate data using local or WebDAV backups."
---

# Backups, restore and WebDAV

Open **Tools → Backup and Restore**.

## Back up current data first

<figure class="guide-figure">
  <a href="/illustrations/flclash-backup-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Back up before restoring">
    <img src="/illustrations/flclash-backup-en.svg?v=20261223-2" alt="FlClash for oixCloud · Back up before restoring" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

::: warning Back up before restoring
Create a local backup before major changes or restoring another backup, save it somewhere you control and verify success. Backups contain ordinary subscriptions and personal settings; keep them private.
:::

## Choose strategy and scope

<figure class="guide-figure">
  <a href="/illustrations/flclash-restore-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Choose the restore scope">
    <img src="/illustrations/flclash-restore-en.svg?v=20261223-2" alt="FlClash for oixCloud · Choose the restore scope" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

::: warning Check what will be replaced or deleted
Replacing or deleting a profile clears its local history, routing modules, network scenarios, temporary rules, saved filters, tracked apps, favorite nodes and recent selections. Keep a current backup and review the changes before confirming.
:::

1. Under **Options → Restore strategy**, choose **Compatible** or **Override**. Compatible merges data and may update profiles with matching IDs. If a script ID matches, it keeps the original and saves the imported script separately. Override replaces profiles, scripts, rules, custom nodes, modules, resources and icon sets. Items missing from the backup are removed.
2. For local restores, choose the scope before selecting the file. For WebDAV, choose a backup by device and time first, then the scope.

| Scope | Effect |
| --- | --- |
| Select what to restore | **Always uses Compatible**, even if you chose Override. Select individual profiles with their attached rules. Select global rules, scripts, custom nodes, resources and settings separately. Unselected items stay in place. |
| Restore everything except app settings | Restore profiles, scripts, rules and other data using the selected strategy. Keep local app settings. |
| Restore all data | Use the selected strategy and apply the saved app and network settings, even with Compatible. |

For a selective restore, tap ✓ **Preview** after choosing items. For every scope, check the source, strategy, additions, replacements, deletions and name conflicts under **Review changes** before selecting **Restore**.

Restored profiles do not link to scripts automatically. Inspect the script, then select it again under **Profiles → profile menu → Override → Standard → Override script**. Check ports, traffic capture and node selection before testing a connection.

## WebDAV

<figure class="guide-figure">
  <a href="/illustrations/flclash-webdav-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Bind a WebDAV backup location">
    <img src="/illustrations/flclash-webdav-en.svg?v=20261213-1" alt="FlClash for oixCloud · Bind a WebDAV backup location" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. Enter a reachable WebDAV URL and account, preferably over HTTPS.
2. Make a manual backup and confirm a new remote entry.
3. Before restoring, check the strategy, select the intended device/time entry, then choose the scope.
4. Set retention according to how many older copies you need.

Retention affects this device's older WebDAV backups. Backup/restore is not continuous two-way synchronization; saving here does not immediately change another device.

## After moving to another device

The steps below assume stable v0.9.5. Beta builds from v0.9.6-pre.2 can [include the account in one backup](/en/flclash/beta#account). Sync the managed profile after restoring the account.

Grant VPN or administrator permissions again and check ports, app access control and the active profile. Managed-node files are not transferred in portable backups: sign into oixCloud and sync on the new device. Tailscale device identity and auth keys are also excluded from the backup, so authorize again on the new device.

Exported backups omit the WebDAV password. Enter it again on a new device; same-device restore can retain an existing password for the matching server. Preserve the original backup and exact error if restore fails instead of repeatedly overwriting working data.
