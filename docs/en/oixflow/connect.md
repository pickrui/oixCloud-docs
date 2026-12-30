---
outline: [2, 4]
description: "Install or renew a self-signed copy of oixFlow, preserve settings and verify the VPN."
---

# Sign in and connect

For iPhone / iPad. See the separate [Apple TV guide](/en/oixflow/apple-tv).

[First install](#self-sign) · [Update or renew](#renew-signature) · [Sign in](#managed-login) · [Import a subscription](/en/oixflow/import-nodes#third-party-subscription) · [Connect VPN](#capture-mode)

## Installation and system requirements

You need iOS or iPadOS 18.0 or later. Check the [Software Center](https://oixcloud.com/client#apple) for available oixFlow downloads.

### Sign and install the IPA {#self-sign}

**First installation**. Prepare a signing tool, certificate and provisioning profiles for the app and VPN extension. [Check the Bundle IDs](#bundle-id), then [sign and install](#sign-install). Without matching signing materials, consider a [third-party app](/en/start/quick-start#import-subscription).

#### Update or renew an installed app {#renew-signature}

Current versions of oixFlow no longer offer Sign in with Apple. If you previously used only Apple, check that you can access the same account with email and password or an Access Token before updating.

**Keep the installed app and [export an encrypted backup](./sync#configuration-history) before updating or renewing your signature.** If **Full Backup** is available, keep it on. If your current version lacks this option, save your subscriptions, personal nodes, module and script sources separately. Record DNS and other settings.

Use the original signing team, the same Bundle IDs for the app and VPN extension, and the existing App Group. Turn off options that randomize IDs or remove extensions. If asked to uninstall, stop and check the signing settings.

#### Which Bundle ID should I use for self-signing? {#bundle-id}

Select your valid signing certificate in the signing tool and open the provisioning profile details. **The app and VPN extension have different Bundle IDs.** If the tool assigns them automatically, check both before signing.

- **Main app** — Copy the `Bundle ID` from the app’s provisioning profile into the oixFlow Bundle ID field. If there is only one field, use the main app’s ID and check that the tool assigns a separate profile to the VPN extension.
- **VPN extension** — Keep the extension and check its own profile and Bundle ID in the extension settings. Both profiles must allow Packet Tunnel under Network Extensions.

If the tool also lists a widget or Apple Watch app, each one you keep needs its own Bundle ID and provisioning profile. Do not reuse the VPN profile or remove all extensions to skip these items.

If you keep these components, see [Apple Watch and quick controls](/en/oixflow/controls) to check pairing and connection status.

If you only see the full `application-identifier`, remove the [App ID prefix](https://developer.apple.com/documentation/technotes/tn3125-inside-code-signing-provisioning-profiles) and the first dot. These are examples only. Use the values in your own profiles.

| Target | application-identifier in the profile | Bundle ID to enter |
| --- | --- | --- |
| Main app | `ABCDE12345.com.example.flow` | `com.example.flow` |
| VPN extension | `ABCDE12345.com.example.flow.NetworkExtension` | `com.example.flow.NetworkExtension` |

If the field already says `Bundle ID`, keep the initial `com.`. If you only see a certificate name or a wildcard (`*`), or the extension profile is missing, obtain matching profiles first. Avoid guessing the extension suffix or entering the same ID twice. Never share private keys, passwords or complete provisioning profiles.

<figure class="guide-figure">
  <a href="/illustrations/start-signing-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Match the oixFlow app and VPN extension to their profiles">
    <img src="/illustrations/start-signing-en.svg?v=20261223-1" alt="Match the oixFlow app and VPN extension to their profiles" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Diagram · Example values</figcaption>
</figure>

#### Sign, install and verify {#sign-install}

1. In the [Software Center](https://oixcloud.com/client#apple), select **Download IPA for self-signing** for iPhone / iPad. Select **Import** in your signing tool and choose `oixFlow.ipa`.
2. [Check both IDs and profiles](#bundle-id) and **keep the VPN extension**. Give the app and extension the same [App Group](https://developer.apple.com/documentation/xcode/configuring-app-groups) when possible so that the VPN extension can read automation scripts.
3. Select **Sign**, then **Install**. Install over your existing self-signed copy. If you see a second icon, keep the original app and check the Bundle IDs.
4. If prompted, enable **Settings → Privacy & Security → [Developer Mode](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device)**, restart and confirm. Open oixFlow and allow it to add a VPN configuration on first connection.
5. After a first install, [sign in](#managed-login). After an update or renewal, reopen the app. Check nodes, modules, scripts, DNS and Configuration History. For issues after a restart, restart, unlock and check again.

**After installing over an existing copy**, if onboarding returns or your data appears missing, avoid resetting the app, uninstalling it or replacing backups with empty settings. Check the team, both Bundle IDs and the App Group against the previous installation. Changes can prevent access to earlier data. If local storage fails to open, select **Retry**. When reporting a problem, include the OS version, app version, signing tool and whether it followed an update, app relaunch or device restart.

iCloud sync depends on the capabilities retained when signing. Without a suitable certificate or profile, you can [import a subscription](/en/start/quick-start#import-subscription) in Surge, Shadowrocket, Loon, Quantumult X or Stash 3.4 or later. For Fusion, check [DNS for your app](/en/account/fusion-dns#fusion-dns).

### App Store and TestFlight {#testflight}

The Software Center currently marks both options as unavailable. Use its links when they return. TestFlight also requires an open slot and an unexpired build compatible with your OS.

<span id="managed-login"></span>

## Managed account

1. If the first-run guide appears, set **Country Routing** or choose **Disable**. Select **Sign In to oixCloud** for managed nodes or **Add Your Own Server** for your own nodes. You can also select **Continue to Home** and open the **oixCloud** account page later.
2. Use email and password or switch to an Access Token at the bottom. Existing users can [sign in with Google](/en/account/client-sign-in#google-client-login). Members who joined with a website account should [select their team](#team-plan) first. Check the current plan and wait for managed nodes to load.
3. On Home, tap the current node card and [choose a node or policy group](/en/oixflow/policies#choose-outbound). Keep Rule mode selected and tap the power button in the status card. Allow the system to add a VPN configuration when prompted on your first connection.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-login-en.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="oixFlow · Sign in to your account">
    <img src="/illustrations/oixflow-login-en.svg?v=mobile-1" alt="oixFlow · Sign in to your account" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

<span id="操作示意"></span>
<span id="illustrated-steps"></span>

<figure class="guide-figure">
  <a href="/illustrations/oixflow-connect-en.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="oixFlow · Connect and choose an outbound">
    <img src="/illustrations/oixflow-connect-en.svg?v=mobile-1" alt="oixFlow · Connect and choose an outbound" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

Once signed in, the app loads managed nodes without device approval. The first sign-in on a new device sends an alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval). To sign in with an Access Token, first [create one](/en/account/access-tokens#manual-token) on the website; its full value is shown only once.

## Switch team plans {#team-plan}

With a [team token](/en/account/team-member#sign-in), choose **Access Token** to sign in directly to your seat. No plan selection is needed. The switching steps below apply only to website accounts.

In a supported version, sign in with the [account that joined the team](/en/account/team-member#join). Disconnect the VPN, select the team under **oixCloud → Connection plan**, wait for the nodes to refresh and reconnect. Personal node filters are hidden for teams. To switch back, disconnect and select **Personal** in the same place.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Choose a team on this device">
    <img src="/illustrations/oixflow-team-en.svg?v=20261213-2" alt="Choose a team on this device" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

## Your own nodes

For your own nodes or subscriptions, open **Proxies → Servers → Add**. Choose **Link** for a subscription URL or **File** for a node file. Then choose a node on Home and connect. [Import nodes, subscriptions or a full profile](/en/oixflow/import-nodes#third-party-subscription).

## Switch modes on iPhone or iPad {#capture-mode}

1. On **Home**, tap the power button on the status card. Allow the system to add a VPN configuration the first time. **Connected** means the oixFlow VPN is running for apps on the device.
2. On Home, choose **Rule**, **Global** or **Direct**. Rule matches destinations against routing rules. Global sends ordinary traffic through the current proxy. Direct sends ordinary traffic directly. With accessibility text sizes, open the **Mode** menu.
3. Revisit a website, open the new request under **Activity → Requests**, and check its domain and outbound. The VPN stays connected when you change modes. If the active [network profile](/en/oixflow/networks) specifies a mode, the Home control updates that profile. If it inherits the mode, the control updates the global setting.

To change resolvers, see [Configure and test DNS](/en/oixflow/dns#configure-dns). To give another device an HTTP or SOCKS port, use [Proxy Service](/en/oixflow/networks). The Home VPN handles apps on this device.

## Refresh and verify

After a plan or filter change, tap the circular **Refresh Nodes** arrow at the top right of the **oixCloud** account page and wait for the nodes to load. Pulling down refreshes account details. Update third-party subscriptions individually under **Proxies → Servers**.

Open a destination after connecting and check the actual outbound in [requests and diagnostics](/en/oixflow/diagnostics). If sign-in works but the node list is empty, check your plan and node filters.

For example, if a new entry in **Activity → Requests** matches a rule, uses your selected node and the site loads, this request used the proxy. [Interpret other results](/en/start/verify-connection#connected).

### Adjust the Origin theme {#origin}

Open **Settings → Personalization → Theme**, choose **Origin** and set **Appearance** to follow the system or use a fixed appearance. In **Preview**, switch between **Connected** and **Disconnected** to compare light and dark colors, then adjust backgrounds and the statistics card. Previewing leaves the VPN state unchanged. Low-contrast card colors fall back to the default.

## Sign out

Confirm **Sign Out** under **oixCloud → Account Management** to clear the sign-in on this device. To revoke an email/password, Google or historical Apple sign-in on the server, use **Sign out** under [Signed-in clients](/en/account/client-sign-in#signed-in-clients). This also signs out devices using that credential, including a synced Apple TV. Manage a manually created token in the website’s **Access Tokens** list.

## Google sign-in troubleshooting

For a missing button, failed browser return, expired flow or unregistered email, follow the shared [Google sign-in checks](/en/account/client-sign-in#google-troubleshooting).
