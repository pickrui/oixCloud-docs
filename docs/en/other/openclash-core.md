# Update the oix core in OpenClash {#kernel-update}

<figure class="guide-figure">
  <a href="/illustrations/openclash-version-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="OpenClash · Update or replace the oix core in Version Update">
    <img src="/illustrations/openclash-version-en.svg?v=20261223-4" alt="OpenClash · Update or replace the oix core in Version Update" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation based on the maintained version · Fictional data</figcaption>
</figure>

The oix core is a Mihomo build supporting oixCloud managed nodes; an ordinary Mihomo package is not a substitute. The maintained integration prioritizes it after sign-in. Plugin, core and subscription updates are separate operations.

## Keep a recoverable core before updating {#save-core}

**Small-flash mode stores the core in temporary storage that may be lost on reboot. Neither full nor core-only backups reliably include it.** Export plugin settings, then use a file transfer client to copy the active `/tmp/etc/openclash/core/clash_meta` from the router to your computer. In ordinary mode, check the archive for `/etc/openclash/core/clash_meta`. Record version and architecture. Verify the file is nonempty and matches the source size before replacing it. To roll back, follow the manual replacement steps below using the actual directory for the same mode and check the restored version.

Save the old core on your computer as `clash_meta.backup`. Extract the new file in a different directory.

<span id="在线更新内核"></span>

## Online core update

1. Open **Services → OpenClash → Plugin Settings → Version Update**. Save the settings and old core as described above.
2. Check the CPU build architecture, such as `linux-arm64`, `linux-amd64-v1` or `linux-armv7`.
3. Click the version link in the Core column and wait for the log to confirm download, validation and replacement using the matching dedicated package.
4. Return to **Overviews (Running Status)**, start OpenClash if needed, check that the version contains `oix`, and verify a connection from a LAN device.

The usual installation path is `/etc/openclash/core/clash_meta`; small-flash mode uses `/tmp/etc/openclash/core/clash_meta`. The updater selects the path for the active mode and sets executable permissions.

## Upload a core in Config Manage {#upload}

Use this only with the matching upload option and the normal core directory. **[Back up the current core and settings](/en/other/openclash#restore), verify architecture and free space and plan for an interruption first.**

1. With a compatible, trusted `.tar.gz` core package, stop OpenClash. Open **Config Manage → Upload File Type** and choose **[Meta] Core File**.
2. Select the original archive, click **Upload** and check the save message. This option writes to `/etc/openclash/core`. For small-flash mode, use SSH below with the actual path.
3. Start the service, check logs and look for oix in the core version. Test the managed profile. If the download is a single `.gz` file and the form requires `.tar.gz`, keep the original extension and follow the extraction steps below.

<figure class="guide-figure">
  <a href="/illustrations/openclash-upload-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Distinguish a core archive from a plugin backup">
    <img src="/illustrations/openclash-upload-en.svg?v=20261223-3" alt="Distinguish a core archive from a plugin backup" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

<span id="手动上传与替换内核"></span>

## Manual core replacement via SSH

If online updates fail, download a `.gz` file matching the CPU build architecture from the [mihomo-oix Pre-Alpha release](https://github.com/vernesong/mihomo-oix/releases/tag/Pre-Alpha). Do not use an ordinary Mihomo build, a different CPU architecture or a desktop installer.

::: warning Back up and check space before replacing
Verify your separate core copy or confirm that the archive contains the old core, and record the architecture and installation path. File size varies by version and architecture; use the actual extracted size. Run `df -h` to check temporary and destination storage. These commands assume ordinary mode and router address `192.168.1.1`. Use your actual address; in small-flash mode, replace the destination with `/tmp/etc/openclash/core/clash_meta`.
:::

1. Extract on your computer, replacing the placeholder with the actual downloaded filename:
   ```sh
   gzip -dc 'mihomo-<arch>-<version>.gz' > clash_meta.new
   ```
   Continue only if extraction succeeded and `clash_meta.new` is nonempty.
2. Stop OpenClash in LuCI's Running Status page, then upload the new file to a temporary location. **Continue only after a successful transfer. Never use a stale temporary file after a failed upload.**
   ```sh
   scp clash_meta.new root@192.168.1.1:/tmp/clash_meta.new
   ```
3. Sign in to the router over SSH and confirm the new file runs and its version contains `oix`:
   ```sh
   chmod 755 /tmp/clash_meta.new
   /tmp/clash_meta.new -v
   ```
   If it fails, check architecture, file integrity and the exact error before replacing anything.
4. Confirm the destination path, copy the file and set permissions as the plugin does:
   ```sh
   cp /tmp/clash_meta.new /etc/openclash/core/clash_meta
   chmod 4755 /etc/openclash/core/clash_meta
   /etc/openclash/core/clash_meta -v
   ```
5. Start OpenClash in the web interface. Check the logs and version, then test from a LAN device.

**If startup fails**, stop OpenClash. On the computer, open the backup directory and verify that `clash_meta.backup` is your original, nonempty file. Use the router’s actual address below.

```sh
scp clash_meta.backup root@192.168.1.1:/tmp/clash_meta.new
```

Only after the transfer succeeds, repeat steps 3–5. Check that the temporary file reports the original version before copying it to the original directory. Stop if the upload or version check fails.

After successful verification, remove the uploaded `/tmp/clash_meta.new` if desired. Keep the computer-side backup for recovery.
