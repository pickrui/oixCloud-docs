# Download a full Quantumult X profile

For iPhone and iPad. **Saving a downloaded profile can replace your routing rules, DNS and resources.** Export your current profile and check that you can restore it first. Team members should use a [team URL](/en/account/team#import).

## Copy the URL and download {#import}

1. In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Quantumult X** and copy **Full Profile**. This tab has no one-tap profile import. Keep the URL and QR code private.
2. Tap the bottom-right windmill in Quantumult X to open settings. Find the download option in the profile section. Paste the complete URL, check the source and contents, then tap the top-right checkmark to save.
3. Refresh node resources in the app, inspect policy groups, select a node, start and allow VPN access. Revisit your site. Restore your export if you need the original routing rules back.

<figure class="guide-figure">
  <a href="/illustrations/account-quantumult-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Copy the full profile URL on the Quantumult X tab">
    <img src="/illustrations/account-quantumult-en.svg?v=20261223-3" alt="Copy the full profile URL on the Quantumult X tab" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Can a node list replace the full profile? {#dns}

**Node List** is for an existing profile. Adding it to `[server_remote]` leaves `[dns]` unchanged. Quantumult X cannot add these DNS settings through a module. If affected Fusion nodes appear but cannot connect, use the default full profile and refresh inside the app.

[Official example profile](https://github.com/crossutility/Quantumult-X/blob/master/sample.conf) · [Community download instructions](https://qx.atlucky.me/shi-yong-fang-fa/xia-zai-pei-zhi) · [Check Fusion filters](/en/account/subscriptions#preview-client)
