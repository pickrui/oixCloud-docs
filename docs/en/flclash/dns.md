---
description: "Set resolvers and check DNS overrides and capture in FlClash for oixCloud."
---

# DNS overrides and network settings

## Inspect DNS queries without changing settings {#inspect}

Keep your current profile and visit a domain you have not opened before. Go to [Requests](/en/flclash/diagnostics#other-platforms-and-routing) → DNS, select the domain and check **Upstream** and cache status. A cached result may omit the upstream. Try another domain. Apps using their own encrypted DNS may show no entry here.

**A red `context canceled` entry means the lookup was canceled.** Parallel lookups may stop once another returns a usable answer. Counting red entries won’t tell you how many site visits failed. Match the time and hostname under **Requests → Connections** and check whether the site loaded. For repeated timeouts with failed requests on Windows or macOS, [compare the DNS checks](/en/flclash/diagnostics#dns-checks).

<span id="configure-dns"></span>

## Begin with default DNS

<figure class="guide-figure">
  <a href="/illustrations/flclash-dns-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Add DNS override entries">
    <img src="/illustrations/flclash-dns-en.svg?v=20261213-1" alt="FlClash for oixCloud · Add DNS override entries" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. Open **Tools → Advanced Configuration → DNS**. To change the resolver for ordinary websites, select **+** at the top right and add **Nameserver**. If it is already listed, open that entry. Edit the list, enter a reachable DNS server and confirm.
2. Keep this profile active. Use a test app to visit a fresh, resolvable domain. Open [Requests](/en/flclash/diagnostics#other-platforms-and-routing) and switch to **DNS**.
3. Open the query and check **Upstream** and the cache status. A cache hit may not show an upstream. Try a different domain or select **Clear DNS cache** from the tab’s menu and retry. Queries from an app using its own encrypted DNS may not appear here.
4. To undo the change, restore the previous server list. If you added the override during this test, remove it to inherit the profile’s value again.

App-level overrides apply to the selected fields across profiles. A custom profile’s own DNS settings take priority. Scripts and domain-specific policies can also affect the result. For proxy servers’ own hostnames, see the fields table below.

## Fake-IP and real addresses

DNS mode affects domain identification and routing. Some LAN services or apps need compatible handling. Adjust only confirmed exceptions rather than excluding every domain.

## Ports and DNS interception

Check the mixed port under **Tools → General → Port**; TUN options are under **Tools → Advanced Configuration → Network**. If a port is occupied, choose an unused one and update apps with manually configured proxy ports.

On macOS, **Auto-set system DNS** adjusts the network service’s DNS while TUN is running. The **Nameserver** field above chooses the core’s upstream resolver. For company domains, confirm resolver reachability and routing; switching to public DNS may not help.

## Managed-node lookups

Check system time, client version, profile and networking. Windows/macOS diagnostics distinguish system, core and managed-node DNS. One failed answer does not by itself prove an invalid token.

## Compare resolver responses {#diagnose}

1. Open **Tools → DNS diagnostics**. Enter a domain without scheme or path. Choose **Query DNS** and compare the core’s A (IPv4) and AAAA (IPv6) answers. This test excludes hosts and Fake-IP mappings.
2. **Enabling system DNS or supplying a DNS server IP also sends the name to that resolver.** Check disclosure restrictions before testing private names. A specified server uses an IP address on port 53.
3. Repeat with the same name. If only one resolver times out, check reachability first. Different addresses can reflect normal load balancing. Verify actual app queries under **Requests → DNS**.

<figure class="guide-figure">
  <a href="/illustrations/flclash-dns-test-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Compare core and system A and AAAA results">
    <img src="/illustrations/flclash-dns-test-en.svg?v=20261223-3" alt="Compare core and system A and AAAA results" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Identify which field you need

| Field or switch | Role |
| --- | --- |
| Nameservers | Resolve ordinary destination domains |
| Proxy nameservers | Resolve proxy servers' own hostnames |
| Respect rules | Routes DNS connections according to rules; avoid circular DNS/proxy dependencies |
| Add / remove override entries | Selects which fields replace the profile's values; fields not added remain inherited |

For failed node-hostname resolution, inspect proxy nameservers first. For internal company domains, check internal DNS and network reachability. Repeatedly switching fake-IP and real-address modes is not a substitute for identifying the failing stage.

Record original values and test the same domain through the same node. With TUN active, a diagnostic “system path” can still pass through TUN; interpret comparisons alongside current capture settings.

## Change only the remote node's IPv4 exit {#ipv4-only}

The client's DNS IPv6 option and TUN capture settings are separate from remote egress restrictions. To make destinations see IPv4, use [IPv4 Only](/en/account/unlock#ipv4-only) and confirm traffic uses the selected supported node. Direct traffic or traffic bypassing the client is outside its scope.

If a test reports a resolver on your local network, follow [the DNS leak checks](/en/flclash/dns-leaks).
