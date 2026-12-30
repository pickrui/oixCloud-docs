---
description: "Choose iCloud categories, restore selected history items or export a full encrypted backup."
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

On iPhone or iPad, open **Settings → Configuration History**. If you see a list of categories when restoring, select just the ones you need. Save a full backup outside the app before switching devices or changing signing details.

**Roll back settings on this device**

Select **Save Current Version**. History covers routing rules, policy groups, network profiles, matching order, global DNS, Strict DNS, Allow System DNS Fallback, Skip DNS Lookups for Routing and IPv6 options. Identical versions are skipped. The device keeps up to 30 days, 10 versions or 32 MB in total, whichever limit comes first.

Return to the list and select the earlier version. Review changes and deselect unwanted categories. Selected rules and settings will be replaced and changes may sync to other devices. Tap **Restore**, confirm and test a new request. Local rollback requires no exported file.

**Export an encrypted file**

1. Open **Encrypted Backup**. Enter and confirm a password of at least 12 characters.
2. Leave **Full Backup** on and select **Export Backup**. This also saves eligible personal nodes, chains, folders, node subscriptions, rule sources, scripts and modules.
3. Save the `.oixbackup` file to Files or iCloud Drive. Keep the password separately. The file may contain proxy credentials and subscription links. Keep it private.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-full-backup-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Export a full backup before switching devices or signing again">
    <img src="/illustrations/oixflow-full-backup-en.svg?v=20261223-2" alt="Export a full backup before switching devices or signing again" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

The file contains the current configuration. It excludes the version list, sign-in state, managed nodes, Tailscale nodes and device keys. **A chain that directly references even one excluded node is omitted in full.** Folders keep only exportable members and may be empty. Before migrating, note the nodes in each affected chain, their order and any other app preferences.

Turn off **Full Backup** to export a routing-only file for older versions. The new version can import older files and keeps local settings for categories they lack.

**Choose what to restore**

1. Select a version, or open **Encrypted Backup**, enter the original password and select **Import Backup** to choose a file.
2. Review the differences and turn off categories you want to keep unchanged. **Current Version** means there are no changes. Selected routing and settings will be replaced. Personal items merge by ID, preserving other local items. Changes may sync to your other devices.
3. Select **Restore** and confirm. New or replaced scripts and modules start disabled. Automatic updates for imported subscriptions start off. Review these items before enabling them. Reopen the app and check folder members, add any missing nodes, rebuild omitted chains in the original order and verify the exit before retiring your old device.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-restore-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Review changes by category before restoring">
    <img src="/illustrations/oixflow-restore-en.svg?v=20261223-1" alt="Review changes by category before restoring" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

If a policy is unavailable, check its nodes, subscriptions and policy groups. Restore related categories together when needed. Identical names can have different IDs. Older routing files also require matching rule sources, private DNS endpoints in network profiles and health check URLs.

## Recently Deleted

Nodes and subscriptions deleted locally remain recoverable for three days. This recovery list is device-local and does not sync. Restoring an item does not restore your former connection selection.

## Apple TV

Enable **Sync to Apple TV** on the iPhone or iPad and iCloud sync on the TV. The TV receives personal nodes, subscriptions, chains, groups, rule sets and account state. It keeps its own connection and routing settings and does not receive modules. [Select and refresh managed team nodes on the TV](/en/oixflow/apple-tv#team-plan).

See the [Apple TV guide](/en/oixflow/apple-tv).

## Check sync in order

1. Add a recognizable ordinary node or rule on the device with complete data, then use **Sync Now**.
2. On the other device, confirm the same Apple Account, main sync switch and relevant category, then sync.
3. Verify the item's contents before testing connectivity. Configuration sync does not complete system VPN permission or Tailscale authorization on another device.
4. For one missing category, check its switch. For TV-only failures, check both **Sync to Apple TV** and the TV's own switch.

Recently Deleted recovers local node/subscription deletions; it does not restore an entire cloud account or replace keeping a copy before bulk edits. Identify the device holding the desired version before choosing a replacement operation such as **Use iCloud Data**.
