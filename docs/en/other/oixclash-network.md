# oixClash: traffic capture, DNS and node selection {#oixclash-network}

OpenWrt and Merlin default to Standard mode, which captures only main-LAN IPv4 traffic. To proxy IPv6 or include guest networks, see [TUN settings](#tun). For browser STUN requests, see [WebRTC leak protection](#webrtc).

To reach a server directly, [bypass a destination IP or port](/en/other/oixclash-bypass). To use a specific resolver or return real IPs for internal domains, [override DNS and hosts](/en/other/oixclash-overrides#dns).

## Switch modes and verify LAN capture {#capture-mode}

Proxy mode determines how the core routes requests. Interception determines which traffic reaches the core. Choose Rule for per-site routing. Even Global mode does not override device exclusions.

- **OpenWrt:** Choose the proxy mode on the [Overview page](/en/other/oixclash-openwrt#network), then save and apply.
- **Merlin:** Under **运行** (Run), turn on **开启** (Enable). Wait for the service to resume. Open **运行 → 主策略 → 切换节点** (Run → Main policy → Switch nodes). In MetaCubeXD go to **Config → Core Config → Running Mode** and choose **Rule**, **Global** or **Direct**.

Revisit a site from a managed device. Filter [Live connections](/en/other/oixclash#connections) by device IP or domain to check the outbound. If a request is missing, check device policies and the default gateway. You do not need to configure a system proxy on each device or enable TUN separately in MetaCubeXD.

[Mainland China IP bypass](/en/other/oixclash-bypass#mainland) is on by default on both platforms. Real addresses on the list bypass the core even in Global mode. Standard mode and IPv4 TUN check IPv4 only. Dual-stack TUN checks both IPv4 and IPv6.

### Block IPv6 bypass {#ipv6-bypass}

Standard and TUN · IPv4 do not proxy IPv6. Blocking IPv6 bypass is off by default and cannot be combined with dual-stack interception. **Affected devices lose access to external IPv6-only services when it is on.** Devices set to direct by MAC address are exempt. IPv6 rules cannot distinguish devices by IPv4 address, so use MAC addresses for per-device settings.

On OpenWrt, select **Devices → Block IPv6 bypass**. On Merlin, select **高级设置 → 阻止 IPv6 绕过** (Advanced settings → Block IPv6 bypass). Save and apply. Check status for rule errors, disconnect and reconnect the device to the network and verify IPv4 capture with a new connection. This blocks external IPv6 connections rather than proxying them.

## Enable TUN, dual-stack IPv6 and guest networks {#tun}

[Check both versions](/en/other/oixclash#updates) and verify the main LAN works first. **Switching interception restarts the core and interrupts connections.** Back up your settings and work from a main-LAN device.

- **Standard** (标准模式): captures IPv4 TCP and DNS on the main LAN only. UDP is optional.
- **TUN · IPv4**: captures IPv4 TCP, UDP and DNS on the main LAN and selected guest networks.
- **Dual stack**: adds IPv6 TCP, UDP and DNS on those networks. Choose **TUN · Dual stack** on OpenWrt or **TUN · IPv4 + IPv6** on Merlin.

TUN requires a working `/dev/net/tun`, full iproute2 (`ip-full` on OpenWrt), IPv4 forwarding, policy routing and firewall support. It enables UDP automatically without Standard mode’s TPROXY requirement. Dual stack also needs IPv6 forwarding, an IPv6 default route, a valid IPv6 address on each managed interface, IPv6 firewall support and IPv6 NAT. The plugin does not install these dependencies for you.

1. On **OpenWrt**, open **Services → oixClash → Advanced routing → Interception**. On **Merlin**, expand **高级设置 → 接管方式** (Advanced settings → Interception). Before choosing dual stack, replace individual IPv4 addresses in both proxy and direct lists with MAC addresses and turn off IPv6 bypass blocking.
2. Leave **Guest interfaces** (访客网接口) blank for the main LAN only. **Include only networks already allowed online and isolated by the firmware.** Enter up to three active bridge or VLAN device names, each with its own private IPv4 address. Separate names with spaces, e.g. `br-guest br-iot` on OpenWrt or `br1 br2` on Merlin. Do not enter SSIDs, logical network names, uplinks or bridge members.
3. Save and apply. On OpenWrt, confirming a TUN or guest change starts the service. On Merlin, turn on **开启** (Enable) too. Check status and test from the main LAN and each selected guest network. Test IPv6 separately for dual stack. Confirm guests still cannot access protected LAN resources.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-tun-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Configure dual stack and guest interfaces on OpenWrt">
    <img src="/illustrations/oixclash-openwrt-tun-en.svg?v=20261223-4" alt="Configure dual stack and guest interfaces on OpenWrt" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

Guests share the main LAN’s device policies. The plugin does not create guest networks or capture the router’s own traffic or unselected networks. The core now sends the selected traffic, so retest access restrictions, parental controls and multi-WAN policies. Mainland China IP bypass remains active in TUN mode on both platforms if enabled.

Check [common ports and QUIC settings](/en/other/oixclash-lan#ports) on both platforms. With automatic traffic sniffing, OpenWrt checks memory and load at startup. It may disable sniffing under pressure, affecting domain routing.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-tun-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Configure dual stack and guest interfaces on Merlin">
    <img src="/illustrations/oixclash-merlin-tun-en.svg?v=20261223-1" alt="Configure dual stack and guest interfaces on Merlin" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English reference with Chinese control names · Chinese-only plugin UI</figcaption>
</figure>

### If applying fails or you want to return to Standard {#tun-recovery}

- Missing capabilities prevent the change without replacing saved settings. If the trial fails, the plugin reverts the change and attempts to restore the previous service. Verify recovery before retrying.
- On OpenWrt, use **Check TUN routing** and reconnect with saved settings if needed. On Merlin, **重建接管规则** (Rebuild capture rules) restarts the service if it detects faulty TUN rules.
- Choose **Standard** and review the UDP switch before saving. If OpenWrt lacks Standard mode UDP components, switch back to Redir-Host and turn off UDP forwarding. Backups do not migrate interception mode or guest interfaces. Select them again on a replacement router.

## WebRTC leak protection {#webrtc}

Off by default. **If the firewall cannot identify STUN, compatibility mode restricts public UDP for the affected IP family. This can disrupt games, calls and QUIC.** To restore normal behavior, turn the option off and save.

1. Verify that the browser’s device uses the proxy. Use MAC addresses for individual devices in both the proxy and direct lists.
2. Enable **Devices → WebRTC leak protection** on OpenWrt or **高级设置 → WebRTC 防泄漏** on Merlin. Save and apply. Check status for active public UDP STUN blocking, compatibility mode or an inactive warning.
3. End active calls, reopen the browser and repeat the WebRTC Leak Test. If the website itself still shows your ISP address, check routing rules and IPv6 interception separately.

This does not disable browser WebRTC or hide local interface addresses. It does not protect direct devices, the router itself or traffic while the service is stopped.

## Set DNS on this router {#configure-dns}

For OpenWrt, follow the [LuCI DNS steps](/en/other/oixclash-openwrt#network). The steps below are for Merlin.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-dns-en.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Custom direct and proxy DNS fields and the Merlin save button">
    <img src="/illustrations/oixclash-dns-en.svg?v=20261127-5" alt="Custom direct and proxy DNS fields and the Merlin save button" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English guide to the Chinese plugin interface · Fictional data</figcaption>
</figure>

1. Open **高级设置 → DNS 设置 → 展开 DNS 设置** (Advanced settings → DNS settings → Expand DNS settings). Leave **使用自定义 DNS** (Use custom DNS) unchecked to follow the subscription. Select it for a local override.
2. Under **直连 DNS** (Direct DNS), enter an IPv4 address with an optional port, or an HTTPS URL. **代理 DNS** (Proxy DNS) accepts HTTPS URLs and sends queries through the `Proxy` group. Omit the `#Proxy` suffix. Each field takes one to four addresses separated by commas.
3. Select **保存并应用** (Save and apply). Once running, select **自检** (Self-check). On an included device, query a fresh domain using the router as its DNS server. To confirm a particular upstream, check that domain in the resolver’s own query records. **面板下发的 DNS** always shows the subscription’s original values.
4. To restore the subscription’s DNS, clear **使用自定义 DNS** and save. The router retains your entries for later use.

### What if DNS returns virtual IPs or times out? {#dns-bypass}

[Mainland China IP bypass](/en/other/oixclash-bypass#mainland) and [custom IP bypass](/en/other/oixclash-bypass#manual) only match real destinations. With Fake-IP, the device connects to a virtual address handled by the core. If a filter returns a real address, the router checks it against the bypass lists.

With mainland China IP bypass enabled, Merlin returns virtual addresses for some Google Play Store domains by default. On OpenWrt in Rule or Global mode, this exception applies even with Redir-Host. It keeps downloads under core control when a CDN would otherwise resolve to a mainland China IP and go direct.

- **Play Store downloads stall.** Check that the device uses the router for DNS. Check whether Private DNS or custom filters change the answer. Close the store app, reconnect to Wi-Fi and try again.
- **DNS times out across sites.** [Check the core version](/en/other/oixclash#updates). Core `alpha-oix-7c9e463` improves recovery when a resolver is unavailable or one address family responds slowly. In [network tools](/en/other/oixclash#checks), select **DNS** beside a listed site to see the core’s response. Open that site on your device to compare. If you use custom DNS, record your settings, turn it off temporarily and save. Repeat the test, then restore your settings.

### Return IPv6 addresses for direct domains {#ipv6-dns}

For direct IPv6 access to a NAS, enable **Direct IPv6 DNS** even in Standard mode. This option is off by default and requires v0.0.53 or later with a matching core. It affects DNS requests captured by oixClash. Proxying IPv6 traffic still requires [dual-stack TUN](#tun).

1. Choose Rule mode. Add `DOMAIN,nas.example.com,DIRECT` to the `+rules` list of an [override module](/en/other/oixclash-overrides#rules) or the rules for your source. Replace the domain with your NAS hostname. Check for earlier matches.
2. On OpenWrt, turn on **Direct IPv6 DNS** under **Devices**. On Merlin, open **高级设置 → DNS 设置 → 展开 DNS 设置** and check **仅直连域名解析 IPv6** (Resolve IPv6 only for direct domains). Review other drafts and save and apply.
3. Reconnect a managed device or clear its DNS cache. Query the router’s DNS for the NAS hostname’s AAAA record. Expect a real IPv6 address if the upstream has one. Test a proxied domain and expect no AAAA result. Rejected domains also return no IPv6 addresses. IPv4 resolution stays unchanged.

Direct access to public IPv6 destinations requires IPv6 connectivity. **Turning off [bypass protection](#ipv6-bypass) allows direct external IPv6 traffic.** Do so only if you accept this effect. For unexpected answers, check the mode, policy group and any separate DNS on the device. With protocol-specific rules, both TCP and UDP must go direct for an IPv6 answer.

### Extend the Fake-IP filter on OpenWrt {#fake-ip-filter}

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-dns-filter-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Choose Fake-IP on OpenWrt and distinguish Direct IPv6 DNS from domain filtering">
    <img src="/illustrations/oixclash-openwrt-dns-filter-en.svg?v=20261223-2" alt="Choose Fake-IP on OpenWrt and distinguish Direct IPv6 DNS from domain filtering" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. Under **Devices → DNS mode**, choose `Fake-IP`. In Standard mode, first install the [firewall-specific components](/en/other/oixclash-openwrt#firewall) and enable UDP forwarding.
2. Enter one domain per line in **Fake-IP filter**, up to 2048 characters. `nas.example.com` matches that name alone. `+.example.org` matches the base domain and all subdomains. Select **Save & apply**.
3. Reconnect the device and resolve the names again. Matches should return real addresses. **Filtering changes DNS answers only.** Real addresses on a bypass list go direct. Proxy mode applies to connections that reach the core. Clearing the field keeps built-in filters. Redir-Host retains the custom list but pauses it. Local backups include the list.

If **Traffic sniffing** is available, normally leave it on **Auto**. Limited resources at startup can reduce sniffing and affect domain rules. Check that the device uses router DNS before adjusting this option and testing new connections.

## Choose a node, policy group or relay entry {#routing}

On both platforms, [Network tools → Nodes & policies](/en/other/oixclash#tools) lets you switch nodes in manual groups without opening the dashboard. The steps below use MetaCubeXD on Merlin.

<figure class="guide-figure">
  <a href="/illustrations/metacubexd-groups-en.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Choose a node in the MetaCubeXD dashboard opened by oixClash">
    <img src="/illustrations/metacubexd-groups-en.svg?v=20261127-5" alt="Choose a node in the MetaCubeXD dashboard opened by oixClash" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustrated interface · Fictional data</figcaption>
</figure>

1. In the router's Software Center, open oixClash and find **运行 → 主策略** (Run → Main policy). Click **切换节点** (Switch nodes). In MetaCubeXD, open **Proxies**, expand the site's Select group and choose a node. If you select a subgroup, open it to choose its member.
2. To send a site through a particular group, point its domain to that group in [account custom rules](/en/other/oixclash-rules#routing-rules). Revisit the site from a LAN device and check the matched rule and exit in the dashboard's **Connections** view.
3. The plugin's node switcher selects an existing outbound. For multihop routing with managed nodes, eligible accounts can configure an [internal relay](/en/account/relay#internal-relay) on the website. Then select the path's **entry node** in the router's Select group.
