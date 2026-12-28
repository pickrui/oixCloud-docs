# oixClash LAN proxy and advanced routing

Connect on [OpenWrt](/en/other/oixclash-openwrt) or [Merlin](/en/other/oixclash-merlin-connect) and check [plugin and core versions](/en/other/oixclash#updates). These instructions cover [v0.0.66](https://github.com/pickrui/oixclash-merlin/releases/tag/v0.0.66). Device-based transparent routing works without a manual proxy on the device.

## Manual proxy on OpenWrt {#openwrt}

1. From the primary LAN, open **Services → oixClash** and expand **Advanced routing**. Record current values. Applying changes may briefly interrupt connections. The [mainland China IP bypass switch](/en/other/oixclash-bypass#mainland) in the same section controls transparent routing. Leave it unchanged when setting up the manual proxy.
2. Enable **LAN proxy**, off by default. Fill in **Proxy username** and **Proxy password** using printable ASCII. Keep colons out of the username and click **Save & apply**. Keep your website password separate. On later edits, leave both fields empty to keep the credentials or enter both to change them.
3. In an app on the primary LAN, enter the displayed primary LAN IPv4 address, port `7890` and these credentials. Choose HTTP or SOCKS5. Only TCP is supported. Start a new connection and check the exit. If it fails, check the primary interface, firmware firewall and app authentication support. Keep the port off the public internet.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-lan-en.svg?v=20261228-1" target="_blank" rel="noopener" aria-label="Open Advanced routing and check LAN proxy settings">
    <img src="/illustrations/oixclash-openwrt-lan-en.svg?v=20261228-1" alt="Open Advanced routing and check LAN proxy settings" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

**Disabling LAN proxy and saving clears its credentials. Backups transfer neither the switch nor credentials.** Remove manual proxy settings from devices before disabling it.

## Authentication on Merlin {#merlin}

Go to **软件中心 → oixClash → 高级设置 · 代理、DNS 与规则 → 局域网代理认证** (Software Center → oixClash → Advanced settings → LAN proxy authentication).

Devices connecting manually to port `7890` on the router can use **局域网代理认证** (LAN proxy authentication), off by default. **Enabling it disables manual SOCKS5 UDP.** Transparent TCP, UDP and DNS handling continue unchanged. Enter a separate username and password, select **保存并应用** (Save and apply) and use the same credentials for HTTP or SOCKS5 TCP clients. Backups omit credentials. Disabling authentication and saving clears them.

## Ports for games, calls and browsing {#ports}

Use **Advanced routing** on OpenWrt or **高级设置** on Merlin. Both options below default to on for new installations. OpenWrt upgrades preserve saved choices and keep either option off if missing from an old configuration.

- **Common ports only** captures common destination ports. Other ports on real addresses normally go direct. Fake-IP connections still reach the core for address recovery. For games or calls on other ports, turn this off and check UDP in the [interception settings](/en/other/oixclash-network#tun).
- **Block QUIC** blocks UDP/443 in scope even without UDP forwarding. Apps supporting fallback may try TCP. On OpenWrt, direct devices and bypassed destinations are exempt. This affects IPv6 only in dual-stack TUN.

Change one setting at a time. Apply, reopen the app and test. Restore the previous value and reconnect if it does not help.
