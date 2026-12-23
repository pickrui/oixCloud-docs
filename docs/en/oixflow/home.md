# Home layout and data usage

On iPhone and iPad, check the layout if Home only shows the connection button and a few details. Keep the app and your profiles installed.

## Restore hidden cards {#layout}

1. Open **Home → More (…) → Home Layout** and turn off **Compact Home**.
2. Under **Overview Cards**, enable **Current Network** and **Data Usage**. Drag cards within their section to reorder them. Data Usage is hidden by default, even after restoring the default layout.
3. Return to **Current Network** on Home for [Network Check](/en/oixflow/diagnostics#network-check). If you hide Current Network, you can keep Network Tools enabled for access.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-home-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Show Current Network and Data Usage in Home Layout">
    <img src="/illustrations/oixflow-home-en.svg?v=20261223-4" alt="Show Current Network and Data Usage in Home Layout" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

**Check Exit IP** is off by default. **When enabled, Home may query IP.SB to show your exit even with the VPN disconnected.** Leave it off if you only want local usage.

## Find usage by node {#usage}

1. Open **Data Usage** on Home. Select **Usage Today**, **This Month**, **Last Month** or **Total**. The trend chart has a separate 7-day or 30-day range.
2. Expand a subscription or search for a node. Use **Sort By** for total, upload or download. A group counts towards its selected node. A chain appears as one route.
3. Totals accumulate across connections and count proxied payload on this device, excluding direct traffic and protocol overhead. For plan usage, see [traffic and billing](/en/account/traffic).

## Clear only the current session {#reset}

Use **Home → More → Reset Session Statistics** to start measuring the current connection again. **Reset Statistics** at the bottom of Data Usage permanently clears local node and daily records. Save any numbers you need first. Neither action resets plan data.
