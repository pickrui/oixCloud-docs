# Loon full profiles and DNS plugins

For a personal plan on iPhone or iPad, decide whether to keep your own routing rules. Applying a full profile changes active rules and groups. Save the original first. Team members should use a [team URL](/en/account/team-member#import).

## Start with a full profile {#import}

1. In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Loon**, choose **Import** beside **Full Profile** and allow Loon to open.
2. Confirm the imported profile is active, refresh in Loon and inspect the nodes in its policy groups. The default full profile includes DNS for Fusion nodes that require it.
3. Select a node and start the connection. Allow VPN access when prompted. Visit a target site and check the matched group. Switching back to the original profile restores its routing rules.

<figure class="guide-figure">
  <a href="/illustrations/account-loon-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Choose a full profile or a node list with the Loon DNS plugin">
    <img src="/illustrations/account-loon-en.svg?v=20261223-3" alt="Choose a full profile or a node list with the Loon DNS plugin" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Keep your own profile {#dns}

1. Copy **Node List** and add it as a [remote subscription](https://nsloon.app/docs/Node/subscription/) under `[Remote Proxy]` in your existing profile. Reference that source in a policy group and refresh. For an empty group, check its source and node filters.
2. For Fusion nodes requiring these DNS settings, choose **Import** beside **DNS Plugin** on the Loon tab. Verify that `oixCloud DNS` is enabled in Loon’s plugin list and reconnect. Keep both URLs private.

Starting in Loon 3.5.2 (996), subscriptions and nodes can [specify their own resolvers](https://nsloon.app/docs/Node/subscription/). If the plugin does not resolve the issue, record and check `server-dns` on the subscription and node. Compare with a default full profile before changing your own.

If **Import** is missing or a format warning appears, check [subscription format changes](/en/account/subscriptions#format-warning). See [Loon import options](https://nsloon.app/docs/Scheme/).
