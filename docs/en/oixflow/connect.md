---
description: "Sign in and connect \u2014 setup, practical steps and troubleshooting"
---

# Sign in and connect

For iPhone / iPad. See the separate [Apple TV guide](/en/oixflow/apple-tv).

## Installation and system requirements

You need iOS or iPadOS 18.0 or later. Check the [Software Center](https://oixcloud.com/client#apple) for available oixFlow downloads.

### Sign and install the IPA {#self-sign}

1. Select **Download IPA for self-signing** and import `oixFlow.ipa` into your signing tool.
2. Choose your certificate and a provisioning profile with VPN support. If you change the app’s Bundle ID, make sure it matches the profile.
3. **Keep the VPN extension** and choose a profile matching the extension’s own Bundle ID. Select **Sign**, then **Install**.
4. If prompted, enable **Settings → Privacy & Security → Developer Mode**, restart and confirm. Allow oixFlow to add a VPN configuration on your first connection.

Sign in with Apple and iCloud sync depend on the capabilities retained when signing. Without a suitable certificate or profile, you can [import a subscription](/en/start/quick-start#import-subscription) in Surge, Shadowrocket, Loon, Quantumult X or Stash 3.4 or later. For Fusion, check [DNS for your app](/en/account/subscriptions#fusion-dns).

### App Store and TestFlight {#testflight}

The Software Center currently marks both options as unavailable. Use its links when they return. TestFlight also requires an open slot and an unexpired build compatible with your OS.

## Illustrated steps

<figure class="guide-figure">
  <a href="/illustrations/oixflow-connect-en.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · Connect and choose an outbound">
    <img src="/illustrations/oixflow-connect-en.svg?v=20261123-1" alt="oixFlow · Connect and choose an outbound" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

## Managed account

<figure class="guide-figure">
  <a href="/illustrations/oixflow-login-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="oixFlow · Sign in to your account">
    <img src="/illustrations/oixflow-login-en.svg?v=20261213-1" alt="oixFlow · Sign in to your account" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. If the first-run guide appears, set **Country Routing** or choose **Disable**. Select **Sign In to oixCloud** for managed nodes or **Add Your Own Server** for your own nodes. You can also select **Continue to Home** and open the **oixCloud** account page later.
2. Use email and password or switch to an Access Token at the bottom. Existing users can [sign in with Google](/en/account/client-sign-in#google-client-login). If [Sign in with Apple](/en/account/client-sign-in#apple-client-login) is available, check the email before first authorization to avoid signing in to a different account. Invited members should [select their team](#team-plan) first. Check the current plan and wait for managed nodes to load.
3. On Home, tap the current node card and [choose a node or policy group](/en/oixflow/policies#choose-outbound). Keep Rule mode selected and tap the power button in the status card. Allow the system to add a VPN configuration when prompted on your first connection.

Once signed in, the app loads managed nodes without device approval. The first sign-in on a new device sends an alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval). To sign in with an Access Token, first [create one](/en/account/access-tokens#manual-token) on the website; its full value is shown only once.

## Switch team plans {#team-plan}

With a [team token](/en/account/team#token), choose **Access Token** to sign in directly to your seat. No plan selection is needed. The switching steps below apply only to website accounts.

In a supported version, sign in with the [account that joined the team](/en/account/team#join). Disconnect the VPN, select the team under **oixCloud → Connection plan**, wait for the nodes to refresh and reconnect. Personal node filters are hidden for teams. To switch back, disconnect and select **Personal** in the same place.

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

## Sign out

Confirm **Sign Out** under **oixCloud → Account Management** to clear the sign-in on this device. To revoke an email/password, Google or Apple sign-in on the server, use **Sign out** under [Signed-in clients](/en/account/client-sign-in#signed-in-clients). This also signs out devices using that credential, including a synced Apple TV. Manage a manually created token in the website’s **Access Tokens** list.

## Google sign-in troubleshooting

For a missing button, failed browser return, expired flow or unregistered email, follow the shared [Google sign-in checks](/en/account/client-sign-in#google-troubleshooting).
