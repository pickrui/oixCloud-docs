---
description: "Route sites directly or through a proxy and adjust rule sources and matching order."
---

# Routing rules and priority

For iPhone / iPad. Apple TV mainly consumes synced rules and allows rule-set destination changes.

## Illustrated steps

<figure class="guide-figure">
  <a href="/illustrations/oixflow-rules-en.svg?v=20261127-4" target="_blank" rel="noopener" aria-label="oixFlow · Add a routing rule for a website">
    <img src="/illustrations/oixflow-rules-en.svg?v=20261127-4" alt="oixFlow · Add a routing rule for a website" width="1120" height="1120" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>English interface simulation · Fictional data</figcaption>
</figure>

<span id="website-rule"></span>

## Route a website

1. Select **Rule** on Home. Open **Proxies → Policies → Routing Rules** and tap **+ → Add Rule**.
2. Choose **Domain Suffix** and enter `example.com`. Under **Route To**, select **Direct**, **Reject**, **Proxy**, or a particular node, policy group or chain. **Proxy** follows the current Home selection.
3. Tap **Add**, open a new connection to the website and check its matched rule and outbound in the request details.

A domain field takes a hostname, not `https://` or a page path. A suffix includes subdomains; an exact domain matches that host only.

To keep managed nodes as your usual outbound and send only selected websites through third-party nodes, follow [Use third-party and managed nodes together](/en/oixflow/mixed-nodes#route-third-party). Adding another node subscription does not itself install all of that provider's routing rules.

If the Rules section under **Proxies → Policies** shows **Custom Rules**, the active [network profile](/en/oixflow/networks) supplies its own rules. Open **Custom Rules** to edit routing for that network.

## Understand priority

- **Excluded Routes** applies first and keeps matching destinations direct or outside the tunnel.
- **Routing Guide** lets you reorder sources. The visual order of settings sections is separate.
- **List Order** uses the first matching rule or set.
- **Most Specific** compares matches across sets within a source. Standalone custom rules remain ordered.
- Unmatched traffic uses the **Final Route**.

Global and Direct modes do not apply normal routing rules.

<span id="import-and-edit-sets"></span>

## Import rule sets

Import supported `.arrs`, `.list` or `.conf` files, or subscribe by URL. Review the preview, then assign a destination to the set. The file defines what to match; you choose the destination in the client. Subscription updates normally preserve that local choice, so you do not need to edit each domain entry.

## Edit built-in rule sets

Tap a built-in set name to view, search or edit its contents. The separate destination control changes routing. **Restore Default** discards local content overrides; an empty override is different from restoring defaults.

GeoIP/ASN rules need their corresponding databases. HTTP path/header matching requires readable HTTP data; matching HTTPS content also requires [MITM](/en/oixflow/mitm).

## Check external resource updates together {#external-resources}

On iPhone / iPad, **Settings → External Resources** brings routing rules, modules, MITM rule sets and GeoIP/ASN databases together. Managed account nodes still refresh from the account page.

1. Search by name or source host, then open an entry for details. Resources with a remote source can be updated from their action menu.
2. Choose **Update All** for all remotely sourced resources and databases. It is not limited to the currently filtered search results.
3. Wait for completion and inspect success markers and failure messages separately. One failure does not stop other updates; partial completion is not complete success.
4. Check enabled state, routing destinations, module arguments and MITM hosts, then make a new request to verify the matched rule and outbound. Download completion does not mean a resource is enabled.

::: warning Keep a copy before deleting resources
Local imports without a remote source do not become the author's newer version automatically. Deleting a resource removes its contributed content and cannot be undone from this entry. Disable it for comparison first and retain its source or a copy for reimport before deletion.
:::

See [modules](/en/oixflow/modules) and [MITM](/en/oixflow/mitm) for runtime checks. Builds without **External Resources** can use each resource's own management page.
