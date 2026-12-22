---
description: "iCloud sync and recovery \u2014 setup, practical steps and troubleshooting"
---

# iCloud sync and recovery

For iPhone / iPad. Apple TV publishing has a separate switch.

::: tip Align versions first
Use compatible versions of oixFlow and check that **iCloud Sync** is available on each device.
:::

## Enable sync

<figure class="guide-figure">
  <a href="/illustrations/oixflow-sync-en.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · Choose what iCloud syncs">
    <img src="/illustrations/oixflow-sync-en.svg?v=20261123-1" alt="oixFlow · Choose what iCloud syncs" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. Use the same Apple Account and confirm iCloud works.
2. First enable the iCloud Sync switch on the main **Settings** page, then open **iCloud Sync** to select the categories you need.
3. Use **Sync Now**, wait for completion and check another device.
4. Verify with one recognizable configuration before reorganizing many items.

Categories cover proxies, rules, modules, MITM, automation, settings and accounts. The MITM category syncs rule sets; each device keeps its own certificate. Account certificates are managed separately under **Settings → MITM → MITM Certificates**. Disabling a category stops its transport without automatically deleting its local contents.

Account sync does not transfer the selected team seat or its managed nodes. After signing in on another device, [select the team there](/en/oixflow/connect#team-plan).

## Folders and newer data {#folder-sync}

Node folders belong to the **Proxies** sync category. Before using folders, install a folder-capable build on each iPhone/iPad that needs to read them.

On the first upgrade to a folder-capable build, devices syncing **Proxies** fetch that sync zone again. Once folder records exist in iCloud, older builds that cannot read them skip those records and report that an update is required. This does not call for deleting cloud data or adding every node again.

Check each device's version and release channel, preserve the existing complete data, then update, use **Sync Now**, and verify folder names and members. A device that cannot upgrade cannot validate sync of the new feature. Apple TV display and sync remain limited to what its own version supports.

## Account changes and recovery

After an Apple Account change or cloud deletion, review the recovery choices.

| Choice | Effect on data |
| --- | --- |
| Upload and Merge | Adds local content to the cloud |
| Use iCloud Data | Replaces local content in enabled categories with the cloud version, including empty categories |

::: warning Identify the data to keep before replacing
First identify the device that retains complete data. Repeatedly deleting cloud data on every device is not a troubleshooting procedure.
:::

## Configuration History and encrypted backups {#configuration-history}

On iPhone or iPad, open **Settings → Configuration History**. History covers routing rules, policy groups, network profiles and matching order. Keep separate copies of account details, nodes, node subscriptions, and the sources for modules and scripts. Record global DNS and other settings.

- **Save** — Select **Save Current Version**. If the routing configuration matches the latest version, no new entry is created. The device keeps up to 30 days, 10 versions or 32 MB in total, whichever limit comes first.
- **Export** — The file contains the current routing configuration only. It excludes the version list. Before updating or changing devices, open **Encrypted Backup**. Enter and confirm a password of at least 12 characters. Select **Export Backup** and save the `.oixbackup` file outside the app. Keep the password separately.
- **Restore** — Select a version or open **Encrypted Backup**, enter the original password and select **Import Backup**. Review the differences, select **Restore** and confirm. **Current Version** means no restore is needed. With sync enabled, restored changes may reach other devices.

Keep the old device intact until you confirm the restore on the new one. Before importing, check that the original nodes, subscriptions and rule sources are available. Recreating an item with the same name may give it a different ID. Changes to network profile DNS or health check URLs can also prevent import.

## Recently Deleted

Nodes and subscriptions deleted locally remain recoverable for three days. This recovery list is device-local and does not sync. Restoring an item does not restore your former connection selection.

## Apple TV

Enable **Sync to Apple TV** on the iPhone or iPad and iCloud sync on the TV. The TV receives personal nodes, subscriptions, chains, groups, rule sets and account state. It keeps its own connection and routing settings and does not receive modules. [Select and refresh managed team nodes on the TV](/en/oixflow/apple-tv#team-plan).

## Check sync in order

1. Add a recognizable ordinary node or rule on the device with complete data, then use **Sync Now**.
2. On the other device, confirm the same Apple Account, main sync switch and relevant category, then sync.
3. Verify the item's contents before testing connectivity. Configuration sync does not complete system VPN permission or Tailscale authorization on another device.
4. For one missing category, check its switch. For TV-only failures, check both **Sync to Apple TV** and the TV's own switch.

Recently Deleted recovers local node/subscription deletions; it does not restore an entire cloud account or replace keeping a copy before bulk edits. Identify the device holding the desired version before choosing a replacement operation such as **Use iCloud Data**.
