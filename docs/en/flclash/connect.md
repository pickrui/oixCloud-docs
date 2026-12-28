---
description: "Choose a FlClash for oixCloud package, sign in and connect with a personal or team plan."
---

# Sign in and connect

This guide is for **FlClash for oixCloud**. The upstream general-purpose client has different account integration. Download from the [software center](https://oixcloud.com/client).

[Download and install](#downloads) · [Sign in](#managed-login) · [Start the proxy](#start-proxy) · [Android TV](/en/flclash/android-tv)

**On a Mac?** [Update to 0.9.5 manually and check the alert if macOS blocks the app](/en/flclash/macos). Use build `2026122802` even if an older build also says 0.9.5.

## Downloads for Windows, macOS, Android and Linux {#downloads}

Use the [download center](https://oixcloud.com/client), or this fork's [latest GitHub release](https://github.com/pickrui/FlClash/releases/latest). Other forks may lack the account integration used here.

| System | Requirements | Package selection |
| --- | --- | --- |
| Windows | Windows 10 or later, 64-bit | `amd64` (x64) for Intel / AMD; `arm64` for ARM devices. Use `.exe` to install or `.zip` for the portable edition. |
| macOS | Standard builds require macOS 13.0 or later | `arm64.dmg` for Apple Silicon; `amd64.dmg` for Intel. |
| Android | Android 7.0 (API 24) or later in v0.9.5 | Usually `arm64-v8a.apk`; use `armeabi-v7a.apk` for a 32-bit OS or `x86_64.apk` for x86_64 devices and emulators. |
| Linux | 64-bit graphical desktop, glibc 2.35 or later, GTK 3 and other runtime libraries | Match `amd64` / `arm64` to `uname -m`, then choose DEB, RPM or AppImage. ARM64 RPM / AppImage packages are also available on GitHub. |

**macOS 12 Monterey** cannot run v0.9.5 build `2026122802`. Its Mac downloads require macOS 13 or later. This release has no `macos12` package.

The DEB declares `libgtk-3-0` and `libsecret-1-0` as dependencies; let the package manager install them. RPM / AppImage packages also need compatible system libraries. AppImage does not bypass the glibc requirement. For SSH-only servers, see [background and server operation](#headless).

Check the file against `SHA256SUMS` on the same release page.

### Install your download {#install}

- **Windows**. Run the `.exe` installer and launch from Start. For the portable edition, extract the entire `.zip` first. Run the app in that folder with its companion files. For missing Windows runtimes, see [DLL repair](/en/flclash/windows-dll).
- **macOS**. Open the disk image, drag the app into Applications and follow the [first launch steps](/en/flclash/macos).
- **Android**. Open the APK with the system installer. If prompted, grant installation permission only to the tool you used and revoke it afterward. For a TV, [use the remote](/en/flclash/android-tv).
- **Linux**. If `uname -m` returns `x86_64` choose `amd64`, or choose `arm64` for `aarch64`. Open the matching DEB or RPM in your distribution’s installer. For AppImage, allow execution in file permissions and double-click the file.

<span id="managed-login"></span>

## Import your account configuration

1. Open **oixCloud** in the app. If it is missing, check that you installed FlClash for oixCloud.
2. Sign in with email and password, choose **Sign in with Google** for an existing oixCloud account, or switch to **Access Token** at the bottom of the form and paste the full token. [Google sign-in steps](/en/account/client-sign-in#google-client-login).
3. Members who joined through a website account should [select their team](#team-plan) first. Wait for the managed profile to download. Check that **oixCloud** is selected under **Profiles**, then choose a node or group under **Proxies**. Keep **Rule** mode for everyday use.

<figure class="guide-figure">
  <a href="/illustrations/flclash-login-en.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Sign in to your account">
    <img src="/illustrations/flclash-login-en.svg?v=mobile-1" alt="FlClash for oixCloud · Sign in to your account" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

A first sign-in on a new device sends an account alert. A successful sign-in gives access to nodes included in your plan. For a personal token, [create and save the full Access Token](/en/account/access-tokens#manual-token) when it is shown on the website. To use your own subscription, go straight to [Import another subscription](/en/flclash/import-nodes#other-subscription).

With an administrator-issued [team token](/en/account/team-member#sign-in), paste it under **Access Token**. Skip registration, personal token creation and seat selection. The account page separates member usage from shared team data. Contact the administrator if the seat is suspended.

After a plan or filter change, select **Refresh nodes** on the **oixCloud** page. In older builds with separate **Refresh** and **Sync** actions, select **Sync**.

## Switch team plans {#team-plan}

With a [team token](/en/account/team-member#sign-in), choose **Access Token** on the oixCloud sign-in screen and wait for the managed profile to download. No plan selection is needed. The switching steps below apply only to website accounts.

Switching removes the previous managed profile and syncs a new one. Disconnect, sign in with the [account that joined the team](/en/account/team-member#join) and select a team or **Personal plan** directly on the **oixCloud** page. A checkmark indicates your selection. Wait for sync, verify the managed profile under **Profiles**, select a node and start. Personal node filters are hidden for teams.

<figure class="guide-figure">
  <a href="/illustrations/flclash-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Switch plans on the account page">
    <img src="/illustrations/flclash-team-en.svg?v=20261213-2" alt="Switch plans on the account page" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

<span id="start-proxy"></span>

## Capture application traffic

- **Desktop**. Enable **System Proxy** on the dashboard, set Outbound to **Rule**, then press Play in **Status**. If a browser works but a game shows no requests, the game may ignore system proxy settings. Enable **TUN** and grant permission if needed.
- **Android**. Enable **VPN** in **Tools → Advanced configuration → Network** before pressing Play on the dashboard. Approve the system prompt. Check **Tools → Access Control** for the target app. Optionally enable [Start on boot](/en/flclash/android#start-on-boot).

<span id="操作示意"></span>
<span id="illustrated-steps"></span>

<figure class="guide-figure">
  <a href="/illustrations/flclash-connect-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Start from the dashboard">
    <img src="/illustrations/flclash-connect-en.svg?v=20261213-1" alt="FlClash for oixCloud · Start from the dashboard" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

Check that **Outbound** is set to **Rule**, reopen the target app and [verify traffic capture](/en/flclash/capture#mode).

The status button at the top of the dashboard shows the core state. Builds with an in-app updater also show download progress here. Open the status cards and switch between them to see when an update is ready to install.

Search for settings in **Tools** and favorite frequent ones. On desktop, use the tray or menu bar to switch profiles or nodes, restore automatic selection, run network checks or inspect failed connections. See [update channels and rollback](/en/flclash/beta#channel) to switch versions.

## Verify the connection

Visit the target site and search for its domain in [Requests → Connections](/en/flclash/diagnostics#other-platforms-and-routing). Check which group the matched rule selects. Open that Select group under **Proxies**, choose a member and make a fresh connection to [verify the outbound](/en/start/verify-connection). You can also [choose a preferred node for an automatic group](/en/flclash/proxies#choose-outbound). Refresh the managed profile after plan or node changes.

For sign-in failures, retain the exact error and version, then check networking, system time and account status.

For a missing-DLL error at Windows startup, identify the file and runtime using [Missing DLL repair](/en/flclash/windows-dll).

## Google sign-in troubleshooting

For a missing button, failed browser return, expired flow or unregistered email, follow the shared [Google sign-in checks](/en/account/client-sign-in#google-troubleshooting).

## Headless and background operation {#headless}

FlClash for oixCloud is a graphical client. Its standard desktop packages do not provide a standalone command-line mode. Choose the approach that matches your device.

### Run in the background with an existing desktop

1. Sign in, sync the managed configuration and verify a connection in the interface first.
2. Open **General → Startup and background** and enable **Auto launch**, **Silent launch** and **Auto run**.
3. At the next system auto-launch, the app starts in the background and runs the proxy automatically. Open the window from the tray or menu bar when needed.

`--silent-launch` only requests a silent launch and also requires the **Silent launch** setting to be enabled. It still depends on a graphical environment and cannot run the app on an SSH-only server.

### Manage a Linux server or NAS through a browser

Use the FlClash for oixCloud Docker image to sign in and manage the app from another device's browser. The host does not need a local desktop, but the container still runs the graphical client. Follow the [FlClash for oixCloud Docker guide](https://github.com/pickrui/FlClash/blob/main/docker/README.md) for deployment.

::: warning Browser management access
The browser interface has no authentication by default; do not expose it directly to the Internet. System Proxy or TUN inside the container does not automatically capture traffic from the host or other LAN devices. Configure proxy ports and access scope separately as described in the Docker guide.
:::

### Use only the command line over SSH

Use the public oixCloud Helper Docker image to provide proxy ports through a configuration file. Follow [Helper on Linux and runtime diagnostics](/en/other/helper-linux) to validate the configuration, start the program and verify connectivity. Helper port mapping does not provide the same rule routing and TUN traffic capture as FlClash for oixCloud.
