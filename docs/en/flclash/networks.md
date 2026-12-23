---
description: Share a LAN proxy, configure local credentials and pause on Wi-Fi or Android network conditions
---

# LAN proxy and network exclusions

<figure class="guide-figure">
  <a href="/illustrations/flclash-lan-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Find LAN proxy and port settings">
    <img src="/illustrations/flclash-lan-en.svg?v=20261223-4" alt="Find LAN proxy and port settings" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation based on the maintained version · Fictional data</figcaption>
</figure>

## Share a local proxy

1. Keep FlClash for oixCloud running with a working profile.
2. Enable **Allow LAN** under **Tools → General → Inbound**, then check the mixed port in **Port**.
3. On the other device, enter this computer's LAN IP and mixed port, using HTTP or SOCKS as supported by that device's app.
4. Allow the trusted LAN through the firewall, then test the target app and inspect connection records.

The other device cannot use `127.0.0.1` to refer to this computer. Sharing a listener does not automatically capture your entire household network: configure the device or app that will use it.

### Local proxy authentication

Enable local proxy authentication under **Tools → General → Inbound**, then open **Account / Password** to view or change the credentials. Enter the same credentials in the other device's proxy settings. These protect the local listener and are separate from your oixCloud account password.

With authentication enabled, the client does not automatically set the system HTTP proxy. Apps using an explicit proxy must support a username and password. Whether this computer needs TUN depends on how traffic should be captured; see [System Proxy and TUN](/en/flclash/capture).

Restrict use to trusted LANs and do not forward the port to the public internet. Network isolation and firewalls can still block connections from other devices.

### Connect a local web dashboard {#controller}

In v0.9.5 with a managed profile, open **Tools → General → Inbound** and enable the external controller for that profile. Keep it on loopback. Use the displayed address and credentials in your own dashboard. Enable cross-origin access only when required by a trusted dashboard and disable it afterwards. This is a management endpoint, separate from the LAN proxy port.

## Local hostnames in the Windows system proxy

The `<local>` entry in the system proxy bypass list sends single-label names such as `printer` directly. To send those names through the system proxy, remove the entry from the Windows bypass list and reapply your settings. macOS and Linux ignore this entry.

## Select a node by network {#scenes}

1. Check the active profile, open **Network scenes** in the **Network** section of **Tools** and add a scene. Select a manual group and a node.
2. Choose Wi-Fi, **Specific Wi-Fi (SSID)**, cellular or Ethernet. For a specific SSID, enter the exact name. Check location access if the name is unavailable.
3. Completing the selection saves the rule automatically. New rules go first. Each profile holds up to 64 rules. The first match per group wins. Put a specific SSID before general Wi-Fi, switch networks and check the group with a new connection.

<figure class="guide-figure">
  <a href="/illustrations/flclash-scenes-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Select a different node for a manual group on a specific Wi-Fi">
    <img src="/illustrations/flclash-scenes-en.svg?v=20261223-3" alt="Select a different node for a manual group on a specific Wi-Fi" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

[Manual selection](/en/flclash/proxies#choose-outbound) takes precedence until the network changes. Choose **Use scene now** from the menu to restore scene selection immediately. A matching pause condition takes priority.

## Pause on a named Wi-Fi network

Open **Tools → General → Startup and background → On demand** and choose the Wi-Fi pause list. You can also search Tools for **On demand**.

1. Add the exact Wi-Fi name to pause proxying while connected to it.
2. On Android/macOS, follow the location-permission prompt if the name cannot be read. SSID matching cannot work without an available network name.
3. Leaving that Wi-Fi resumes proxying only while the app remains started. This feature does not restart an app you stopped manually.
4. Check connection state and the target app on both a listed Wi-Fi and a network not in the list.

Identical Wi-Fi names do not establish that two networks are the same trusted network; the name is not an authentication mechanism.

## Android: pause by IP or gateway

The current IP/gateway pause control is shown only on Android, on the same **On demand** page. It accepts Wi-Fi/Ethernet IPv4 addresses, networks and gateway rules, with up to 16 comma-separated entries, for example:

```text
192.168.1.0/24,gateway:192.168.1.1
```

Replace the examples with your actual network; IPv6 conditions are not accepted here. Matching environments pause forwarding, and leaving them resumes according to the app's running state. Common subnets recur across unrelated networks, so check the rule's scope to avoid unwanted pauses.

## Pausing versus routing

Network exclusion affects the current environment, routing rules affect destinations, and Android access control affects applications. Check for an intentional network pause before investigating nodes, DNS or rules.
