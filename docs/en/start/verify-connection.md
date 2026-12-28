# How do I know the proxy is working? {#verify}

The VPN icon tells you the tunnel is running. Check a **new request** to see which route a site actually used.

## Find the request {#request}

1. Stay in Rule mode. Choose a site that your rules send through the proxy. Note the time, reopen the target app and load a new page to avoid reusing an old connection.
2. Look up the domain and time in the client below. One page may load many domains. Start with the one you meant to test.
3. Check the matched rule, policy group and actual outbound. If the rule selects the Video group and that group selects Node A, the outbound should show Node A. Make a fresh connection after switching nodes.

| Client | Where to look |
| --- | --- |
| [oixFlow](/en/oixflow/diagnostics) | Activity → Requests → select the domain |
| [FlClash for oixCloud](/en/flclash/diagnostics#other-platforms-and-routing) | Requests → Connections → All. On narrow screens, try Tools → More. |
| [OpenClash](/en/other/openclash-connect#_4-verify-from-a-lan-device) or oixClash | Visit the site from a LAN device. Check the source device in the dashboard connection list. [OpenWrt](/en/other/oixclash-openwrt#status) · [Merlin](/en/other/oixclash-merlin-connect#_5-verify-with-a-lan-device) |
| [Surge Mac](/en/other/helper-surge#apply-helper) | Check the matched policy in Surge. For Helper with multiple ports, [match the port to the node](/en/other/helper-mapping). |

<figure class="guide-figure">
  <a href="/illustrations/start-verify-en.svg" target="_blank" rel="noopener" aria-label="Follow a domain through a policy group to its outbound">
    <img src="/illustrations/start-verify-en.svg" alt="Follow a domain through a policy group to its outbound" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Connected but pages will not load {#connected}

| Result | Next step |
| --- | --- |
| No new record | Clear list filters and retry. Check [System Proxy, VPN or TUN](/en/clients/) and app exclusions. |
| `DIRECT` outbound | The request went directly. If you expected a proxy, check the mode and matched rule. |
| Node selected but request failed | Keep the same site and network. Try a different node in that group. If both fail, [troubleshoot the connection](/en/help/troubleshooting). |
| Site loads through the expected outbound | That request followed your rules. Compare with a site that should go direct. Leave DNS unchanged. |

A latency result or IP lookup describes only that test. To investigate another app, repeat the action in that app.
