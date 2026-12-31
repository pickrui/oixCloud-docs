---
description: Manually update FlClash for oixCloud on macOS 13 or later, verify the download and identify the alert before opening the app.
---

# Update and open the app on macOS

**Install FlClash for oixCloud 0.9.5 Stable manually.** When updating, download a fresh DMG from the stable release page even if the installed version also says 0.9.5. This release uses an ad hoc signature, has no Apple Developer ID signature and has not been notarized by Apple.

**Did macOS report malware or damage, or move the file to the Trash?** Stop the installation and [check the alert](#blocked).

## Choose a download {#download}

Open **Apple menu → About This Mac** to check your macOS version and [chip type](https://support.apple.com/en-us/116943). Both installers require **macOS 13 or later**. This release has no macOS 12 installer.

| About This Mac shows | Download from the [0.9.5 release](https://github.com/pickrui/FlClash/releases/tag/v0.9.5) |
| --- | --- |
| **Chip** with an Apple chip name | [Apple silicon (ARM64)](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-arm64.dmg) |
| **Processor** with an Intel model | [Intel (x64 / AMD64)](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-amd64.dmg) |

An older DMG may have the same name. To check the new download, type `shasum -a 256` in Terminal, add a space, drag the new DMG into the window and press Return. Compare the entire result before the file path with the checksum for your architecture in `SHA256SUMS` on the release page. Stop if they differ.

::: details SHA-256 checksums for both DMGs
```text
flclash-macos-arm64.dmg
ba6a35cf7780dbcd8fc5f71cf96ce40a4cb6f06afdf0b8702d140ec73db47da3

flclash-macos-amd64.dmg
d90ef7b1c656bf9a773b558f363115013988d4a9e264a30146cdf37393aa15d4
```
:::

## Replace the installed app {#install}

1. If the old app still opens, you can [back up your settings](/en/flclash/backup) in **Tools → Backup and Restore**. Disconnect and quit the app from the menu bar. If macOS shows a security alert, [check the message](#blocked) first. If there is no alert and the old app is missing or will not open, skip the backup. You do not need to restore the old app.
2. Open the new DMG and drag **FlClash for oixCloud** to **Applications**. If Finder asks, confirm the existing app is the same client and choose **Replace**. You can leave your data in place. There is no need to uninstall the app or install oixCloud Helper separately.
3. Open the app from **Applications**. If macOS blocks it, check the alert below. Once it opens, check that **About** shows `v0.9.5`. Check the account and selected profile before connecting.

If the app opens and reports a [missing or invalid encryption key](#missing-key), follow the recovery steps below. Reinstalling the app will not recover the key.

## If macOS blocks the app {#blocked}

::: danger The app will damage your computer, contains malware, is damaged or was automatically moved to the Trash
Stop the installation. Do not restore the file from the Trash or override the alert, even if the SHA-256 checksum matches. You do not need to download or open the file again to capture a screenshot.
:::

In your [support ticket](https://oixcloud.com/user/ticket), include your macOS version and chip type. List the two filenames separately. Leave out download links with query parameters, tokens and subscription URLs.

- **Name in the alert.** Include the exact wording, especially the name in quotes. Say when the alert first appeared, for example when opening the DMG, starting the app or enabling TUN. If you have a screenshot, crop it to the alert and hide personal details.
- **Name of the download.** Include the DMG filename, where you downloaded it and roughly when. Older downloads may have the same filename. If you still have the original DMG, send its SHA-256 checksum or select it in Finder and press **Command + I** to [get info](https://support.apple.com/en-us/guide/mac-help/mchlp1774/mac). Copy only the byte count under **Size**. Skip this check if the file is gone.

**If the alert repeats while the app is closed, check the name in quotes.** Matching file sizes cannot verify the contents or clear a security warning.

- `FlClashHelperService` is the TUN background service for FlClash for oixCloud. macOS can start it even when the app is closed. Keep the block in place. Avoid repeatedly enabling TUN or reinstalling the service. Tell support if the alert appears after a restart before you open the app.
- `oixcloud-external-proxy-program` belongs to the standalone oixCloud Helper. Only if you no longer use it, follow the [standalone Helper login item instructions](/en/other/surge#helper-alert). Those steps don’t apply to `FlClashHelperService`.

<figure class="guide-figure">
  <a href="/illustrations/flclash-macos-alerts-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Identify the macOS alert before proceeding">
    <img src="/illustrations/flclash-macos-alerts-en.svg?v=20261223-1" alt="Identify the macOS alert before proceeding" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Alert summaries · Wording varies by macOS version</figcaption>
</figure>

### The developer cannot be verified or Apple cannot check the app for malware {#open-anyway}

These alerts mean Apple could not verify the app. Only allow this specific app if you trust the source, have checked the file and accept the risks of running software that Apple has not notarized.

1. Try to open **FlClash for oixCloud** from **Applications**. Dismiss the verification alert with **Done** or **Cancel**.
2. Within about an hour, open **Apple menu → System Settings → Privacy & Security**. Scroll down to **Security**.
3. Check that the blocked app is **FlClash for oixCloud**. Click **Open Anyway**, authenticate on your Mac if prompted and confirm that you want to open it.

<figure class="guide-figure">
  <a href="/illustrations/flclash-macos-open-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Open only after checking the source and file">
    <img src="/illustrations/flclash-macos-open-en.svg?v=20261223-1" alt="Open only after checking the source and file" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

If **Open Anyway** is missing, check the exact message. If more than an hour has passed, try opening the app once more from **Applications**. On a Mac managed by work or school, contact the administrator. If the option is still missing, [contact support](/en/help/support) and leave system protections enabled.

See Apple’s [instructions for opening an app from an unknown developer](https://support.apple.com/en-us/guide/mac-help/mh40616/mac) and [explanation of macOS security alerts](https://support.apple.com/en-us/102445).

## Keychain access prompt during sign-in {#keychain}

Stop if you also see a [malware or damage warning](#blocked). For a keychain prompt alone, check the requesting app and the item name.

1. Confirm that you just opened the official FlClash for oixCloud from Applications or started signing in. The managed device item may appear as `com.oixcloud.clash.managed-device`. Choose **Deny** if you’re unsure who requested access.
2. If macOS asks for the **login** keychain password, this is usually your local Mac login password. Keep your oixCloud website password out of this dialog. Once you’ve verified the source, choose **Allow** for this request and check whether nodes refresh.
3. If the password is rejected or the prompt keeps returning, check [Apple’s keychain guidance](https://support.apple.com/guide/keychain-access/kyca1242/mac). Leave the keychain and profile directory intact. Tell support when the prompt appears and include the full version and build from **About**. Never send a password.

## Missing configuration key {#missing-key}

Continue only if the message says “The encryption key for your existing configuration is missing or invalid.” Other errors can also show only **Retry** and **Exit**. For those errors, follow the message and leave the data folder unchanged.

Choose **Exit**. Check that you are using the original Mac and macOS user account. To recover the old configuration, look for a system backup made before the error. Retrying or reinstalling cannot recreate a lost key.

::: warning Continue only if you accept setting up the app again
The app will create a new data folder. Renaming the original folder preserves its contents but cannot decrypt them. Check that you have a usable encrypted backup and can import your subscriptions again. Keep your Keychain and preferences intact. Never share the data folder.
:::

1. Quit FlClash for oixCloud completely. In Finder, press **Shift + Command + G**, enter `~/Library/Application Support/` and press Return.
2. Rename only the `com.oixcloud.clash` folder to `com.oixcloud.clash-old`. If the name is taken, choose an unused name. Do not merge folders. Stop if you cannot find the original folder.
3. Reopen the app. Some preferences and your sign-in may persist. If signed in, select **Refresh nodes** under **oixCloud**. Otherwise, [sign in again](/en/flclash/connect#managed-login). Import ordinary subscriptions from their original sources or restore a usable [app backup](/en/flclash/backup).
4. If the error persists, keep the renamed folder and [contact support](/en/help/support) with the exact message and the step you reached.
