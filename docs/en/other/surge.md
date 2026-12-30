---
description: Import AnyTLS Fusion directly in Surge Mac or use oixCloud Helper for managed nodes.
---

# oixCloud Helper and Surge

Related guides · [Surge for iPhone and iPad](/en/other/surge-ios) · [Third-party clients on Apple TV](/en/other/apple-tv)

For AnyTLS Fusion, [import the subscription directly](/en/other/surge-fusion#native-fusion). For dedicated lines such as managed IXP, install [oixCloud Helper](#downloads).

**Before switching**, note the active Surge profile name, export it and check that you can restore it. Use the [local node list](/en/other/surge-routing#keep-profile) to keep your rules. Already installed Helper? [Apply and verify](/en/other/helper-surge#apply-helper).

## oixCloud Helper downloads and system requirements {#downloads}

oixCloud Helper connects to managed nodes on your behalf. Surge sends traffic through Helper’s local proxy ports. Helper also supports Linux and is not an iPhone/iPad `.sgmodule` module.

Helper and FlClash for oixCloud have different requirements and packages.

| macOS | Processor | App archive |
| --- | --- | --- |
| 14 or later | Apple Silicon | `oixcloud-helper-arm64.zip` |
| 14 or later | Intel | `oixcloud-helper-amd64.zip` |
| 12 / 13 | Universal for Apple Silicon and Intel | `oixcloud-helper-legacy.zip` |

For a first installation, [download the launcher ZIP](https://github.com/pickrui/oixcloud-external-proxy-program/archive/refs/heads/main.zip). It selects the right build automatically. For a manual app installation, choose the file above from the [release page](https://github.com/pickrui/oixcloud-external-proxy-program/releases/latest). If you only use the standalone command, see [executable names and checksum verification](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#manually-installed-app-or-standalone-command).

macOS 11 is unsupported. Legacy has not been fully verified on physical hardware. The stable Surge Mac release requires macOS 12.0 or later. See the [Surge website](https://nssurge.com/) and the [official update feed](https://nssurge.com/mac/latest/appcast-signed.xml).

::: warning Upgrading from v0.1.6 or earlier
The signing identity changed in v0.1.7. Older updaters and launchers cannot verify it. Right-click the menu bar icon and quit Helper. **Signing out clears automatic mappings.** Keep your configuration path, device identity and data directory. Launcher and manual installs need a fresh launcher download or manual replacement once before using the built-in updater. If the old token was only in Keychain, sign in again with the same account and check the seat and ports. See the [migration guide](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md).
:::

## Install and sign in

Back up your active Surge profile first. The first-run wizard can switch profiles.

1. Choose one installation method. Extract the launcher ZIP, double-click `启动 oixCloud.command` and select 常驻启动 (persistent startup) to run at login. For a manual installation, verify the SHA-256 on the release page, extract the matching app ZIP and open `oixCloud Helper.app`. If you use Homebrew, keep your [existing launch method](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-installation).
2. Look for the oixCloud icon in the menu bar. If Helper is already running, [check for updates](#update-helper) instead of starting a second copy.
3. Click the oixCloud menu-bar icon and choose **Overview → Sign in** in the dashboard. Use email and password, paste the [full Access Token shown when you create it](/en/account/access-tokens#manual-token), or choose **Sign in with Google**. For Google, select the email of your existing oixCloud account in a browser on this Mac.
4. Members who joined with a website account should [select their team](#team-plan) first. Wait for nodes to load. If **Get started** appears, you can choose the mode and select **Apply in Surge** there. If you just activated a plan or the list is empty, click the **Refresh nodes** arrow at the bottom of the dashboard.

Once signed in, Helper can load managed nodes without device approval. The first sign-in sends a new-device alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval).

### Repeated macOS alerts about Helper {#helper-alert}

If the alert names `oixcloud-external-proxy-program`, a previously configured service may be trying to start. The filename alone cannot establish where the file came from. If macOS reports malware, damage or automatic removal to the Trash, keep the block in place. Do not restore the file or run the launcher again.

**If you no longer use the standalone Helper**, first switch Surge or any other client to a profile that works without Helper. Old and new versions may share a login item. Stopping Helper disconnects nodes that use its local ports. Keep your Helper configuration and data, and do not sign out.

- **Automatic startup set up through the launcher or menu bar.** In **System Settings → General → [Login Items & Extensions](https://support.apple.com/en-us/guide/mac-help/mh15189/mac)**, remove only a login item you can identify as oixCloud Helper or turn off its background activity.
- **Homebrew service.** In Terminal, run `brew services stop oixcloud-external-proxy-program` to stop the service and prevent it from starting at login.

After stopping the service, restart your Mac and check for alerts before opening any proxy app. If you still need Helper, cannot identify the login item or see the alert again, [contact support](/en/help/support) with the exact message and how you installed Helper, if known. Leave the `FlClashHelperService` that comes with FlClash for oixCloud in place.

## Update Helper {#update-helper}

Right-click the oixCloud menu bar icon and open **Tools** to see the running version. Use **Check for updates** to look for a new app version and **Refresh nodes** to reload the node list.

- **Homebrew, v0.1.10 or later** — Choose **Tools → Check for updates** and wait for the index to refresh. Select **Update now** to install or **Later** to leave the installation unchanged. If Homebrew has already installed the update, select **Restart now**. A formula revision may keep the same app version.
- **Homebrew, before v0.1.10** — Run `brew update`, then `brew upgrade oixcloud-external-proxy-program`. After a successful upgrade, run `brew services restart oixcloud-external-proxy-program` only if you were using the service. For a manual launch, quit and use the original command again. See [Homebrew installation and services](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-installation).
- **Launcher or manual installation** — On v0.1.7 or later, choose **Tools → Check for updates**. If the menu already shows **Update…**, select it and follow the prompts to install and restart. For earlier versions, [migrate first](#downloads).

**Still running the old version?** Finish signing in or checking out and save any fixed port or node filter edits. Open **Tools** and select **Installed v… — click to restart**. Check your version, plan and ports after the restart. If verification fails, keep Helper running, [check your installation](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#update-failure) and retry as directed.

## Switch team plans {#team-plan}

With a [team token](/en/account/team-member#sign-in), paste it in Helper under **Overview → Sign in** and wait for nodes to refresh before applying in Surge. No plan selection is needed. The switching steps below apply only to website accounts.

Click the menu-bar icon and select a [team seat](/en/account/team-member#switch) or **Personal plan** under **Account**. Let the nodes reload, verify port mappings and select **Setup → Apply in Surge** again. Helper does not automatically fall back to your personal plan if a seat becomes unavailable.

<figure class="guide-figure">
  <a href="/illustrations/helper-team-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Select a team seat in Helper">
    <img src="/illustrations/helper-team-en.svg?v=20261213-2" alt="Select a team seat in Helper" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

### Which team rules are applied? {#team-rules}

Check **Setup → Rules to apply**.

| Label | Behavior |
| --- | --- |
| Team base rules | A website account has selected a team seat. Helper and three private network ranges go direct by default. Other traffic goes to `Proxy`. Node refreshes do not copy personal plan rules. |
| Team subscription | A team token supplies rules from the team subscription. |

<figure class="guide-figure">
  <a href="/illustrations/helper-team-rules-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Identify the rule source for a team">
    <img src="/illustrations/helper-team-rules-en.svg?v=20261223-3" alt="Identify the rule source for a team" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

For a few exceptions, use [custom.conf](/en/other/surge-routing#routing-rules). To keep your entire Surge profile, use the [local node list](/en/other/surge-routing#keep-profile). Refreshes overwrite direct edits to managed files.

[Next, choose a mode and verify Surge](/en/other/helper-surge)
