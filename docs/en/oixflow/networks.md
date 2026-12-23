---
description: "Configure network presets, share a local proxy and check tunnel compatibility."
---

# Network profiles and local access

For iPhone / iPad.

## Apply settings by network

<figure class="guide-figure">
  <a href="/illustrations/oixflow-networks-en.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · Apply settings for one network">
    <img src="/illustrations/oixflow-networks-en.svg?v=20261123-1" alt="oixFlow · Apply settings for one network" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

Open **Settings**, then **Network Profiles** in the **Network** section. Network is a section heading, not an intermediate page.

1. Add the current Wi-Fi, enter an exact Wi-Fi name (SSID), or create a cellular profile.
2. Set mode, Final Route, routing rules, DNS and IPv6 as needed. Inherit follows global settings.
3. Save, connect and inspect the active profile and actual requests on that network.
4. Switch to a network without a matching profile and verify that global settings apply again.

| Setting | Effect |
| --- | --- |
| Direct mode | Sends traffic directly |
| Direct Final Route | Only affects unmatched traffic; matching rules can still use a proxy |
| Auto Connect | Starts VPN on the matching network; global Always On takes priority |
| Inherit | Uses the corresponding global setting |

A profile can use custom routing rules. Check this choice when global rule changes appear ineffective.

### Match several networks with one condition {#conditions}

In **Settings → Network Profiles**, choose **Add Condition** under **Network Conditions**. For example, `SSID:Office-*` matches Wi-Fi names beginning with `Office-` and `TYPE:WIRED` matches wired networks. Choose the mode, DNS and other settings and save. Edit the existing entry if a profile already exists. Use the dedicated cellular profile for cellular networks.

While connected, the order is exact BSSID, exact SSID, gateway, BSSID pattern, SSID pattern, then interface. The first match breaks ties. To change only one group’s outbound, use a [Network Conditions group](/en/oixflow/policies#network-conditions).

### Detect a gateway on trusted Wi-Fi {#gateway}

**The beacon is unauthenticated. A gateway reply switches traffic to Direct.** Use this only on a trusted access point running Anywhere Gateway. Leave it off on public Wi-Fi.

Join that Wi-Fi, check the current network under **Settings → Network Profiles** and turn on **Detect Anywhere Gateway on This Wi-Fi**. Start a new connection and verify its route. To stop detection, turn it off on the original network or choose **Forget Trusted Gateway** after switching networks.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-gateway-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Enable or stop gateway detection on trusted Wi-Fi">
    <img src="/illustrations/oixflow-gateway-en.svg?v=20261223-3" alt="Enable or stop gateway detection on trusted Wi-Fi" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Profiles and excluded routes

Network Profiles selects settings for the current Wi-Fi or cellular environment. **Proxies → Policies → Routing Rules → Excluded Routes** makes matching destination domains or networks direct. Exclusions precede ordinary rules, so verify address ranges first.

## Local proxy service

Open **Proxy Service** in the Network section of Settings and configure the port and access scope. Another device must use this device's LAN address and the matching proxy protocol/port.

Keep the client connected on a reachable network. Other devices must support the protocol. Use trusted LANs and do not forward the listener to the public internet.

### Manage connected devices {#clients}

Use a trusted network. **Proxy Clients** appears only after you enable **Allow Wi-Fi Access** or **Allow Hotspot Access** under **Settings → Proxy Service**. Enable only the access method you need.

1. Open **Proxy Service → Proxy Clients**, expand a device IP and tap **Client Connections**. Only this session is listed. Inactive devices disappear after five minutes.
2. Under **Proxy Mode**, choose **Follow Global**, **Direct**, **Proxy** or **Rule**. This affects new connections from that device on this network until its entry expires.
3. Before interrupting existing connections, check for active transfers. Swipe a connection and choose **Disconnect**, or confirm **Disconnect All**, then retry from that device.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-clients-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Inspect one device and choose a temporary proxy mode">
    <img src="/illustrations/oixflow-clients-en.svg?v=20261223-3" alt="Inspect one device and choose a temporary proxy mode" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

For a lasting rule, first check that the source IP is stable. **Source IP rules apply across networks and may match another device if the address is reassigned.** Expand the device on the client list, tap **Add Source IP Rule** and check the address and target before saving.

## Advanced network controls

IPv6, Enhanced Compatibility Mode and Apple push capture solve different problems. Keep defaults unless needed and change one setting at a time. Read in-app explanations before changing options such as **Include All Networks** or on-demand connections.

In **Settings → Advanced Settings → Tunnel**, **Include All Networks** and **Enhanced Compatibility Mode** are mutually exclusive. Including all networks may affect hotspot IPv4 connectivity and system updates. If either stops working after the change, record the previous setting, turn it off, reconnect and retry.

To inspect this device and switch its node from a browser on the same network, use [Local Controller](/en/oixflow/local-control). Its HTTPS control port is separate from the HTTP/SOCKS5 proxy service.
