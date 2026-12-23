---
description: "Set Android app access, startup, quick actions and background behavior."
---

# Android apps and background operation

Enable **VPN** under **Tools → Advanced configuration → Network**. Start from the dashboard, approve Android’s VPN request, then open **Tools → Access Control** to choose apps. [Verify Android VPN capture](/en/flclash/capture#android-vpn)

## Choose which apps enter VPN

<figure class="guide-figure">
  <a href="/illustrations/flclash-android-en.svg?v=20261030-en1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · Choose which apps enter the VPN">
    <img src="/illustrations/flclash-android-en.svg?v=20261030-en1" alt="FlClash for oixCloud · Choose which apps enter the VPN" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

| Mode | Meaning |
| --- | --- |
| Whitelist mode | Only selected apps enter the VPN |
| Blacklist mode | Selected apps bypass the VPN; other apps follow the VPN settings |

1. Open the top-right More menu on **App Access Control** and choose **Turn on**.
2. Choose **More → Settings → Mode**, select whitelist or blacklist mode, then return to select apps.
3. Use the top-right **Save** checkmark and reconnect VPN as prompted. The bottom status bar shows the current mode and selection count.
4. Verify one app first; do not confuse excluding an app with allowing it into the VPN.

Traffic entering the VPN still follows routing rules. Access control does not assign a separate remote node to every app.

## Missing apps

Grant the system's installed-app-list permission when requested, then refresh. If the interface offers package-name entry, use the real package name rather than the display name.

## Connect after a restart {#start-on-boot}

FlClash for oixCloud v0.9.5 introduced **Start on boot**, which is off by default. **Auto run** is a separate setting that starts the proxy when you open the app.

1. Connect manually once, grant VPN permission and verify your current profile.
2. Enable **Tools → General → Startup and background → Start on boot**.
3. Restart and unlock the device. Check Android’s VPN status and visit a website in an included app. If the VPN did not reconnect, check system permissions for automatic startup and background activity.

## Quick actions and timed pause {#quick-actions}

Tap the dashboard lightning icon or open **Quick actions** from the notification or home screen widget. Select a node, switch profiles or test a specific group’s latency. Confirm the selection in **Proxies**.

**Apps may connect directly during a pause.** While running, choose **Pause proxy** for 5, 15, 30 or 60 minutes. Tap **End timed pause** to resume early. [Network exclusions](/en/flclash/networks) still apply when the timer expires. Manually stopping cancels the timer. Check VPN status and a new connection’s outbound after resuming.

<figure class="guide-figure">
  <a href="/illustrations/flclash-android-quick-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Select a node or pause the proxy in Android Quick actions">
    <img src="/illustrations/flclash-android-quick-en.svg?v=20261223-3" alt="Select a node or pause the proxy in Android Quick actions" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Disconnects in the background

If calls drop or notifications arrive late only with the screen off, check **Tools → General → Startup and background** for **Pause proxy when idle**. Turn it off temporarily, reconnect and repeat the screen-off test. For issues on one Wi-Fi network, check [On demand](/en/flclash/networks).

Check system VPN status, battery optimization, background restrictions and startup permissions. Settings differ by device manufacturer.

Competing VPNs can interrupt capture. Pause the other VPN and reproduce. Compare Wi-Fi and mobile networking separately when only one fails.

## Verify after changes

After changing access rules, reopen the target app and check connections. An excluded app not appearing in core connection records is expected; DNS changes do not fix that exclusion.
