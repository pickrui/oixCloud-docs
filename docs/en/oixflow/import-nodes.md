# Import third-party nodes and subscriptions {#import}

<span id="添加自有节点或订阅"></span>

On iPhone or iPad, you can import third-party nodes or subscriptions without signing in to a managed account. To keep using managed nodes as well, see [using both node sources together](/en/oixflow/mixed-nodes).

## Add an individual third-party node {#single-node}

<figure class="guide-figure">
  <a href="/illustrations/oixflow-add-node-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Add your own node from a link">
    <img src="/illustrations/oixflow-add-node-en.svg?v=20261223-3" alt="Add your own node from a link" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation based on the maintained version · Fictional data</figcaption>
</figure>

1. Open **Proxies → Servers** and use the toolbar's add button to open **Add Proxy**.
2. Choose **Link**, paste one complete node share link such as `ss://`, `vless://`, `trojan://`, `anytls://` or `hy2://`, then choose **Continue**. For a QR code, choose **QR Code → Continue** and scan it.
3. Without a share link, choose **Manual → Continue**. In the editor, select the protocol and enter its name, address, port and required password, UUID, TLS, SNI or transport parameters. Check them and **Save**.
4. After parsing the link, check added and skipped nodes in **Preview Import** and tap **Import**. Check **Servers**, select the new node on Home and connect. Verify the outbound in [request details](/en/oixflow/diagnostics).

To add several nodes, paste one share link per line in **Link**. In the preview, `#3` means line 3 of the input. For duplicate, invalid or unsupported links, cancel the preview, fix the indicated lines and continue again. Import a subscription URL separately.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-preview-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Check line numbers for duplicate or invalid links">
    <img src="/illustrations/oixflow-preview-en.svg?v=20261223-3" alt="Check line numbers for duplicate or invalid links" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

Use a recognizable name and parameters supplied by the node provider. Supported protocols and options depend on the current protocol picker and import validation. A Clash or Surge format does not imply support for every node it contains.

For an HTTP / HTTPS proxy, manual entry is the clearest option. **Link** recognizes an HTTP(S) URL as an individual proxy only when it contains a username, password and explicit port, with no destination path. Other HTTP(S) URLs are downloaded as subscriptions. Do not repeatedly import a proxy server's address as a subscription.

### Edit ECH for an HTTP proxy {#http-ech}

Hold an editable HTTP node and choose **Edit**. Only if the server supports TLS and the provider requires it, enable TLS and open **Advanced Settings → Enable ECH**. Paste any provider-supplied Base64 value into **ECH Config**, save and reconnect. Turning off ECH and saving retains the value. Check for provider changes before enabling it again.

## Add a third-party subscription {#third-party-subscription}

1. Copy the provider’s complete Clash, Surge or sing-box subscription URL. For an ordinary oixCloud subscription, select **Clash / Stash** under [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details) and copy the **Full Profile**. For managed nodes, [sign in to oixCloud](/en/oixflow/connect).
2. Open **Proxies → Servers → Add → Link** and paste the URL. Enable `Remnawave HWID` only if the provider requires it. This sends a device identifier to the subscription over HTTPS.
3. Tap **Continue** and wait for the download. Check added and skipped nodes in **Preview Import**, then tap **Import**. You can also scan a subscription using **QR Code**.
4. Expand the new subscription in **Servers**, check its name and node count and select a node on Home to test it.

**Link** saves the subscription URL so you can choose **Update** later. It imports supported nodes. Check **Activity → Events** for any skipped entries. To import groups and rules as well, follow the full-profile steps below.

## Import a profile file {#profile-file}

To import just the nodes in a file, open **Proxies → Servers → Add → File**, tap **Continue** and choose the file. Check **Preview Import**, then tap **Import**. This creates standalone nodes. Import the file again when its contents change.

To include groups and rules, use **Rule** mode and open **Proxies → Policies → Routing Rules → + → Import Rule Set**. Choose a compatible Clash YAML or Surge profile.

**A full profile can add rules, groups and related resources that affect existing traffic.** Use the node-subscription workflow above when you only need nodes. For a full-profile import, retain the current sources or a recovery copy first, select the file, review the import summary and unsupported items, then confirm. Check **Servers**, **Policies** and **Routing Rules** separately afterward, and use new requests to verify priority and outbounds.

A local file imports a copy and has no remote URL for updating the whole file. Remote proxy or rule providers referenced inside it retain their own sources. Successful import does not establish that DNS, modules or every feature from the original client was migrated.

## One-tap import links {#add-proxy-link}

Supporting versions can open `oixflow://add-proxy?link=…` or `anywhere://add-proxy?link=…` links. The Add Proxy page also accepts the complete wrapper link by paste, scan or text entry. The ellipsis illustrates the format and is not a usable import link.

Review the node link or subscription URL in the import form, select **Continue**, review the preview and tap **Import**, then check the new list entry. These links may contain node credentials or subscription secrets; do not send them to public conversion services. If the entry is missing or the link is unrecognized, check your installed version or use the provider's original node/subscription link.

[Troubleshoot an import](/en/oixflow/proxies#import-troubleshooting)
