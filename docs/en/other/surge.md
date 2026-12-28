---
description: Import AnyTLS Fusion directly in Surge Mac or use oixCloud Helper for managed nodes.
---

# oixCloud Helper and Surge

Related guides · [Surge for iPhone and iPad](/en/other/surge-ios) · [Third-party clients on Apple TV](/en/other/apple-tv)

For AnyTLS Fusion, [import the subscription directly](#native-fusion). For dedicated lines such as managed IXP, install [oixCloud Helper](#downloads).

**Before switching**, note the active Surge profile name, export it and check that you can restore it. Use the [local node list](/en/other/surge-routing#keep-profile) to keep your rules. Already installed Helper? [Apply and verify](#apply-helper).

## Use AnyTLS Fusion directly in Surge Mac {#native-fusion}

If your plan includes Fusion, [Surge Mac 6.4.3 or later](https://manual.nssurge.com/policies/anytls.html) can connect directly to Fusion nodes that offer AnyTLS. **You don’t need Helper for these nodes.**

1. Choose the subscription for your plan:
   - **Personal plan:** In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Surge → Full Profile**. Click **Import** or copy the URL and add it as a remote profile in Surge. If you see a [format warning](/en/account/subscriptions#format-warning), check your **Main Subscription** settings first.
   - **Team seat:** Add the [team’s Surge subscription URL](/en/account/team#import) in Surge instead of your personal URL.
2. Update and select the profile in Surge Mac. Fetching it with a browser, subscription converter or another Mac app may leave out Fusion nodes.
3. Click the Surge menu bar icon and select a Fusion node in the **Proxy** group. [Enable the system proxy or Enhanced Mode](/en/other/surge-routing#capture-mode), visit a site that uses this group and check the request list to see which node handled the request.

**The full profile already includes the oix DNS settings.** If your own profile uses only the **Node List**, go to **Subscription URLs → Surge → oix DNS Module** and click **Import**. Enable [the module](/en/account/subscriptions#fusion-dns) in Surge to resolve managed Fusion domains.

**Only seeing Fusion?** By default, a personal subscription falls back to other lines only if no compatible Fusion nodes are available. To include Edge or Home ISP too, set each Fusion tier and other line you want to **Keep Only** in [Node Filters](/en/account/subscriptions#preview-client). Confirm and update the profile in Surge.

## oixCloud Helper downloads and system requirements {#downloads}

oixCloud Helper connects to managed nodes on your behalf. Surge sends traffic through Helper’s local proxy ports. Helper also supports Linux and is not an iPhone/iPad `.sgmodule` module.

<figure class="guide-figure">
  <a href="/illustrations/helper-surge-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="oixCloud Helper · Apply Helper’s profile in Surge">
    <img src="/illustrations/helper-surge-en.svg?v=20261213-1" alt="oixCloud Helper · Apply Helper’s profile in Surge" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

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

## Update Helper {#update-helper}

Right-click the oixCloud menu bar icon and open **Tools** to see the running version. Use **Check for updates** to look for a new app version and **Refresh nodes** to reload the node list.

- **Homebrew, v0.1.10 or later** — Choose **Tools → Check for updates** and wait for the index to refresh. Select **Update now** to install or **Later** to leave the installation unchanged. If Homebrew has already installed the update, select **Restart now**. A formula revision may keep the same app version.
- **Homebrew, before v0.1.10** — Run `brew update`, then `brew upgrade oixcloud-external-proxy-program`. After a successful upgrade, run `brew services restart oixcloud-external-proxy-program` only if you were using the service. For a manual launch, quit and use the original command again. See [Homebrew installation and services](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-installation).
- **Launcher or manual installation** — On v0.1.7 or later, choose **Tools → Check for updates**. If the menu already shows **Update…**, select it and follow the prompts to install and restart. For earlier versions, [migrate first](#downloads).

**Still running the old version?** Finish signing in or checking out and save any fixed port or node filter edits. Open **Tools** and select **Installed v… — click to restart**. Check your version, plan and ports after the restart. If verification fails, keep Helper running, [check your installation](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#update-failure) and retry as directed.

## Switch team plans {#team-plan}

With a [team token](/en/account/team#token), paste it in Helper under **Overview → Sign in** and wait for nodes to refresh before applying in Surge. No plan selection is needed. The switching steps below apply only to website accounts.

Click the menu-bar icon and select a [team seat](/en/account/team#switch) or **Personal plan** under **Account**. Let the nodes reload, verify port mappings and select **Setup → Apply in Surge** again. Helper does not automatically fall back to your personal plan if a seat becomes unavailable.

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

## Choose an integration mode

Switch modes directly under **Setup** in the dashboard. Local port mapping is the default. Right-click or Control-click the menu-bar icon to open the original menu.

| Mode | Where to select nodes | Intended use |
| --- | --- | --- |
| Local port mapping | Surge policy groups | Each node has a local port; Surge selects or tests them. |
| Single port | Helper’s **Nodes** tab or Auto-select | Connections using that port follow Helper's current selection. |

In mapping mode, search **Nodes** by name or port and click an active mapping to copy its local address. This does not switch the exit. In single-port mode, search, mark favorites or sort by latency to select a node.

<span id="apply-helper"></span>

## Apply in Surge and verify

1. Confirm Surge Mac is installed and working. Note and export your active profile.
2. In Helper, select **Apply in Surge** under **Overview** or **Setup** and confirm that Surge switches to the generated profile.
3. Enable System Proxy or Enhanced Mode in Surge as needed; start with Rule mode.
4. Select nodes in Surge for mapping mode, or in Helper for single-port mode.
5. Visit a target site and check its matched policy and outbound in Surge's connection records.

Keep both Helper and Surge running when using a profile generated by Helper. A successful profile write does not necessarily mean automatic profile switching succeeded; select the written profile manually in Surge if prompted.

**To stop using Helper**, disable automatic application, switch back to your original profile in Surge and verify that new requests no longer use Helper’s local ports. Quit Helper and test again.

## Filters, ports and maintenance

See [Update Helper](/en/other/surge#update-helper) to upgrade the app. The steps below refresh nodes and the Surge profile.

Team lines are [assigned by the owner](/en/account/team#manage). These filters apply to your own plan.

1. Open **Nodes → Node Filter**, choose lines, regions or names, check the preview and click **Save**. To return to Smart Selection, choose **Restore Default**, confirm and click **Save**.
2. Helper fetches nodes and updates its mappings after saving. If you edited the filter on the website, click the refresh arrow at the bottom of the Helper dashboard. Other devices follow the filter for the [subscription URL they use](/en/account/subscriptions).
3. If Surge still shows old nodes, choose **Setup → Reapply in Surge**. After applying manually once, you can enable **Automatically reapply Surge after node updates**. This option is off by default.

After changing the mode, local ports or LAN authentication, follow Helper’s prompt to apply the profile in Surge again. **Lean rules** is under **Setup**.

For other apps and devices, see [Local ports and LAN access](/en/other/helper-mapping). For server operation, see [Linux and runtime diagnostics](/en/other/helper-linux).

### Node refreshes and network egress {#egress}

- **Settings → Refresh nodes every** defaults to 24 hours. Selecting a new interval saves it immediately. Choose **Nodes → Refresh nodes** to refresh now. Automatically applying refreshed nodes in Surge is a separate option.
- For multiple interfaces, use **Settings → Network egress**, save and restart Helper. Node connections and node DNS use the selected interface. Browser and system proxy settings stay unchanged. **Helper will not switch interfaces if that one becomes unavailable.** Choose **Automatic**, save, restart and retest to revert.

## Store, purchases and top-ups {#store}

**The store bills your personal account even with a team seat selected.** Team-token-only sessions have no store. Right-click the menu bar icon and choose **Open management window → Store**.

1. In **Plans**, choose the billing period and payment method and optionally enter a coupon. Select **Review price**. Canceling at the quote stage creates no order.
2. Under **Top up**, choose an amount and payment method. Select **Review top-up** and check the amount before deciding whether to submit.
3. **Closing the window does not cancel an existing order.** If payment is uncertain, check your balance, **Purchases** and website top-up records before paying again. Activation and switching depend on the order status in **Purchases**.

<figure class="guide-figure">
  <a href="/illustrations/helper-store-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Review pricing, purchases and top-ups">
    <img src="/illustrations/helper-store-en.svg?v=20261223-3" alt="Review pricing, purchases and top-ups" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Check traffic and connection issues {#activity}

- **Overview** shows status and the last 60 seconds of traffic. Click the connection count or open **Activity**.
- **Activity → Connections** lists current connections. **By node** estimates traffic for this session, not your plan usage. Under **Issues**, check causes, error codes and counts. Similar failures may be grouped.
- **Settings → Show speed in menu bar** is off by default. When enabled, upload appears above download. Both hide when idle.

## After the first connection

- [Set DNS, select nodes or add routing rules in Surge](/en/other/surge-routing)

## Troubleshooting

| Message or symptom | Action |
| --- | --- |
| Local configuration service not ready | Wait for sign-in/node retrieval; check port conflicts and Helper's operation feedback. |
| Profile written but not switched | Select the generated profile in Surge and check capture settings. |
| Older version fails in Global mode | Return to Rule mode and reapply in Surge, then update Helper. For v0.1.6 or earlier, follow the migration steps above first. Adding ordinary DIRECT rules does not fix a loop in Global mode. |
| DNS, TLS, certificate-time or captive-portal error | Follow the specific message, check DNS/time/network and complete network sign-in. Do not bypass HTTPS certificate validation. |
| Token or plan restricted | Check account state, plan and credentials rather than assuming every error is a node outage. |

Select **Diagnose** at the bottom of the dashboard. Helper checks the current node in single-port mode or samples up to five mappings. HTTP 204 confirms that test request. Test UDP and other nodes separately. To check a specific node, right-click its row and choose **Test node** or **Test port**.

Record the time and running version and keep the `managed_dns` line from the report. [Log locations](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#logs) depend on how you started Helper. Redact credentials, subscription URLs and private node information before sharing.
