---
description: Choose a subscription format, filter nodes, restore defaults and understand shared settings
---

# Subscriptions and filters

Sign in directly with a [team token](/en/account/team-member#sign-in) in supported clients. If you joined with a website account, [select your team](/en/account/team-member#switch). In third-party apps, [import a team subscription](/en/account/team-member#import). The URLs and filters below apply to your own plan.

[Copy a subscription URL](/en/start/quick-start#import-subscription) · [Add a separate URL](#add-url) · [Missing nodes](/en/account/node-filters#missing-nodes) · [Filters and defaults](/en/account/node-filters) · [Fusion DNS](/en/account/fusion-dns)

## Choose how to connect

oixFlow, FlClash for oixCloud, the integrated OpenClash build, oixClash on Merlin or OpenWrt and oixCloud Helper can sign in to retrieve managed profiles.

For another compatible client, open [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select your client, copy the **Full Profile** (the **Universal Subscription** for Shadowrocket) and [import it](/en/start/quick-start#import-subscription).

Use [Subscription Management](https://oixcloud.com/user/sub_manage) to manage individual URLs and filters. **Copy Token** there copies only the subscription token.

A **Node List** contains only nodes and must be referenced by an existing client profile. It cannot run on its own. An Access Token is a sign-in credential, not a subscription URL.

### Use a separate Access Token to filter nodes on one device {#add-url}

For personal plans in clients that accept Access Tokens. **Devices using the same app share the subscription binding for email and password, Google and legacy Apple sign-ins, even if signed in separately.** To isolate one device, use a manually created Access Token dedicated to that device.

1. Open [Subscription Management → Third-Party Client Subscriptions](https://oixcloud.com/user/sub_manage#personal-subscriptions). Select **Add** or **Add URL** for an empty list. The option disappears at the limit.
2. Enter a recognizable **Note** such as “Study computer”. Use up to 30 characters and avoid the reserved name `main`. Leave optional parameters blank, select **Confirm** and check the new entry.
3. Open [Access Token Management](https://oixcloud.com/user/token). [Create a personal token](/en/account/access-tokens#manual-token) or select a manual token used only on this device. Choose the new note under **Subscription Configuration**. Save the full token when creating it and sign in with it on that device. Leave the binding under **Signed-in clients** unchanged.
4. [Preview and save filters](/en/account/node-filters#preview-client) for the new entry. [Refresh nodes](/en/account/node-filters#apply-filter) on the device and check both lists.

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
