---
description: Choose a subscription format, filter nodes, restore defaults and understand shared settings
---

# Subscriptions and filters

Sign in directly with a [team token](/en/account/team#token) in supported clients. If you joined with a website account, [select your team](/en/account/team#switch). In third-party apps, [import a team subscription](/en/account/team#import). The URLs and filters below apply to your own plan.

[Copy a subscription URL](/en/start/quick-start#import-subscription) · [Add a separate URL](#add-url) · [Missing nodes](#missing-nodes) · [Preview filters](#preview-client)

## Choose how to connect

oixFlow, FlClash for oixCloud, the integrated OpenClash build, oixClash on Merlin or OpenWrt and oixCloud Helper can sign in to retrieve managed profiles. For another compatible client, open [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select your client, copy the **Full Profile** (the **Universal Subscription** for Shadowrocket) and [import it](/en/start/quick-start#import-subscription). Use [Subscription Management](https://oixcloud.com/user/sub_manage) to manage individual URLs and filters. **Copy Token** there copies only the subscription token.

A **Node List** contains only nodes and must be referenced by an existing client profile. It cannot run on its own. An Access Token is a sign-in credential, not a subscription URL.

### Use a separate Access Token to filter nodes on one device {#add-url}

For personal plans in clients that accept Access Tokens. **Devices using the same app share the subscription binding for email and password, Google and legacy Apple sign-ins, even if signed in separately.** To isolate one device, use a manually created Access Token dedicated to that device.

1. Open [Subscription Management → Third-Party Client Subscriptions](https://oixcloud.com/user/sub_manage#personal-subscriptions). Select **Add** or **Add URL** for an empty list. The option disappears at the limit.
2. Enter a recognizable **Note** such as “Study computer”. Use up to 30 characters and avoid the reserved name `main`. Leave optional parameters blank, select **Confirm** and check the new entry.
3. Open [Access Token Management](https://oixcloud.com/user/token). [Create a personal token](/en/account/access-tokens#manual-token) or select a manual token used only on this device. Choose the new note under **Subscription Configuration**. Save the full token when creating it and sign in with it on that device. Leave the binding under **Signed-in clients** unchanged.
4. [Preview and save filters](#preview-client) for the new entry. [Refresh nodes](#apply-filter) on the device and check both lists.

**Copy Token** copies only the subscription identifier. It cannot sign you in or serve as the full URL. For a regular third-party app using the main subscription, copy the full URL for its format from the [User Center](https://oixcloud.com/user#subscription-details). Deletion invalidates the URL and removes filters. Check for other devices using it first.

### Format changes and Smart policy group warnings {#format-warning}

- **A URL or its referenced node list has changed format:** Select **Edit the main subscription** in the warning under **Subscription URLs**, or open **Main Subscription → Edit** in [Subscription Management](https://oixcloud.com/user/sub_manage). Check **Optional Parameters** and the Age settings under **Subscription Encryption**. Remove only unwanted parameters. Unmarked URLs and the oix DNS module are unaffected.
- **The full profile requires Smart policy groups:** If your app does not support them, remove the `mihomo` parameter (for example, `mihomo=true`) and its separator from the main subscription’s **Optional Parameters**. Keep the other settings. If the **Node List** has no format warning, you can also use it in your own profile.

### Edit optional parameters for third-party subscriptions {#parameters}

1. Open **Services → Subscription Management**, find the third-party subscription in use and select **Edit**. Dedicated client subscriptions do not have this field.
2. Expand **Optional parameter guide** and choose options supported by your app. Separate parameters with `&`. For example, `&tfo=true&emoji=false` enables TCP Fast Open and hides flag icons in node names. Leave the field empty for defaults. Set lines, regions and names under **Node Filters**.
3. Saved values override matching URL parameters for every device using this URL. Review your changes, select **Confirm**, then update the subscription in your app and check the result.

<figure class="guide-figure">
  <a href="/illustrations/account-parameters-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Edit optional subscription parameters">
    <img src="/illustrations/account-parameters-en.svg?v=20261213-2" alt="Edit optional subscription parameters" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

### Fusion DNS for third-party apps {#fusion-dns}

iPhone and iPad import guides · [Surge](/en/other/surge-ios) · [Shadowrocket](/en/other/shadowrocket) · [Loon](/en/other/loon) · [Stash](/en/other/stash) · [Quantumult X](/en/other/quantumult-x)

Update the subscription directly in [Surge Mac](/en/other/surge#native-fusion) or a compatible app on iPhone, iPad or Apple TV. A browser or subscription converter may omit [compatible Fusion nodes](/en/account/nodes#fusion-access). If a node appears but will not connect, check how you imported it:

- **Default full profile:** The required DNS settings are included. No separate module is needed. If you edited the Clash template or disabled DNS in the profile, switch back to the default full profile and update it.
- **Shadowrocket’s Universal Subscription, or the Node List in Loon, Stash or Surge:** In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select your client. On the **oix DNS Module** row, select **Import**, or select **Copy** and add it in the app. In Loon, look for **DNS Plugin**. For Stash, use **DNS Override** on the **Clash / Stash** tab. If you configured a custom proxy-server DNS resolver in Stash, [check related policies](/en/other/stash#dns) or switch to the default full profile.
- **Quantumult X Node List:** A module cannot change DNS in Quantumult X. Switch to the full profile to connect to Fusion nodes that need these DNS settings.

The oix DNS module appears only if your plan includes Fusion and a module is available for the client. Like your subscription URL, the module URL is private. Do not share it.

This DNS setting in third-party apps applies only to managed Fusion domains. The app may query both encrypted and plaintext DNS servers in parallel for these domains. Not every lookup is encrypted.

<figure class="guide-figure">
  <a href="/illustrations/account-dns-module-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Find the oix DNS module in the Shadowrocket tab">
    <img src="/illustrations/account-dns-module-en.svg?v=20261223-1" alt="Find the oix DNS module in the Shadowrocket tab" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### Shadowrocket connectivity tests with the oix DNS module {#shadowrocket-connect}

If you enable the **oix DNS module** (listed as **oixCloud DNS**) in Shadowrocket, the default **ICMP** method cannot test nodes in bulk. Switch to **CONNECT** after enabling the module. If the module is off, leave your settings unchanged.

1. Open **Settings** and set the ping method to **CONNECT**. Pressing and holding **Connectivity Test** on the Home tab changes the method for one test only.
2. Go back to **Home** and tap **Connectivity Test**. Reachable nodes show their latency in milliseconds (ms).

<figure class="guide-figure">
  <a href="/illustrations/shadowrocket-connect-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Use CONNECT for Shadowrocket latency tests">
    <img src="/illustrations/shadowrocket-connect-en.svg?v=20261223-1" alt="Use CONNECT for Shadowrocket latency tests" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Separate views of the module, test method and Home screen</figcaption>
</figure>

## A node appears in the website’s node list but is missing from the client’s proxy list {#missing-nodes}

1. Browse the [node list](https://oixcloud.com/user/node) by line. Open [Fusion (Advanced)](https://oixcloud.com/user/node?node_level=Fusion_Advanced) and [Fusion (Premium)](https://oixcloud.com/user/node?node_level=Fusion_Premium) separately. Node names may omit the tier suffix. If an entire tier is missing, check the lines included in your active plan. Team members should also ask the owner to check their assigned permissions.
2. Open the **subscription this device uses**. [Preview the filters by client type](#preview-client) on the website and check whether the line, region and name filters keep the node. For a default smart subscription, check which lines your plan receives by default in the section below.
3. On the **oixCloud** account page, select **Refresh Nodes** in oixFlow on iPhone or iPad, or **Refresh nodes** in FlClash for oixCloud. In older FlClash for oixCloud builds with separate **Refresh** and **Sync** actions, select **Sync**. In an ordinary subscription client, update the imported URL and select the updated profile.
4. Search for the same name again in the client. If it is still missing, include the client version, subscription format and whether the node appeared in the preview when contacting support. Keep the full subscription URL private.

Ordinary third-party subscriptions can include **Edge, Home ISP and dedicated IPs**, subject to plan and format. Some Fusion nodes also work in Surge Mac and compatible apps on iPhone, iPad and Apple TV. For CIA, managed [IXP](/en/account/ixp) and GIA, sign in to a dedicated client that supports the line.

### Preview filters by client type {#preview-client}

1. In [Subscription Management](https://oixcloud.com/user/sub_manage), find the URL in use and open **Edit → Node Filters**.
2. For Surge Mac and other third-party apps, set **Preview client** to **Third-party clients**. The preview combines results across apps. **Your app may receive only a subset.** Dedicated client subscriptions skip this step.
3. Set each line you want to **Keep Only**. Select **Fusion**, **Fusion (Advanced)** and **Fusion (Premium)** separately as needed. Include **Edge** or **Home ISP** if you want those lines too. Check the **Kept** count and make sure the region and name filters haven’t excluded your nodes.
4. Select **Confirm**, then [update the subscription in your app](#apply-filter) and look for the nodes you want. **Devices sharing a URL share its filters.** Use separate URLs for different filters.

<figure class="guide-figure">
  <a href="/illustrations/account-subscription-preview-en.svg?v=20261215-1" target="_blank" rel="noopener" aria-label="Preview third-party clients and keep both Fusion and Edge">
    <img src="/illustrations/account-subscription-preview-en.svg?v=20261215-1" alt="Preview third-party clients and keep both Fusion and Edge" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Filter preview with other fields omitted · Fictional nodes</figcaption>
</figure>

If a custom filter leaves no compatible nodes when a third-party app updates, you may see “No nodes match this filter on this client” or HTTP 422. The service does not ignore the filter and send other nodes. Relax the conditions or select **Clear Filters** to restore the defaults, select **Confirm**, then update in the app. Clearing filters affects all devices sharing that URL.

## Configure a filter


<figure class="guide-figure">
  <a href="/illustrations/oixflow-filter-en.svg?v=20261127-3" target="_blank" rel="noopener" aria-label="Filter lines, regions and names">
    <img src="/illustrations/oixflow-filter-en.svg?v=20261127-3" alt="Filter lines, regions and names" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>oixFlow iPhone / iPad example · Follow the relevant guide for other clients</figcaption>
</figure>

1. In oixFlow or FlClash for oixCloud, open **oixCloud → Node Filter**. In macOS Helper, open **Nodes → Node Filter**. The router plugins’ **Node Filter** opens the website editor. You can also edit the device’s actual URL in [Subscription Management](https://oixcloud.com/user/sub_manage).
2. Click a line or region to cycle through **Any → Only → Exclude**. Line and region conditions apply together.
3. Optionally enter name-inclusion or exclusion patterns. Wait for the preview and check the retained count and intended nodes.
4. Save, check the refresh result below, then select an available node and connect.

<span id="apply-filter"></span>

| Client | Applying a saved filter |
| --- | --- |
| oixFlow | Managed nodes refresh automatically; check the result and selected outbound. |
| FlClash for oixCloud | Refreshes the account, then selects and applies the managed profile when sync succeeds. If sync fails, resolve the reported error and select **Refresh nodes** on the account page to retry. |
| macOS Helper | Fetches nodes and updates mappings. Reapply in Surge under **Setup** in the dashboard when needed, or enable automatic reapplication after the first manual setup. |
| OpenClash | Open **Node Filter** on the oixCloud tab. After saving on the website, select **Update Config** on that tab and check the active `oixCloud.yaml`. |
| oixClash | Select **节点筛选** (Node Filter) beside the account. Save on the website, then select **更新节点** (Update Nodes) in the plugin. A stopped plugin fetches the update the next time you enable it. |
| Other subscription clients | Update the imported address and confirm the updated profile is selected. |

**Name Includes** and **Name Excludes** match the **original node name** using case-insensitive regular expressions. For example, `香港|日本` matches either term. Searching the preview only locates entries. Before saving a custom filter, check that it keeps at least one compatible node for the selected client type.

See the illustrations for [oixFlow](/en/oixflow/proxies#update-and-filter) and [FlClash for oixCloud](/en/flclash/profiles#managed-options).

### Change the node name language {#node-language}

In [Subscription Management](https://oixcloud.com/user/sub_manage), set **Node name language** to Simplified Chinese or English, then refresh your clients. This applies to **all subscriptions and managed profiles on the account**. It is independent of the website and app languages and does not change custom labels or filters that match original names.

## Empty filters and restoring defaults

| Address type | Without custom conditions |
| --- | --- |
| Official-client smart subscription | Uses Smart Selection's default lines by plan:<br>• **Plans with Fusion**: eligible Fusion lines, plus GIA if included (without dedicated IPs or Home ISP)<br>• **CIA / IXP without Fusion**: CIA + IXP (without dedicated IPs or Home ISP)<br>• **Plans with Edge only**: Edge, Home ISP nodes eligible for default inclusion and the account's dedicated IPs<br>Only if that default set is empty does it fall back to permitted nodes eligible for default inclusion. |
| Ordinary personal subscription URL | Returns nodes eligible by default for your plan and format. If your plan includes Fusion, [compatible third-party apps](#fusion-dns) receive only compatible Fusion nodes. They fall back to other default lines if none are available. |

In oixFlow, FlClash for oixCloud and macOS Helper, confirming **Restore default** clears the draft. To replace a saved custom filter with Smart Selection, select **Save** and wait for the managed nodes to update.

Resetting does not increase plan permissions or make every node compatible with every subscription format. Visual filters replace the old All Nodes, Overseas Network and Emergency Mode controls.

## Include Home ISP nodes {#home-isp}

Default inclusion is set per Home ISP node, whether static or dynamic. Plans with CIA, IXP, Fusion or GIA normally prefer their own lines. If none of the default lines has an available node, the fallback can include eligible Home ISP nodes marked for default inclusion. To include other eligible Home ISP nodes, explicitly retain the Home ISP line.

1. Under **Node Filters** on the website, set **Home ISP** and any other lines you want to **Keep Only**.
2. Add region or name conditions as needed, wait for the preview and check the intended nodes and retained count.
3. Save, update the client subscription and select a node again. Static and dynamic home-broadband nodes both belong to Home ISP; Edge is a separate line.

Region or name filters alone do not add these nodes. Restoring defaults removes Home ISP nodes that are not included by default. See the [Home ISP user guide](/en/account/home-isp) for relay and proxy chain setup, and [traffic routing restrictions](/en/account/home-isp#isp-routing) for node eligibility.

## Which devices share a filter?

Filters are saved on the **subscription URL**. The same official client shares a binding across devices using email/password, Google or historical Apple sessions. A manually created Access Token uses its own binding. Devices using the same URL see filter changes on their next refresh.

- If a personal subscription URL is already bound, saving or resetting filters edits that URL.
- Without a personal binding, the first save from a recognized official client creates or reuses its dedicated URL and leaves the main subscription’s filters intact.
- A third-party tool or script using an unbound Access Token can read and preview filters. To save or reset them, open [Access Token Management](https://oixcloud.com/user/token) and select a personal subscription URL for that token’s subscription configuration.

### When are unlinked subscriptions deleted? {#unlinked-clients}

The daily task starts counting when it first finds a dedicated client subscription with no linked sign-in or valid Access Token. Both deadlines use that same date. Signing out does not delete the subscription immediately.

- **After 60 days**, the subscription is collapsed. Open [Subscription Management](https://oixcloud.com/user/sub_manage) → **Dedicated Client Subscriptions → Subscriptions unlinked for 60 days or more** to view the filters and the earliest deletion date.
- **After 180 days**, the daily task deletes the subscription and its node filters. The old URL stops working and the filters cannot be recovered. This rule does not apply to your main subscription or URLs you created manually.

To keep the subscription, open [Access Token Management](https://oixcloud.com/user/token) before the deletion date. Select the subscription under **Subscription Configuration** for a client sign-in or a valid Access Token. Relinking clears the timer and returns the subscription to the expanded list. **Using the URL directly or editing filters alone does not reset the timer.**

If the subscription has been deleted, check **Subscription Configuration** first. With **Default Main Subscription** selected, saving filters in the dedicated client creates or reuses its dedicated subscription. **If another URL is linked, saving changes the filters on that URL** for every device sharing it.

Selecting **Delete** yourself also removes the filters and invalidates the URL. Linked clients switch to your main subscription on the next sync.

## Account custom rules {#account-rules}

The website's [Custom Rules](https://oixcloud.com/user/rule) are shared by the account. Changes affect subscriptions or clients that use this list. Node filters are saved on subscription addresses and can differ between clients.

If saving reports an incorrectly capitalized policy group, correct the name on the indicated line. For a custom node or template-specific group, also check the resulting subscription. Clash configurations omit rules whose targets are missing.

oixClash uses this account rule list; supported plugin versions can read and edit it directly. After saving on the website, click **更新节点** (Update Nodes) in the plugin. See [oixClash account rules](/en/other/oixclash-rules) for the steps. Local routing rules added inside the oixFlow App continue to be managed separately in that app.

Saving an empty list deletes the account rules, so keep anything you need first. After saving, also confirm that the client updated its configuration and check the matched rule on a new connection.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| No filter entry | Team lines are assigned by the owner. For your own plan, check client support. Pass Iron can filter eligible nodes. |
| Preview works but saving is rejected | Read the error. If it asks for a separate URL, bind the current token to a personal subscription as described above |
| The old nodes still appear | Check the URL in use, the sync result and whether another device using the same URL edited the filters |
| Dedicated IP absent | Confirm it is retained in the preview; an empty official-client filter does not mean every node. |
| Old region parameters have no effect | Official smart subscriptions use visual filters; ordinary addresses with a filter also ignore legacy region, name and mode parameters. |

For simplified rules, TCP Fast Open and similar settings, [edit optional parameters](#parameters) supported by your app.
