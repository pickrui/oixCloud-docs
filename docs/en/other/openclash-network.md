# OpenClash traffic capture and DNS {#openclash-network}

## Switch proxy modes or enable TUN {#capture-mode}

<figure class="guide-figure">
  <a href="/illustrations/openclash-modes-en.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Proxy Mode, DNS mode and TUN on the OpenClash status page">
    <img src="/illustrations/openclash-modes-en.svg?v=20261127-5" alt="Proxy Mode, DNS mode and TUN on the OpenClash status page" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. In LuCI, open **Services → OpenClash → Overviews**. Under **Proxy Mode**, choose **Rule** for per-site routing, **Global** to send ordinary captured connections through the global group, or **Direct** for a direct exit.
2. To use the router’s virtual interface, select **TUN** under **Running Mode** on the same page. Wait for the service to resume. Fake-IP / Redir-Host controls the kind of DNS answer returned and can keep its current value.
3. On a device using this router as its gateway and included in access control, revisit a website. In the dashboard’s **Connections**, find the new record by hostname or device IP and check its exit. If it is missing, check the [port scope](/en/other/openclash-connect#common-ports) and bypass settings.

## Choose which LAN devices use the proxy {#devices}

1. Note the test device’s current IP and MAC. Open **Plugin Settings → Black&White → LAN Access Control Mode**. To bypass a few devices, choose **Black List Mode** and add the devices to bypass. To proxy only a few devices, prepare the full list before selecting **White List Mode** and adding the devices to proxy.
2. With Fake-IP, direct devices must bypass core DNS and proxied devices must use it. If the IP list is missing, check DNS hijacking and use **Firewall Redirect** as indicated by the page.
3. Save and apply. Start new connections on a listed device and an unlisted one. Filter the dashboard by source IP. Reserve a DHCP lease if addresses change. For private MAC addresses, use the one on this Wi-Fi network.

<figure class="guide-figure">
  <a href="/illustrations/openclash-devices-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Proxy only LAN devices on the allowlist">
    <img src="/illustrations/openclash-devices-en.svg?v=20261223-3" alt="Proxy only LAN devices on the allowlist" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### DNS returns 198.18.x.x but ping fails {#fake-ip}

Check the status page for Fake-IP mode. An address in the default `198.18.x.x` range may be a virtual address assigned by the core. A failed ping alone doesn’t diagnose a DNS problem.

On the same LAN device, open the site by its **original hostname**. In the dashboard’s **Connections**, check the hostname, source device and exit. If the site loads through the expected exit, leave DNS as it is. If no record appears, check [device access controls](#devices) and confirm that both the DNS query and the connection go through this router.

## Set and verify the router’s DNS {#configure-dns}

<figure class="guide-figure">
  <a href="/illustrations/openclash-dns-en.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Set and apply a nameserver for ordinary domains in Overwrite Settings">
    <img src="/illustrations/openclash-dns-en.svg?v=20261127-5" alt="Set and apply a nameserver for ordinary domains in Overwrite Settings" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

1. For everyday use you can keep the profile’s DNS. In **Plugin Settings → DNS Settings → Redirect Local DNS Setting**, check how LAN DNS is forwarded to OpenClash. Use Dnsmasq or firewall forwarding as appropriate for your network.
2. To change resolvers, open **Overwrite Settings → DNS Settings** and enable **Custom DNS Setting**. In the DNS server table below, add or edit a `nameserver` entry, set a reachable address, protocol and port, enable the row, then select **Apply Settings**.
3. Once running, open the active profile’s **⋯** menu under **Config Manage** and select **Download Running Config** and check `dns.nameserver`. On a LAN client, run `nslookup example.com ROUTER_LAN_IP` with the router’s actual address and check for an answer. To verify a particular upstream received the query, use a resolver whose records you can inspect and query a fresh domain.
