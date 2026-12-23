---
description: Switch channels and check beta support for subscription trust, session access, traffic rankings and account backups
---

# Update channels and beta features

## Switch channels or return to Stable {#channel}

1. Open **About → Update channel** on each device. The default is **Stable**. [Back up your profiles](/en/flclash/backup) and note your version and current selection first.
2. Choosing **Beta** cancels an unfinished download from the previous channel and checks for updates. Read the version and notes before confirming installation. For an older Mac build that cannot replace itself, follow the [manual update guide](/en/flclash/macos).
3. Select **Stable** to go back. Changing the channel alone does not downgrade the app. If in-app replacement is supported, confirm **Return to Stable** when prompted. Restart and verify the build, profile and connection. Some preview settings may be unavailable.

| Desktop package | How to change versions |
| --- | --- |
| Windows installer or Linux AppImage | Run the installed app or original AppImage and check the target version before accepting the installer prompt. |
| Windows ZIP or Linux DEB / RPM | Back up and quit. Download the target build for your architecture. Extract portable builds to a new empty folder or use the original package manager to install the chosen version. |
| macOS | The ad-hoc signature on 0.9.5 build `2026122223` prevents in-app replacement between that build and 0.9.6-pre.2. Get the target DMG and [install manually](/en/flclash/macos). Use the checksum for the target build. |

<figure class="guide-figure">
  <a href="/illustrations/flclash-channel-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Check the offered version after switching channels">
    <img src="/illustrations/flclash-channel-en.svg?v=20261223-4" alt="Check the offered version after switching channels" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

The following steps refer to published beta builds. **Stable v0.9.5 lacks these controls.** Check the full version in **About** as well as the selected channel.

### Check the active profile after upgrading {#compatibility}

Starting in v0.9.6-pre.1, the core is Concord. Review dashboard warnings, skipped nodes and the current selection. On Android, connect once in the app before using quick toggles or boot startup. Before confirming rollback, resolve any listed incompatibilities with networks, groups, upstream proxies or subscription scripts.

- Replace older `relay` groups with `dialer-proxy` using the [chain guide](/en/flclash/proxy-chains#create-chain). Unsupported Shadowsocks ciphers cause affected nodes to be skipped. External dashboards can no longer manage the core via `/restart` or `/upgrade`.
- In the profile’s group editor choose **Smart**, add members and adjust weights and tolerance as needed. Save, apply and check multiple new connections. Smart considers probe, connection and first response latency and ignores LightGBM parameters.
- Import Naive HTTPS or QUIC links under [custom nodes](/en/flclash/import-nodes#single-node). Where available, export from the node’s share menu. OpenVPN quick editing accepts multiline certificates and private keys. Preserve line breaks and keep keys and links private.
- **Requests** remembers filters and sorting per segment. On wide screens, deselect the request to see connection quality, DNS quality and top hosts. Check filters and distinguish immediate failures from timeouts.

## Subscription inbounds and traffic records {#trust}

Starting in [v0.9.6-pre.1](https://github.com/pickrui/FlClash/releases/tag/v0.9.6-pre.1), regular URL profiles ignore subscription-defined inbounds by default. **Trusting a subscription may expose unauthenticated ports on your LAN.** Check the source, listening addresses, ports and authentication first. Only if needed, enable **Trust this subscription** under **Profiles → profile menu → Edit**, save and apply. Recheck trust after changing the URL or restoring.

- To pause local recording and keep existing traffic records, turn off **General → Connection → Record local traffic**.
- In **Tools → Traffic usage → Traffic by date**, switch between days, weeks and months. **Save rankings on this device** starts counting when enabled. It stores encrypted app names, domains, hostnames, node names and usage by local date for up to 90 days. Turning it off and confirming deletes rankings while keeping separately saved totals.

## Temporarily allow Tailnet devices to connect {#tailscale}

Edit the network in **Tools → Tailscale**. Set upstream proxy, physical interface, listening port, DNS, MagicDNS short names, relay mode, MTU, IPv6 preference and idle timeout per network. Apply one change at a time and check dashboard status and online device count. In a hand-written profile, put Tailscale nodes in `proxies`. Loading them from `proxy-providers` is unsupported.

Also from pre.1, inbound access is off by default. **Allowing local access, advertising subnets or offering internet exit expands what other devices can reach.** Check control-plane policies and grant only the devices and ports needed.

1. In **Tools → Tailscale**, open the applied, running network. Go to **Advanced → Access for this session**. Enter individual Tailnet IPs under **Source device IPs**, separated by commas.
2. Allow ping replies or specify ports for local TCP or UDP services as needed. To advertise a private subnet or use this device as an exit node, also approve the routes or exit node in the control console.
3. Choose **Allow access** and verify the service from an authorized peer. **Pass through via TUN** requires TUN and a return route. Reauthorize after a network change.
4. Choose **Revoke all access** when finished. Stopping or reapplying the configuration requires fresh authorization. Check the session before troubleshooting nodes.

## Include the account in the next backup only {#account}

Starting in [v0.9.6-pre.2](https://github.com/pickrui/FlClash/releases/tag/v0.9.6-pre.2), sign in and open **Tools → Backup and Restore → Options**. Enable **Include oixCloud account**, off by default. Start a local or WebDAV backup. In the dialog, enter and confirm a separate 12–256 character passphrase, store it safely and choose **Backup**.

<figure class="guide-figure">
  <a href="/illustrations/flclash-beta-account-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Set a separate passphrase for credentials in a beta backup">
    <img src="/illustrations/flclash-beta-account-en.svg?v=20261223-3" alt="Set a separate passphrase for credentials in a beta backup" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

**The passphrase encrypts only the sign-in credentials.** Protect the rest of the backup too. Without the passphrase you cannot recover the account from that file. On the new device, select **Restore oixCloud account**, enter the passphrase, complete credential checks and device registration, then sync managed nodes. An existing signed-in account stays in place.
