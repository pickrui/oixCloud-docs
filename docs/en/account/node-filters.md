# Filter nodes and restore defaults

Missing a node? Compare the website and the client first. Before changing filters, check [which subscription this device uses](/en/account/subscriptions#add-url).

## A website node is missing in the client {#missing-nodes}

1. Browse the [node list](https://oixcloud.com/user/node) by line. Open [Fusion (Advanced)](https://oixcloud.com/user/node?node_level=Fusion_Advanced) and [Fusion (Premium)](https://oixcloud.com/user/node?node_level=Fusion_Premium) separately. Node names may omit the tier suffix. If an entire tier is missing, check the lines included in your active plan. Team members should also ask the owner to check their assigned permissions.
2. Open the **subscription this device uses**. [Preview the filters by client type](#preview-client) on the website and check whether the line, region and name filters keep the node. For a default smart subscription, check which lines your plan receives by default in the section below.
3. On the **oixCloud** account page, select **Refresh Nodes** in oixFlow on iPhone or iPad, or **Refresh nodes** in FlClash for oixCloud. In older FlClash for oixCloud builds with separate **Refresh** and **Sync** actions, select **Sync**. In an ordinary subscription client, update the imported URL and select the updated profile.
4. Search for the same name again in the client. If it is still missing, include the client version, subscription format and whether the node appeared in the preview when contacting support. Keep the full subscription URL private.

Ordinary third-party subscriptions can include **Edge, Home ISP and dedicated IPs**, subject to plan and format. Some Fusion nodes also work in Surge Mac and compatible apps on iPhone, iPad and Apple TV. For CIA, managed [IXP](/en/account/ixp) and GIA, sign in to a dedicated client that supports the line.

**Seeing Fusion but no Edge nodes?** Compatible third-party apps prioritize Fusion by default on plans that include it. In [Node Filters](#preview-client), set both Edge and each Fusion tier you want to **Keep Only**. Selecting Edge alone excludes Fusion.

**Same subscription, but Fusion appears only on your iPhone?** On macOS, only [Surge Mac supports Fusion through a direct subscription](/en/other/surge-fusion#native-fusion). Adding a DNS module to Shadowrocket or another Mac app won’t add those nodes. You can also [sign in to FlClash for oixCloud](/en/flclash/connect#managed-login).

### Preview filters by client type {#preview-client}

1. In [Subscription Management](https://oixcloud.com/user/sub_manage), find the URL in use and open **Edit → Node Filters**.
2. If you see **Preview client**, choose how you fetch nodes. Select **Third-party clients** for a URL imported directly into Surge, or **Dedicated clients** for Surge Mac using [oixCloud Helper](/en/other/helper-surge#apply-helper). Dedicated client subscriptions skip this step. The third-party preview combines several apps. **Your app may receive only a subset.**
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
| Ordinary personal subscription URL | Returns nodes eligible by default for your plan and format. If your plan includes Fusion, [compatible third-party apps](/en/account/fusion-dns#fusion-dns) receive only compatible Fusion nodes. They fall back to other default lines if none are available. |

In oixFlow, FlClash for oixCloud and macOS Helper, confirming **Restore default** clears the draft. To replace a saved custom filter with Smart Selection, select **Save** and wait for the managed nodes to update.

Resetting does not increase plan permissions or make every node compatible with every subscription format. Visual filters replace the old All Nodes, Overseas Network and Emergency Mode controls.

## Include Home ISP nodes {#home-isp}

Default inclusion is set per Home ISP node, whether static or dynamic. Plans with CIA, IXP, Fusion or GIA normally prefer their own lines. If none of the default lines has an available node, the fallback can include eligible Home ISP nodes marked for default inclusion. To include other eligible Home ISP nodes, explicitly retain the Home ISP line.

1. Under **Node Filters** on the website, set **Home ISP** and any other lines you want to **Keep Only**.
2. Add region or name conditions as needed, wait for the preview and check the intended nodes and retained count.
3. Save, update the client subscription and select a node again. Static and dynamic home-broadband nodes both belong to Home ISP; Edge is a separate line.

Region or name filters alone do not add these nodes. Restoring defaults removes Home ISP nodes that are not included by default. See the [Home ISP user guide](/en/account/home-isp) for relay and proxy chain setup, and [traffic routing restrictions](/en/account/home-isp#isp-routing) for node eligibility.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| No filter entry | Team lines are assigned by the owner. For your own plan, check client support. Pass Iron can filter eligible nodes. |
| Preview works but saving is rejected | Read the error. If it asks for a separate URL, [bind the current token to a personal subscription](/en/account/subscriptions#add-url) |
| The old nodes still appear | Check the URL in use, the sync result and whether another device using the same URL edited the filters |
| Dedicated IP absent | Confirm it is retained in the preview; an empty official-client filter does not mean every node. |
| Old region parameters have no effect | Official smart subscriptions use visual filters; ordinary addresses with a filter also ignore legacy region, name and mode parameters. |

For simplified rules, TCP Fast Open and similar settings, [edit optional parameters](/en/account/subscriptions#parameters) supported by your app.
