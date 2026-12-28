---
description: "Install a client, sign in or import a subscription and verify your first connection."
---

# Your first connection

- **New here?** [Choose an app](/en/start/choose-client) → [Register](/en/account/register) → [Buy a plan](/en/account/plans#purchase)
- **Already paid?** [Check activation](/en/account/payment-status) → [Choose a device](#device) → [Sign in](#login)
- **Team invite, token or URL?** [Use your team seat](/en/account/team-member) without buying a personal plan.
- **Connected but unable to browse?** [Check the request](/en/start/verify-connection#connected).

Have a URL? [Import the subscription](#import-subscription). Replacing a device? [Check the migration steps first](/en/start/change-device).

<span id="device"></span>

## Choose your device

| Device | Guide |
| --- | --- |
| <span class="platform gi-apple">iPhone / iPad</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow setup](/en/oixflow/connect) |
| <span class="platform gi-apple">Apple TV</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>Apple TV and sync](/en/oixflow/apple-tv) · [Third-party TV apps](/en/other/apple-tv) |
| <span class="platform gi-android">Android TV</span> | [Set up FlClash for oixCloud](/en/flclash/android-tv) |
| <span class="platform gi-windows">Windows</span> <span class="platform gi-apple">macOS</span> <span class="platform gi-android">Android</span> <span class="platform gi-linux">Linux</span> | [<span class="gi gi-flclash" aria-hidden="true"></span>FlClash for oixCloud setup](/en/flclash/connect) |
| <span class="platform gi-openwrt">OpenWrt router</span> | [<span class="gi gi-openclash" aria-hidden="true"></span>OpenClash](/en/other/openclash) · [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/en/other/oixclash-openwrt) · [Compare](/en/start/choose-client#router) |
| <span class="platform gi-router">Merlin router</span> | [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/en/other/oixclash-merlin) |
| <span class="platform gi-apple">A Mac using Surge</span> | [Import AnyTLS Fusion directly](/en/other/surge-fusion#native-fusion) · [<span class="gi gi-helper" aria-hidden="true"></span>oixCloud Helper](/en/other/surge#downloads) |

## Before connecting

Received a [team token](/en/account/team-member#sign-in) or [team subscription URL](/en/account/team-member#import)? Sign in directly in a supported client or import the URL. Skip the registration and purchase steps below.

1. [Register and verify your email](/en/account/register) if needed, then sign in to the [User Center](https://oixcloud.com/user). When registering by email, you can leave the nickname blank. Enter an invitation or email verification code if prompted.
2. **Invited to a team?** [Accept the invitation](/en/account/team-member#join) with the invited email address. On each device, [select the team](/en/account/team-member#switch) or [import its subscription](/en/account/team-member#import). You do not need a personal plan. Skip the next two steps.
3. **Using your own plan?** Open [Plan Management](https://oixcloud.com/user/bought). If a plan is **Active**, continue to your client. If you see only **Pending**, follow the [activation steps](/en/account/plan-changes#manual-activation).
4. For a first purchase or after a standalone top-up, choose a plan and billing period in the [Plan Store](https://oixcloud.com/user/shop) and confirm. If you already paid through a plan’s checkout, the system will try to complete that purchase. [Check the top-up and plan records](/en/account/payment-status) before ordering again.

<figure class="guide-figure">
  <a href="/illustrations/start-first-en.svg" target="_blank" rel="noopener" aria-label="Register, activate a plan and connect">
    <img src="/illustrations/start-first-en.svg" alt="Register, activate a plan and connect" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

<span id="login"></span>

## First sign-in to a custom client

Check the [system requirements](/en/clients/#requirements) and download the version for your device from the [Software Center](https://oixcloud.com/client). On iPhone or iPad, you can [sign and install the oixFlow IPA](/en/oixflow/connect#self-sign) or [import a subscription in another app](#import-subscription).

Use email and password, an Access Token or Google, depending on your client. Google sign-in in a client requires an existing account. You can use email and password without creating a personal token. If you previously signed in with Apple, see [older oixFlow builds](/en/account/client-sign-in#apple-client-login). On Apple TV, [sync the account](/en/oixflow/apple-tv#approval) from a signed-in iPhone or iPad.

- For a personal Access Token, select **New Token** in [Access Token Management](https://oixcloud.com/user/token). Check the expiry (30 days by default). Devices disconnect at expiry. Save the full value shown once. After signing in, choose your plan and wait for nodes to load before connecting.
- Already have a [team token](/en/account/team-member#sign-in)? Use it directly in a supported client and wait for nodes to load. Skip personal token creation and plan selection. See [client sign-in](/en/account/client-sign-in#first-client-login).

## Import a subscription in another client {#import-subscription}

iPhone and iPad guides · [Surge](/en/other/surge-ios) · [Shadowrocket](/en/other/shadowrocket) · [Loon](/en/other/loon) · [Stash](/en/other/stash) · [Quantumult X](/en/other/quantumult-x)

Invited members should [import the team subscription](/en/account/team-member#import). The steps below are for your own plan.

1. With an active plan, open **Subscription URLs** in the [User Center](https://oixcloud.com/user#subscription-details). Select your client, for example **Clash / Stash**.
2. Select **Copy** on the **Full Profile** row (**Universal Subscription** for Shadowrocket) and paste it into a new remote subscription in your client. If the row offers **Import**, you can open the client directly. Use the **Node List** only when an existing profile needs a node source. If the URL or its node list has changed format, or your app cannot use Smart policy groups, [check the format warning](/en/account/subscriptions#format-warning) first.
3. Update and select the profile in the app on the target device. Ordinary subscriptions can include Edge, Home ISP and your dedicated IPs, subject to plan and format. For CIA, managed IXP and GIA, sign in to a dedicated client.

**Want to use Fusion?** [Surge Mac](/en/other/surge-fusion#native-fusion) and compatible third-party apps on iPhone, iPad and Apple TV can receive [some Fusion nodes](/en/account/nodes#fusion-access). If you use Shadowrocket’s **Universal Subscription** or import only a **Node List**, follow the [DNS steps for your app](/en/account/fusion-dns#fusion-dns). If you see only Fusion and want to keep Edge or Home ISP too, [preview and adjust your filters](/en/account/node-filters#preview-client).

In **Shadowrocket**, [change the ping method from ICMP to CONNECT](/en/account/fusion-dns#shadowrocket-connect) only if you enable the **oix DNS module**.

<figure class="guide-figure">
  <a href="/illustrations/account-dashboard-subscription-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="Select Clash / Stash in the User Center and copy the full profile">
    <img src="/illustrations/account-dashboard-subscription-en.svg?v=20261213-1" alt="Select Clash / Stash in the User Center and copy the full profile" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Clash / Stash example with the subscription URL hidden</figcaption>
</figure>

## Verify

<figure class="guide-figure">
  <a href="/illustrations/flclash-connect-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="Start from the dashboard">
    <img src="/illustrations/flclash-connect-en.svg?v=20261213-1" alt="Start from the dashboard" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>FlClash for oixCloud desktop example · Follow the relevant guide for other clients</figcaption>
</figure>

Pause other VPNs, keep the default settings, choose an available node and connect. Open the service you intend to use, then check traffic or connection records. A VPN icon or an enabled switch alone does not prove that the destination works.

If it fails, follow [troubleshooting](/en/help/troubleshooting). Avoid changing your node, DNS, routing mode and subscription options all at once.

Use the [connection example](/en/start/verify-connection#request) to tell missing records, direct connections and node failures apart.
