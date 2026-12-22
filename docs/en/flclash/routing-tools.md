---
description: Create a temporary route from a failed connection, import routing modules and check rule priority
---

# Temporary rules, routing modules and rule tests

These steps use FlClash for oixCloud v0.9.5. Check the active profile first. Use Rule mode and a fresh connection to verify each change.

## Change a website’s outbound temporarily {#temporary}

1. Open **Requests → Connections**, find the domain, open a connection and choose **⋯ → Temporary rules**. The adjacent **Add rule** creates a lasting rule.
2. In **Add rule**, check the match conditions. Prefer an exact domain. Choose a group in this profile or a built-in target such as Direct and select **Confirm**.
3. In **Duration**, choose 15 minutes, 1 hour, **Until disconnect** or **Until removed**. Choosing saves the rule. **Until disconnect** appears only while this profile is running and expires when the proxy stops. Reconnect and verify the matched rule and outbound.
4. In **Tools → Temporary rules**, check the active profile. Choose **Make permanent** to keep the change or **Remove** to undo it. Verify the original route with a fresh connection.

<figure class="guide-figure">
  <a href="/illustrations/flclash-temporary-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Set a domain, outbound and duration from a connection">
    <img src="/illustrations/flclash-temporary-en.svg?v=20261223-3" alt="Set a domain, outbound and duration from a connection" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Switch a set of rules on or off together {#modules}

1. Open **Tools → Routing modules → +**. Choose **New local module** or import from the clipboard, a file or a URL. Use trusted static rules. Remote imports require a directly accessible public HTTPS URL without credentials, query parameters or redirects. Keep private subscription URLs out of this field.
2. Check skipped lines in the preview. Use built-in actions such as `DIRECT` or `REJECT`, or groups in the applied profile. Individual node names are unsupported. **One missing target skips the entire module.** Check again after switching profiles or renaming groups.
3. Save and enable the module. Order multiple modules by priority. Revisit the target and check connection details. Disable the module to suspend the entire set.
4. For remote modules, check for updates and preview changes. **Editing the rules and confirming the save converts the module to a local one.** It will stop receiving updates from that URL.

<figure class="guide-figure">
  <a href="/illustrations/flclash-modules-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Review rules and targets before importing a module">
    <img src="/illustrations/flclash-modules-en.svg?v=20261223-3" alt="Review rules and targets before importing a module" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Why did a different rule match? {#order}

With Overlay, check the following in order. The first match wins. See the [runtime configuration](/en/flclash/profiles#history) for the exact result.

1. Enabled WebRTC or QUIC blocks
2. Temporary rules, newest first
3. Enabled routing modules, followed by enabled MITM rules
4. Added rules, personal rules, automatic Tailscale routes and retained profile rules. Automatic routes are inserted before a trailing personal `MATCH`.

Desktop builds also have special handling for [recognized BitTorrent apps](/en/flclash/rules#bittorrent-direct). For an exception specific to one subscription, see [Overlay](/en/flclash/rules#website-rule).

## Check a change with the same connection details {#rule-test}

- **Check the current match.** Open **Rule test** from **⋯** in connection details or **Tools → Rule test**. Supply known values such as domain, destination IP, port, protocol or process and choose **Test match**. This simulates loaded rules without DNS queries, network connections or automatic node selection.
- **Check a saved profile.** With a non-oixCloud profile active, open **Tools → Rule conflicts**. Check script sources first because analysis runs enabled override scripts. Review duplicate, shadowed and broken references. Analysis neither applies the configuration nor expands rule sets.
- **Verify the fix.** Correct targets or ordering, save and apply, then repeat the same test. Finally revisit the site and check the actual outbound and result in **Requests**.

<figure class="guide-figure">
  <a href="/illustrations/flclash-rule-test-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Simulate loaded rules and check the match">
    <img src="/illustrations/flclash-rule-test-en.svg?v=20261223-3" alt="Simulate loaded rules and check the match" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>
