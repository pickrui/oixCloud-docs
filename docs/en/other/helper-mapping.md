# Helper local ports and LAN access

Complete [installation and sign-in](/en/other/surge) first. The default loopback listener is for Surge or another proxy app on the same Mac.

<figure class="guide-figure">
  <a href="/illustrations/helper-lan-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="oixCloud Helper · Set ports and LAN access">
    <img src="/illustrations/helper-lan-en.svg?v=20261213-1" alt="oixCloud Helper · Set ports and LAN access" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Right-click the oixCloud menu-bar icon to open this menu · Simulated data</figcaption>
</figure>

## Configuration ports versus proxy ports

| Default port | Purpose |
| --- | --- |
| `6172` | HTTP configuration/node-list service, not an ordinary HTTP proxy |
| `7100` | Mixed proxy in menu-bar single-port mode |
| Starting at `7200` | Per-node listeners in mapping mode |

Right-click the oixCloud menu-bar icon. **Settings → Local port…** changes only the mixed proxy port in single-port mode. Check the configuration service port in the URL copied from **Setup** and the actual multi-port assignments under **Nodes**. Update clients and reapply the configuration in Surge after changes.

The default configuration service is `http://127.0.0.1:6172`:

| Path | Content |
| --- | --- |
| `/` | Surge profile for the current mode |
| `/list` | Surge `policy-path` node list |
| `/clash` | Clash YAML Provider to reference from a full configuration |
| `/opensurge` | OpenSurge import configuration |
| `/map` | Menu-bar mode's port-mapping configuration |
| `/health` | Unauthenticated HTTP liveness check. Test the proxy separately after receiving `ok`. |
| `/status` | Running version, readiness and mapping count. Non-loopback listeners require `lanAuth` and valid credentials. |

Under **Setup** in the dashboard, choose the action you need:

- **Copy local node list URL** copies the Surge `/list` URL, not the Clash `/clash` URL. It may contain credentials when authentication is on. Paste it only into a trusted, compatible local app and do not share it.
- Exporting enables start at login for non-Homebrew installations. Select **Export OpenSurge config**, then import the YAML file selected in Finder from **Sources** in OpenSurge.

## Access from trusted LAN devices

**Turning LAN access on or off clears custom bind addresses for all fixed listeners, including disabled ones.** Record those addresses and restrict firewall access to trusted sources before changing this setting.

1. Set a dedicated username and password under **Settings → LAN authentication…**.
2. Enable **Allow LAN access** and permit the required trusted-LAN traffic through the system firewall.
3. On the other device, use the Helper computer's LAN IP, not `127.0.0.1`. Choose the configuration or proxy port according to the task.
4. Supply HTTP Basic credentials when retrieving protected profiles, or HTTP/SOCKS5 proxy credentials for the proxy protocol in use.
5. Refresh the receiving client's configuration and test a new connection. Update it again when the Mac's IP, port or authentication changes.

**Check the listeners after restarting.** Local port, LAN access and authentication changes take effect when Helper restarts. If Settings shows **off after restart**, the old LAN listener may still be active. Finish signing in, saving edits or checking out, then [restart using your usual method](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#restart-the-menu-bar-app). Verify that the pending restart label is gone and check listener addresses and authentication before reapplying in Surge.

Allow only the network scope you need; do not expose these ports publicly through router forwarding. LAN authentication is separate from your oixCloud sign-in credentials.

## Fixed mappings and node changes

### Manage fixed ports on Mac {#fixed-ports}

**Applying enabled fixed ports replaces automatic mappings. Fixed only with no enabled entries disables all mappings.** Note the ports other apps use first.

1. Right-click the menu bar icon and choose **Open management window → Fixed ports**. Select **Add**, choose a node, a unique alias, protocol and free port. Avoid local proxy and profile service ports.
2. In **Fixed only**, check that every required entry is enabled, then choose **Save and apply**. Editing only disabled entries and choosing **Save** leaves current mappings running.
3. Check status and test from a downstream app. Refresh its local subscription or reapply in Surge if necessary. Switching back to **Automatic** and applying disables and retains fixed entries.

<figure class="guide-figure">
  <a href="/illustrations/helper-ports-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Check the mode and enabled fixed ports before applying">
    <img src="/illustrations/helper-ports-en.svg?v=20261223-3" alt="Check the mode and enabled fixed ports before applying" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### Command line and containers

In CLI configuration, omitting `listeners` enables automatic mappings, `[]` creates no mapped listeners, and a nonempty array creates only declared listeners. A fixed node name must exactly match the current list; filtering it out prevents that listener from being created.

After changing the [node name language](/en/account/subscriptions#node-language), recheck the names in fixed mappings. Automatic mappings change with the node list. Do not assume an automatic port permanently identifies one node. Use fixed mappings for applications requiring stable ports and confirm the target node remains available.

## UDP and reachability

SOCKS5 UDP forwarding uses separate association ports; opening only the TCP proxy port is insufficient. Containers/NAT also need a UDP range and a reachable advertised address; see [Linux and runtime diagnostics](/en/other/helper-linux).

For LAN failures, check listening address, computer IP, firewall, credentials, retained nodes and port conflicts in that order. Reaching the configuration page does not prove an upstream proxy works.
