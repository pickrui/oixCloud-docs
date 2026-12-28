---
description: "Run network checks, inspect requests and view logs in FlClash for oixCloud."
---

# Network checks and connections

## Windows / macOS network check

<figure class="guide-figure">
  <a href="/illustrations/flclash-diagnostics-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Run a network self-check">
    <img src="/illustrations/flclash-diagnostics-en.svg?v=20261213-1" alt="FlClash for oixCloud · Run a network self-check" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. Keep the failing profile and network environment.
2. Open **Tools → Network self-check** and select **Run self-check**.
3. Review failures and attention items before taking their suggested actions.
4. Rerun after each fix and retest the original application.

Checks cover the active profile, core, listeners, system proxy, TUN, DNS and a few HTTPS probes. Passing does not prove that every node, app, UDP or IPv6 path works.

## Understand the results

| Result | Next check |
| --- | --- |
| No traffic capture | Enable System Proxy/TUN or configure the app |
| Local port failure | Running core and port conflicts |
| System proxy mismatch | Competing software or organization policy |
| TUN route mismatch | Authorization, other VPNs and routes |
| System path works, proxy fails | Node, rules and core DNS |

The system network path may still use TUN; it is not necessarily a physical direct connection. Cancelled checks or profile changes can leave incomplete results.

### System DNS passes but core DNS or oix DNS times out {#dns-checks}

A result such as `0/2` or `0/3` means none of the probes in that group passed. A successful system DNS check covers only the sampled lookups on that path. These results alone cannot identify a node, network or account issue.

1. Check that the connection is running on the dashboard. If your browser uses the system proxy, check that **System Proxy** is on. Open the affected site to see whether only the latency test failed.
2. For **core DNS** failures, check DNS overrides in the active profile. For **oix DNS** failures, check the system clock and full version in **About**, refresh nodes under **oixCloud** and reconnect. Keep the existing subscription URL.
3. If the problem persists, include the time and time zone, ISP, node name and exact failed checks. Hide account details, device addresses and subscription URLs in screenshots. Leave out full browsing logs.

## Check domains, matched rules and outbounds on any platform {#other-platforms-and-routing}

<span id="其他平台与规则排查"></span>

Open **Requests** in the desktop sidebar. On a phone or compact layout, check the bottom bar first, then **Tools → More → Requests**. In v0.9.5, **Connections** replaces the separate recent and running lists. DNS queries are now on the same page.

1. Revisit the site. Under **Connections**, select **All**, **Active** or **Failed** and search by domain. Narrow the results by app, outbound, rule, protocol or IP.
2. Open a new record to check the matched rule, outbound and timeline. If it failed, check the cause. Use **Copy summary** in the menu if needed.
3. Switch to [DNS](/en/flclash/dns#inspect) to check lookups. Review results promptly: the lists retain the last 2,000 connections and 3,000 DNS queries.

For example, if the site matches the Video group, uses that group’s selected node and loads successfully, the request followed the expected route. [Interpret other results](/en/start/verify-connection#connected).

<figure class="guide-figure">
  <a href="/illustrations/flclash-connections-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Find the matched rule and node for a domain">
    <img src="/illustrations/flclash-connections-en.svg?v=20261223-1" alt="Find the matched rule and node for a domain" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

For logs, enable **Tools → General → Logs and diagnostics → Logcat**, reproduce the issue and open **Tools → More → Logs**. On a phone, tap an entry to read its time, level and full message.

Redact account details, subscription URLs and tokens before sharing summaries, logs or reports. Include the version, time, network type and reproduction steps in your [support ticket](/en/help/support).

Save frequent filters, invert results or follow an app. Group recent failures by target and cause and expand repeated warnings in the log. Try a [temporary route from connection details](/en/flclash/routing-tools#temporary) or compare resolvers with [DNS diagnostics](/en/flclash/dns#diagnose).

## Inspect local usage and save history {#usage}

1. Connect, open **Tools → Traffic usage** and compare apps, domains, nodes, groups or networks. Network refers to the connection environment. Totals include direct and proxied traffic and can differ from [plan accounting](/en/account/traffic).
2. In stable v0.9.5, open **Show → Traffic history** and enable **Save traffic totals**, off by default. Only upload and download totals are stored locally. Hourly totals last 7 days, daily totals 90 days and monthly totals 12 months. Days and months use UTC.
3. **Turning off saving and confirming deletes existing history.** **Clear Data** clears history while keeping current counters. To pause and retain history, see the [separate beta control](/en/flclash/beta#trust).

<figure class="guide-figure">
  <a href="/illustrations/flclash-usage-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Distinguish current usage from saved local totals">
    <img src="/illustrations/flclash-usage-en.svg?v=20261223-3" alt="Distinguish current usage from saved local totals" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

Add dashboard cards for top apps by traffic, node quality or usage before the last reset for a quick summary.

## Open the relevant fix from a result

Current Windows/macOS versions can copy the local proxy address from diagnostic results, open port, DNS or TUN settings, and show manual system-proxy setup guidance. Read the result's explanation, make one change, return to rerun diagnostics, then retest the original application.

The copied value is the current local listener address, not a subscription URL or a guarantee of access from other LAN devices. Update applications with manually configured proxy addresses after changing the port.

## Connection records without process names

First check capture, the applied profile and whether process rules are needed. Current versions can look up processes only when rules require them, so ordinary records without a process name are not necessarily faulty. See [process lookup](/en/flclash/rules#process-lookup) for the setting and checks.
