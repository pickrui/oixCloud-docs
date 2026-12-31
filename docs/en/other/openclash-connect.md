# OpenClash sign-in, import and startup

After [installing the plugin](/en/other/openclash), open **Services → OpenClash**. With a regular subscription URL, skip sign-in and [import it directly](#import-url).

## Sign in to oixCloud {#_2-sign-in-to-oixcloud}

After sign-in, the plugin tries to download `oixCloud.yaml`. On success, it selects the profile and starts or restarts OpenClash. Switching profiles briefly interrupts any traffic already using the router’s proxy.

1. Open LuCI at the router’s LAN address and go to **Services → OpenClash → Plugin Settings → oixCloud**.
2. Sign in with email and password, or choose **Sign in with Google**, allow the pop-up and select the email of an existing oixCloud account. For a personal token, select **Token Login** and paste the [full Access Token shown when you create it](/en/account/access-tokens#manual-token).
3. Keep LuCI open until the profile downloads and starts. Verify `oixCloud.yaml` on the status page. For a website account with only a team seat, [switch plans](#team-plan) first. If the update fails after sign-in, [check which download or validation step failed](/en/other/openclash-update#validation).

Once signed in, the router can load managed nodes without device approval. The first sign-in sends a new-device alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval). Plugin 0.48.014 and earlier cannot tell devices apart, so under **Signed-in clients** on the website it shares one row with other routers on the same old version. Update the plugin and sign in again to list it separately.

### Switch team plans {#team-plan}

**Administrator-issued team tokens** require an integrated build with team-token support. Paste the complete token under **Plugin Settings → oixCloud → Token Login**. No seat selection is needed. **My usage** and **This month** refer to the member. Check the shared allowance separately. If unsupported, check both plugin and dedicated core versions or ask the owner for a [Clash team subscription URL](/en/account/team-member#import) for ordinary import. Keep tokens out of the subscription URL field.

**Website account seat selection** requires an integrated build with team support. **Switching activates the selected profile and restarts OpenClash, which can interrupt LAN connections.** Under **oixCloud → Connection plan**, select a [team seat](/en/account/team-member#switch) or **Personal plan**. Select **Switch plan** and confirm. Check the current plan and running profile after restart. If the core is incompatible, update it first.

<figure class="guide-figure">
  <a href="/illustrations/openclash-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Switch plans in OpenClash">
    <img src="/illustrations/openclash-team-en.svg?v=20261213-2" alt="Switch plans in OpenClash" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

## Select the profile and start {#_3-select-the-profile-and-start}


<figure class="guide-figure">
  <a href="/illustrations/openclash-running-en.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Confirm the managed profile is running">
    <img src="/illustrations/openclash-running-en.svg?v=20261127-5" alt="Confirm the managed profile is running" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation based on the maintained version · Fictional data</figcaption>
</figure>

1. Check that `oixCloud.yaml` is selected in the profile area on **Overviews (Running Status)**. Older plugin versions may show `oixCloud - smart.yaml`.
2. Select it and use **Switch** if another profile is active. Wait for any resulting restart; enable the start switch if it is still stopped.
3. Inspect logs for successful configuration loading and core startup. The core version should include `oix`.
4. Begin with the generated profile and **Rule** mode, then select an available node or group in the dashboard.

While signed in, the integrated build selects the dedicated core automatically.

### Import an ordinary subscription URL {#import-url}

1. Under [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Clash / Stash** and copy the **Full Profile**. It provides a complete profile. The **Node List** supplies nodes to an existing profile.
2. Add an entry under **Config Subscribe**. Fill in **Config Alias** and **Subscribe Address**, save, then update that entry.
3. Select the downloaded profile on the status page and switch to it. For CIA, IXP, Fusion or GIA included in your plan, use the account sign-in steps above. [Nodes available to ordinary subscriptions](/en/account/node-filters#missing-nodes).

### Check User-Agent when a regular subscription fails {#user-agent}

Edit the item in **Config Subscribe**. Where **Auto** is offered, it combines preset user agents first, then tries them individually in order. Choose a fixed preset or custom value only if the provider requires a specific identifier. Save, update just that item and check the download result, profile name and node count. If it still fails, verify the URL, format and expiry and restore the original setting.

<figure class="guide-figure">
  <a href="/illustrations/openclash-agent-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Check the User-Agent for subscription downloads">
    <img src="/illustrations/openclash-agent-en.svg?v=20261223-3" alt="Check the User-Agent for subscription downloads" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### Common-port capture scope {#common-ports}

Check **Plugin Settings → Traffic Control → Common Ports Proxy Mode**. Fresh configurations in the maintained branch default to disabled. Upgraded routers can retain saved values. The control appears in Redir-Host and its TUN and mixed variants. Choosing **Default Common Ports** or entering a list limits traffic covered by this filter to the listed destination ports.

<figure class="guide-figure">
  <a href="/illustrations/openclash-ports-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Check the saved common-port setting">
    <img src="/illustrations/openclash-ports-en.svg?v=20261223-3" alt="Check the saved common-port setting" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

For games, calls or self-hosted services, check the protocol and destination port, then UDP forwarding, operating mode and [device access control](/en/other/openclash-network#devices). A port list in one mode does not describe all UDP traffic. Save, apply and test a new connection. Port filters cannot identify all BT/P2P traffic. Follow the [usage rules](/en/account/fair-use).

## Verify from a LAN device {#_4-verify-from-a-lan-device}

1. Check the device's gateway, DNS and OpenClash access controls for your main-router or secondary-router setup.
2. Visit both a direct destination and a destination requiring a proxy.
3. Check the target, matched rule and outbound in the dashboard's connection records.

An account card, latency result or Running status alone does not prove that device traffic is captured. Browser secure DNS, other DNS plugins, IPv6 and secondary-router gateways can change the path.

[Next, update the profile and filter nodes](/en/other/openclash-update)
