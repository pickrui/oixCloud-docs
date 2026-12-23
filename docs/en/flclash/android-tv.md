# Set up Android TV {#android-tv}

For Android TVs and TV boxes. For Apple TV, see [oixFlow](/en/oixflow/apple-tv) or [third-party TV apps](/en/other/apple-tv).

## Install the TV app {#install}

1. Check the operating system and architecture. FlClash for oixCloud v0.9.5 needs Android 7.0 or later. Use the [regular Android APK](/en/flclash/connect#downloads). Choose `arm64-v8a` for 64-bit ARM systems, `armeabi-v7a` for 32-bit ARM or `x86_64` for x86_64.
2. Download from the [Download Center](https://oixcloud.com/client) and verify the package. You can transfer it by USB and open the APK in a file manager. If required, allow installation only from that tool and revoke the permission afterward.
3. Open the app. Sign in below for oixCloud, or [send a third-party link](#send).

## Sign in to oixCloud on TV {#sign-in}

Open **oixCloud** with the remote and use email and password or Access Token. If you joined with an account, [select the team plan](/en/flclash/connect#team-plan). With a team token, just wait for nodes to load. Check that oixCloud is selected under **Profiles**, then [start the VPN](#vpn).

## Send a third-party link from your phone {#send}

The receiver rejects URLs recognized as oixCloud addresses. **Use only a trusted LAN** because the receiver uses HTTP. Keep the QR code private and never submit passwords or Access Tokens.

<figure class="guide-figure">
  <a href="/illustrations/start-android-tv-en.svg" target="_blank" rel="noopener" aria-label="Show the code on TV, send the link from the phone and confirm on TV">
    <img src="/illustrations/start-android-tv-en.svg" alt="Show the code on TV, send the link from the phone and confirm on TV" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. Connect the phone and TV to the same LAN. On TV, choose **Profiles → Add Profile → Send from phone**. Allow **Nearby devices** if requested and keep the receiver open.
2. Scan the TV code with your phone camera. Paste a compatible third-party subscription URL or node share link into the local page and tap **Send**.
3. Check the source on TV, select **Import** and activate the new profile. Reopen the receiver and scan again for another transfer.

If the option is missing, check that Android recognizes the device as a TV or enter the link under **Add Profile → Link**. If the phone cannot open the page, check for a private IPv4 address on the TV and avoid guest networks or device isolation. For a single node, [check routing](/en/flclash/import-nodes#standalone-node).

## Start the VPN and verify {#vpn}

1. Select a node under **Proxies** and enable **Tools → Advanced configuration → Network → VPN**.
2. Press Play under **Dashboard → Status**, approve the VPN request and set Outbound to **Rule**. Check **Tools → Access Control** for the target app.
3. Reopen the TV app and play something. In **Requests → Connections**, [check the new request and outbound](/en/start/verify-connection). Reaching the receiver from your phone only confirms local connectivity.
