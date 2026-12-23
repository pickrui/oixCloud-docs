---
description: Manually update FlClash for oixCloud on macOS 13 or later, verify the download and identify the alert before opening the app.
---

# Update and open the app on macOS

**Install FlClash for oixCloud 0.9.5 Stable (build `2026122320`) manually.** Download a fresh copy if your build number is older, even if the version already says 0.9.5. This release uses an ad hoc signature, has no Apple Developer ID signature and has not been notarized by Apple. The previous in-app updater cannot replace the app with this build.

## Choose a download {#download}

Open **Apple menu → About This Mac** to check your macOS version and [chip type](https://support.apple.com/en-us/116943). Both installers require **macOS 13 or later**. This release has no macOS 12 build.

| About This Mac shows | Download from the [0.9.5 release](https://github.com/pickrui/FlClash/releases/tag/v0.9.5) |
| --- | --- |
| **Chip** with an Apple chip name | [Apple silicon (ARM64)](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-arm64.dmg) |
| **Processor** with an Intel model | [Intel (x64 / AMD64)](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-amd64.dmg) |

An older DMG may have the same name. To check the new download, type `shasum -a 256` in Terminal, add a space, drag the new DMG into the window and press Return. Compare the entire result before the file path with the checksum for your architecture in `SHA256SUMS` on the release page. Stop if they differ.

::: details SHA-256 checksums for both DMGs in build 2026122320
```text
flclash-macos-arm64.dmg
8850eae9f2c680c8149bc6d4f03732da8b3eed24a7885028ac626d1b6c945435

flclash-macos-amd64.dmg
f3b8d79e143a09652327fe93b82673708476c80c487e8c270250963a31c76b02
```
:::

## Replace the installed app {#install}

1. If the old app still opens, you can [back up your settings](/en/flclash/backup) in **Tools → Backup and Restore**. Disconnect and quit the app from the menu bar. If the old app no longer opens or has been removed, skip to the next step without restoring it.
2. Open the new DMG and drag **FlClash for oixCloud** to **Applications**. If Finder asks, confirm the existing app is the same client and choose **Replace**. You can leave your data in place. There is no need to uninstall the app or install oixCloud Helper separately.
3. Open the app from **Applications**. If macOS blocks it, check the alert below. Once it opens, check that **About** shows `v0.9.5+2026122320`. Check the account and selected profile before connecting.

## If macOS blocks the app {#blocked}

::: danger The app will damage your computer, contains malware, is damaged or was automatically moved to the Trash
Stop installing that file. Do not restore it from the Trash or try to open it anyway. Include the macOS version, chip, installer filename, download channel and exact alert text in a [support ticket](https://oixcloud.com/user/ticket). Crop screenshots to the alert and hide personal details. Leave out download links with query parameters, tokens and subscription URLs.
:::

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
