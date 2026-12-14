# Install oixClash on OpenWrt {#openwrt}

Disable other transparent proxies first. For ASUS routers with KoolCenter, see [Merlin](/en/other/oixclash-merlin).

## Choose an installation method {#install}

Check the [latest stable release](https://github.com/pickrui/oixclash-merlin/releases/latest) for the IPK or script below. If the file is not listed, that option is not available in this release. Never upload a Merlin archive to OpenWrt.

You need LuCI and procd on x86_64, AArch64 or ARMv7 with NEON, VFPv3 or VFPv4. Check installed components on OpenWrt or ImmortalWrt rather than relying on the release number. Allow space for the compressed core (about 18–24 MB) and dependencies. We recommend at least 512 MB RAM. Use small subscriptions on 256 MB devices.

### Check firewall requirements {#firewall}

| Firewall | Default TCP and DNS | Extra packages for UDP forwarding or Fake-IP |
| --- | --- | --- |
| firewall4 (common from 22.03) | `fw4`, `nft` | `ip-full`, `kmod-nft-tproxy` |
| firewall3 (from v0.0.51, opkg only, based on 21.02.7) | `fw3`, legacy 1.8 `iptables` and `iptables-restore`, `iptables-mod-extra` | `ip-full`, `iptables-mod-tproxy` |

If both are installed, firewall4 takes priority. Do not replace the system firewall. IPv6 bypass protection on firewall3 also requires legacy `ip6tables` and `ip6tables-restore`. Use matching firmware feeds and never force incompatible packages or kernel modules.

On older firmware without ucode, the IPK can use its bundled runtime but still needs matching musl, `libjson-c.so.5` and `libgcc_s.so.1`. If only some ucode modules are installed, complete the native installation from the firmware feeds.

### Run the installer or upload an IPK {#package}

**The script is recommended, especially for apk or firewall3.** Download `oixclash-openwrt.sh` from v0.0.51 or later and upload it to `/tmp` on the router. Verify the script version before running this read-only check in the router terminal:

```sh
sh /tmp/oixclash-openwrt.sh check
```

**Older scripts do not have a read-only check mode.** Confirm firmware, architecture, firewall and package manager compatibility. Check package feeds, RAM and free space before installing below. The script selects the package and tries to install missing `iptables-mod-extra` on firewall3.

```sh
sh /tmp/oixclash-openwrt.sh
```

**Browser only (opkg):** Install `iptables-mod-extra` first on firewall3. Under **System → Software**, select **Update lists**, then **Upload Package**. Choose the release's `luci-app-oixclash_…_all.ipk` and confirm dependencies. Keep signature verification enabled.

## Sign in and enable {#login}

Refresh LuCI and open **Services → oixClash**. Without an account, skip sign-in and [import an independent subscription](#subscription). Use the globe to select English or Chinese. **If you joined a team with a website account, clear the option to enable after sign-in first** to avoid using personal data.

- **Email:** Enter your email and password and select **Sign in & enable**. Allow time for core preparation on first use.
- **Use a token:** Paste a [personal Access Token](/en/account/access-tokens#manual-token) or a [team token](/en/account/team#token). A team token connects directly to its seat.
- **Sign in with Google:** Open LuCI at the router’s LAN address, allow pop-ups, choose an existing account email and return after authorization.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-login-en.svg?v=20261214" target="_blank" rel="noopener" aria-label="Sign-in options in LuCI">
    <img src="/illustrations/oixclash-openwrt-login-en.svg?v=20261214" alt="Sign-in options in LuCI" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

### Switch team plans {#team-plan}

With a website account, select **Sign in only** and open **Account**. **Switching clears the previous plan cache and node selection and may briefly interrupt connections.** Select the team or personal plan, then **Switch plan**. Confirm the plan, turn on the main switch and check the nodes again. A revoked seat does not fall back to your personal plan.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-team-en.svg?v=20261214" target="_blank" rel="noopener" aria-label="Switch plans under Account">
    <img src="/illustrations/oixclash-openwrt-team-en.svg?v=20261214" alt="Switch plans under Account" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Import an independent subscription without signing in {#subscription}

Available from v0.0.51. **Changing sources interrupts the proxy.** Make sure you can sign back in, then stop the service and sign out. Both plugin and core must support imports. If the core is incompatible, [update it first](#update-openwrt).

1. Under **Services → oixClash → Overview**, open **Independent subscriptions → Import subscription or hosted configuration**.
2. Enter a descriptive name. Supply either a public HTTPS subscription URL or a local file, not both. Only use trusted sources. Never put the URL in the name.
3. Select **Import subscription**. **Importing does not start the service.** Select **Use** in the list, verify the active source, then enable the service and test a LAN connection.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-subscription-en.svg?v=20261214-51" target="_blank" rel="noopener" aria-label="OpenWrt: import an independent subscription">
    <img src="/illustrations/oixclash-openwrt-subscription-en.svg?v=20261214-51" alt="OpenWrt: import an independent subscription" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

- **Import failed:** Keep up to eight profiles, each no larger than 1 MiB. Use a self-contained Clash/Mihomo YAML or a compatible list of node links, optionally Base64-encoded. Third-party DNS, scripts and external providers are not loaded. Ask for a simplified profile if nodes, groups or rules are incompatible.
- **Refresh:** Remote subscriptions default to daily updates. Only the active source updates automatically while running. Failed refreshes keep the last saved profile. Select **Refresh subscription** for a manual update. Reimport local files.
- **Return to your account:** Stop the service, select **Switch to oixCloud** and sign in again. Independent subscriptions do not sync account plans, node filters or account rules. Settings backups exclude subscription URLs and node credentials.

## Verify the connection and main policy {#status}

1. Check that the core is running. Select **Main policy** or the node switcher, choose a node and run **Test connection**.
2. Try a direct and a proxied site from a main LAN device. Direct mode skips proxy latency. An unavailable latency test alone does not mean you are offline if the main policy is not a manual selector.
3. In account mode, the plan bar shows remaining data. The 60-second charts include direct traffic through the LAN interface and are not billing records.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-status-en.svg?v=20261214" target="_blank" rel="noopener" aria-label="Check service status, policy and modes">
    <img src="/illustrations/oixclash-openwrt-status-en.svg?v=20261214" alt="Check service status, policy and modes" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Devices, DNS and proxy mode {#network}

By default, only IPv4 TCP and DNS on `lan` are captured. The router itself, other interfaces and IPv6 are excluded. Note current settings first. **Save & apply** can briefly interrupt connections.

- **Devices:** Find a device by name or IP and choose Direct to exclude it. Verify the filter before bulk changes: matching offline devices are included.
- **Proxy mode:** Use Rule for everyday traffic. In account mode, [edit account rules](/en/other/oixclash-rules) if needed. Global does not include excluded devices. Direct keeps DNS settings active. Turn off the main switch to stop capture.
- **DNS mode:** Redir-Host returns real addresses by default. For Fake-IP, install the [packages for your firewall](#firewall) and enable UDP forwarding first. Reconnect devices or clear their DNS cache after applying.
- **Custom DNS:** Enter one to four comma-separated addresses per group. Use HTTPS URLs with a path for proxy DNS. Direct DNS also accepts IPv4 or IPv4:port.
- **IPv6 bypass protection:** Enabling this blocks access to external IPv6-only services for affected devices. It does not proxy IPv6. Device exceptions match by MAC address.

## Backups and updates {#update-openwrt}

Export saved settings under **Backups**. Portable backups retain device policies, notes and the UDP switch. Local backups also include modes, DNS and IPv6 settings. Neither transfers accounts, nodes or the enabled state. Review the imported draft before **Save & apply**. Keep backups private as they may contain device addresses.

**Installation can briefly interrupt connections.** Click a version at the top or open **Maintenance**:

1. **Plugin:** Select **Check for updates → Download & verify → Install update**. If missing, follow the [installation steps](#install) with a newly downloaded script. Rerunning an old script will not upgrade the plugin.
2. **Core:** Select **Check for core updates → Download & install core**. Use the rollback option if a backup is available. The reverted build will not be silently reinstalled.
3. In account mode, **Update nodes** only refreshes nodes, groups and rules. Use it after changing personal node filters on the website.

Silent automatic updates are on by default, even when the proxy is off. Installation is attempted only between 02:00 and 05:00 router time when combined LAN upload and download averages below 64 KiB/s in each of five consecutive minutes. It waits if the panel is in use or traffic cannot be checked. Clear the option to keep notifications but require manual installation.

**Sign out before rolling back the plugin** to avoid accidental use of personal data. Upload the retained older script as `/tmp/oixclash-old.sh` and run `sh /tmp/oixclash-old.sh rollback`. Keep signature checks enabled. Sign in again, verify plan support, enable manually and [test the connection](#status).
