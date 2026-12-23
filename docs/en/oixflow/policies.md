---
description: "Choose exits, configure automatic selection and manage policy group members."
---

# Policy groups and proxy chains

For iPhone / iPad. Supported configuration can also sync to Apple TV.

<span id="choose-outbound"></span>

## Create and select a group

<figure class="guide-figure">
  <a href="/illustrations/oixflow-policies-en.svg?v=20261127-4" target="_blank" rel="noopener" aria-label="oixFlow · Create a policy group">
    <img src="/illustrations/oixflow-policies-en.svg?v=20261127-4" alt="oixFlow · Create a policy group" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. On iPhone or iPad, tap the current node card on **Home**. Expand a subscription or folder to choose one node. To switch to a group, tap its name or **Best Available**. The card shows the new selection.
2. To create a group, open **Proxies → Policies → Add Policy Group**, enter a name and select a type. For [Network Conditions](#network-conditions), follow the separate steps below. For other groups, tap **Add Member**, choose the nodes and save. Select the new group on Home or assign it to a [routing rule](/en/oixflow/routing#website-rule).
3. In Rule mode, requests assigned to **Proxy** follow Home. If a site's rule names an outbound, change that rule's target. If the active [network profile](/en/oixflow/networks) sets the outbound, change it there. Make a new connection to check the result.

| Type | Use |
| --- | --- |
| Manual | Uses the device's saved member selection, or the first available member when that selection is unavailable |
| URL test | Select using configured connectivity tests |
| Fallback | Prefer earlier members and switch when unavailable |
| Load balance | Distribute separate connections among available members |
| Smart | Learn from real connections and try another member when setup fails |
| Network Conditions | Select by network and use the default target if nothing matches |

To use one particular member, choose that node under its subscription or folder on Home. To use it for one website, select the node as the site’s rule target.

**Best Available** (called Auto Select in older versions) is the built-in automatic group. Your own groups appear as separate selectable outbounds. Empty or unusable groups require checking member sources, filters and test results.

In a personal group, **All** selects current members only. New nodes do not join automatically. See [mixed groups](/en/oixflow/mixed-nodes#mixed-group).

In **Proxies → Policies → Best Available**, check **Include All Subscription Proxies**. By default, subscription proxies, including third-party ones, participate except for excluded members and DIRECT entries. Select standalone nodes manually. For managed nodes only, turn this off and select just the managed members you want.

## Choose a group outbound by network {#network-conditions}

1. In **Proxies → Policies → Add Policy Group**, create a new **Network Conditions** group. Choose the **Default** target to use when nothing matches.
2. Use the existing empty row for `SSID:Office-*` and choose a **Target** such as your office node. Use **Add Condition** only for additional matches. Remove any unused rows before saving.
3. Select the group on Home. Test new connections on Wi-Fi starting with `Office-` and again on another network. Verify the outbound each time. This group type has no **Add Member** or **Dynamic Members** controls.
4. For mode, DNS or whole rule changes, set up [network profile conditions](/en/oixflow/networks#conditions) separately.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-conditions-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Set the default outbound and Wi-Fi target for a network group">
    <img src="/illustrations/oixflow-conditions-en.svg?v=20261223-3" alt="Set the default outbound and Wi-Fi target for a network group" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Keep a group in sync with a subscription {#dynamic-members}

1. Create or edit a group in **Proxies → Policies**, open **Dynamic Members** and enable the subscriptions to follow.
2. Optionally enter a regular expression in **Name Filter**. For example, `^HK-` matches names starting with `HK-`. Check **Effective Members**. If none match, clear the filter and check the source. Fixed members and providers are unaffected by this filter.
3. Tap **Apply**, then save the group. After the next refresh, check that new matching nodes appear in the group.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-dynamic-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Select subscriptions and preview effective members by name">
    <img src="/illustrations/oixflow-dynamic-en.svg?v=20261223-3" alt="Select subscriptions and preview effective members by name" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Tests and priority

Use a reachable test URL and keep the default interval initially. For Smart priority, lower values are preferred and 1.0 is neutral. Do not exclude large numbers of members based on one high-latency result. Automatic changes normally affect new connections; reopen the target connection when checking a switch.

### Why Best Available latency may stay unchanged {#retesting}

In the maintained version, the built-in **Best Available** skips a scheduled background retest if no proxied traffic has occurred since the previous check. An interval does not imply continuous idle testing. Network changes, failed connections or relevant configuration changes can still trigger a check. Do not generalize this behavior to every custom group or another client.

In **Proxies → Servers**, expand the subscription or folder to test and tap the toolbar gauge. The **current list** includes unfiled nodes and expanded items. Collapsed subscriptions are skipped. Hold the gauge to see the count, **Retry Failed Tests** or **Test All** across the tab. The **Chains** tab tests chains. Hold a single node and choose **Test Latency**, then tap its result for details.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-tests-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Tap to test the current list or hold to choose the scope">
    <img src="/illustrations/oixflow-tests-en.svg?v=20261223-3" alt="Tap to test the current list or hold to choose the scope" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

In **Settings → Refresh & Probes**, check the effective foreground refresh and URL Test intervals. Expand **Policy Groups** for individual schedules. Automatic follows Low Power Mode, **Responsive** keeps regular intervals and **Energy Saving** reduces frequency. Idle groups, background checks and retries may follow a different schedule.

After testing finishes, check Best Available's current choice on Home and create a new request to inspect the outbound. A low manual result does not guarantee automatic selection or service availability. An unchanged number alone is not a connection failure.

To send traffic through a specific entry and exit, follow [the proxy chain guide](/en/oixflow/proxy-chains).
