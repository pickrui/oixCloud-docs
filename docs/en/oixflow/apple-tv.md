---
description: "Install oixFlow on Apple TV, choose local or mirrored settings and manage chains."
---

# Apple TV setup and sync

Related guides · [Surge for iPhone and iPad](/en/other/surge-ios) · [Third-party clients on Apple TV](/en/other/apple-tv)

TV focuses on remote-friendly node selection and connections, not every iPhone/iPad editing feature.

## Installation and system requirements

Apple TV requires tvOS 18.0 or later, and the iPhone / iPad publishing the account and configuration must run iOS / iPadOS 18.0 or later.

### Sign and install the TV app {#self-sign}

1. Download `oixFlow-TV.ipa` for Apple TV from the [Software Center](https://oixcloud.com/client#apple) and import it into a tvOS signing tool. For renewals, keep the installed app and reuse the signing team, both Bundle IDs and the existing App Group.
2. Select your valid certificate and open the **tvOS provisioning profiles**. Enter the main app’s Bundle ID for oixFlow. Keep the VPN extension and check its own Bundle ID and profile. If there is only one field, enter the main app’s ID and check that the tool assigns a separate extension profile. [See examples of full App IDs and Bundle IDs](./connect#bundle-id).
3. Check that both tvOS profiles allow Packet Tunnel and **both targets are entitled to the same App Group**. If either capability is missing, obtain matching profiles before signing.
4. Select **Sign**, then install on Apple TV. Install over your existing self-signed copy. If prompted to uninstall, stop and check your signing settings. Allow the VPN configuration on first connection.

If the signature lacks iCloud support, [import manually](#manual-import). Managed account sync requires iCloud. Without a suitable signature, use a [third-party TV app](/en/other/apple-tv) and check [DNS for Fusion](/en/account/fusion-dns#fusion-dns).

The steps below apply to an Apple TV with oixFlow installed. Managed account sync requires iCloud sync support on both devices.

## Receive configuration


<figure class="guide-figure">
  <a href="/illustrations/apple-tv-sync-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Enable sync in TV settings">
    <img src="/illustrations/apple-tv-sync-en.svg?v=20261213-2" alt="Enable sync in TV settings" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation based on the maintained version · Fictional data</figcaption>
</figure>

1. Use the same Apple Account on iPhone/iPad and Apple TV, with compatible updated clients.
2. Complete account sign-in and node setup on the phone or tablet.
3. Enable **Settings → iCloud Sync → Sync to Apple TV** there.
4. If the TV has local nodes, subscriptions or groups, enabling sync replaces them with the phone or tablet’s configuration. To receive it, turn on **Settings → iCloud Sync** on the TV and confirm.
5. Wait for nodes, choose an outbound, connect and test a TV app.

The TV keeps its previous local configuration for restoration when you turn sync off. It keeps its own connection and routing settings. Modules stay on the phone or tablet.

<span id="manual-import"></span>

## Account source

- **For personal profiles with iCloud Sync on**, sign in on the publishing iPhone or iPad. Save changes under **oixCloud → Node Filter**, or tap **Refresh Nodes**. Update third-party subscriptions under **Proxies → Servers** on that device. Choose an outbound once the new nodes appear under **Proxies** on the TV.
- **To use the TV independently**, leave **Settings → iCloud Sync** off. Under **Proxies**, select **Add**, enter a node share link or a complete compatible subscription URL, then select **Continue**. Use the update button beside the subscription heading for later updates. Managed account sign-in still goes through the phone or tablet.

After manual import, select a node under **Proxies** on TV, [start the TV VPN](#capture-dns), reopen the target app and check playback or page loading alongside Home traffic.

Tailscale device authorization is separate and cannot sign into the managed oixCloud account.

<span id="everyday-use-and-troubleshooting"></span>

## Apple TV sign-in {#approval}

Apple TV still signs in through **Sync to Apple TV** on the iPhone or iPad. The phone or tablet must be signed in with that switch on. After sign-in syncs, no further confirmation is needed on the phone. The team selection and managed team nodes stay on each device. [Select or refresh the team on the TV](#team-plan).

After the TV uses a sign-in synced from an iPhone or iPad (email and password, Google, or Apple on older builds), it appears under that device’s entry in [Signed-in clients](/en/account/client-sign-in#signed-in-clients). Signing out that entry on the website signs out both devices. If you used a manually created Access Token, look under that token instead. To restore access, sign in again on the phone or tablet and check that **Sync to Apple TV** is enabled.

## Switch team plans {#team-plan}

With a [team token](/en/account/team-member#sign-in), sign in on iPhone or iPad, enable **Sync to Apple TV** and turn on iCloud sync on the TV. Once signed in, refresh nodes under **Connection plan → Team member**. No plan selection is needed. The switching steps below apply only to website accounts.

The [team plan](/en/account/team-member#switch) selected on your phone does not sync to the TV. On a supported version, disconnect and select your team or **Personal** in **oixCloud → Connection plan** on the TV. Select the current seat again to refresh it. Check the nodes before reconnecting.

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Choose or refresh a team on Apple TV">
    <img src="/illustrations/apple-tv-team-en.svg?v=20261213-2" alt="Choose or refresh a team on Apple TV" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

<span id="routing"></span>

## Everyday use

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-routing-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Best Available, chains and subscription nodes in the Apple TV Home picker">
    <img src="/illustrations/apple-tv-routing-en.svg?v=20261223-3" alt="Best Available, chains and subscription nodes in the Apple TV Home picker" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustrated interface · Fictional data</figcaption>
</figure>

1. Use the remote to open the current node card on Home. Pick a standalone node, a node in a subscription, an existing chain, or **Best Available** when it has eligible members. **Test All** checks the nodes and chains in the list.
2. To send a service through a personal policy group, set **Settings → Mode** to **Rule**, then open **Settings → Routing Rules**. Select an enabled rule set and choose its group, node or chain. For a disabled built-in set, the first press enables it. Press again to assign the outbound.
3. With iCloud mirroring, [create groups or chains](/en/oixflow/proxy-chains#create-chain) and add rules on the publishing iPhone or iPad. Choose them once the TV receives the update. With a local TV configuration, you can also open **Routing Rules → Add Rule**, enter a domain, choose an action and save.
4. Reopen the service on the TV and check the exit on a new connection.

### Manage chains and test latency on TV {#chains}

1. Under **Proxies → Chains**, select a chain to use it or hold it to test latency. For an invalid chain, check the nodes and groups referenced by each hop.
2. With a local TV configuration, add a chain or hold one to edit it. Add at least two hops from entry to exit, save and select it. With iCloud mirroring, edit on the publishing device.
3. Expand subscriptions before using **Test All** on the **Proxies** server list. This skips collapsed nodes. Test chains from the chain list.

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-chains-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Select or test a chain on Apple TV">
    <img src="/illustrations/apple-tv-chains-en.svg?v=20261223-3" alt="Select or test a chain on Apple TV" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

If a local import fails, return to the original input, correct the link and retry. Expand the subscription to verify its nodes before attempting another import.

To correct a local VLESS node, hold an editable node and choose **Edit**. Check the gRPC **Service Name** or **XHTTP · Mode** for its transport. Save, reopen and verify before testing. Edit mirrored nodes on the publishing device.

## Switch modes and DNS on the TV {#capture-dns}

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-dns-en.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="DNS Sync and TV-only custom DNS on Apple TV">
    <img src="/illustrations/apple-tv-dns-en.svg?v=20261127-5" alt="DNS Sync and TV-only custom DNS on Apple TV" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. Press the power button on Home with the remote. Allow the VPN if prompted and wait for the connected state. In **Settings → Mode**, choose **Rule**, **Global** or **Direct**. Reopen the menu to see the checkmark beside the current choice.
2. Open **Settings → DNS**. With **DNS Sync** on, the TV receives DNS settings from the iPhone or iPad. Make the change on the publishing device and check the servers shown on the TV after both devices sync through iCloud.
3. For a TV-only change, turn off **DNS Sync**, open **Custom DNS**, enter a reachable server and confirm. The change stays on the TV. If you turn sync back on, incoming DNS settings replace the local ones.
4. Confirm the VPN is connected on Home. Make a new connection from the target app and check that the traffic counters increase. To verify a specific DNS upstream, use a resolver whose query records you can inspect, request a fresh domain, then check whether the query reached that resolver.

## Sync or connection failures

Check Apple Accounts, client versions and both sync switches first, then the TV network and plan status. If nodes exist but streaming fails, inspect the chosen exit and service region rather than repeatedly syncing the same data.

## Inspect and select from a LAN browser {#local-control}

Supporting TV versions offer **Settings → Local Control Panel** for temporary browser access from a phone or computer on the same network. TV displays separate QR codes for the address and access key. Follow [Local control on Apple TV](/en/oixflow/local-control#apple-tv).

The TV connection must already be running. The controller cannot start a disconnected TV connection remotely and does not provide full configuration editing.
