# OpenClash updates, filters and troubleshooting

[Check which profile is running](/en/other/openclash-connect) before choosing an update method. [Back up](/en/other/openclash#restore) before upgrading the plugin or core.

## Updates and node filters {#_5-updates-and-node-filters}

<figure class="guide-figure">
  <a href="/illustrations/openclash-filter-en.svg?v=20261127-3" target="_blank" rel="noopener" aria-label="Node Filter and Update Config on the OpenClash account tab">
    <img src="/illustrations/openclash-filter-en.svg?v=20261127-3" alt="Node Filter and Update Config on the OpenClash account tab" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

- **Update the managed profile** under **Plugin Settings → oixCloud → Update Config**. If `oixCloud.yaml` is running, the plugin restarts to load the update. If another profile is active or the service is stopped, the plugin saves the file. Switch to it and start the service when needed.
- **Filter managed nodes:** The [owner assigns team lines](/en/account/team#manage). For your own plan, use **Node Filter** on the same tab. Preview and save on the website, then return to the plugin and select **Update Config**. Devices using the same subscription URL receive the changes on their next refresh. [Subscriptions and filters](/en/account/node-filters#apply-filter).
- **Update an ordinary subscription** under **Config Subscribe**, where you can also set the entry’s automatic update schedule.
- Back up before plugin/core upgrades, and use the matching update control. A plugin upgrade and a subscription refresh are separate operations.

## After the first connection

- [Switch TUN or configure router DNS](/en/other/openclash-network)
- [Select nodes, add rules or chain proxies](/en/other/openclash-routing)
- [Update or manually replace the oix core](/en/other/openclash-core)

## Signed in, but the subscription update failed {#validation}

“Existing configuration was kept” means the update left the previous file intact. Check the active profile on the status page. Keep any working profile and your sign-in. No factory reset is needed.

| Message | Next step |
| --- | --- |
| Subscription download timed out | Check the router clock and network, then retry **Plugin Settings → oixCloud → Update Config**. |
| Subscription validation could not run | Check that `ruby` and `ruby-yaml` are installed, then review the [other firmware dependencies](/en/other/openclash). |
| Subscription failed core validation | [Back up first](/en/other/openclash#restore). Check for LuCI plugin updates under **Plugin Settings → Version Update**. Separately verify the [oix core version and architecture](/en/other/openclash-core). Retry after updating and confirm that `oixCloud.yaml` loads. |

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| No oixCloud tab | Confirm that the maintained build includes account integration; a generic upstream package or a core-only update does not guarantee the tab. |
| Core download/start fails | Read the current log, then check CPU architecture, time, space and dependencies. The dedicated core has its own download source; GitHub reachability alone is inconclusive. |
| Signed in but no profile | Check the plan or team seat and choose **Update Config**. Restart sign-in if verification was interrupted. For timeouts, check the router clock and network first. Contact the administrator for a suspended seat. Verify `oixCloud.yaml` afterwards. |
| Router running but device fails | Check the gateway, DNS, access controls and IPv6. For `198.18.x.x` answers, check [Fake-IP and connections](/en/other/openclash-network#fake-ip). |

Report the firmware, full LuCI plugin and core versions, device model, mode and reproduction time. Include only the relevant errors from **Running Log**. Remove account details, tokens, subscription URLs and node credentials. Keep profiles and backups private.

See the [maintained OpenClash integration](https://github.com/pickrui/OpenClash/tree/dev) and [OpenClash upstream installation guide](https://github.com/vernesong/OpenClash#快速开始).
