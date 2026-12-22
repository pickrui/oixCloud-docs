# Stash profile import and DNS overrides

For a personal plan on iPhone or iPad, use Stash 3.4 or later for AnyTLS Fusion as recommended by the [oixCloud download center](https://oixcloud.com/client#apple). Team members should use a [team URL](/en/account/team#import).

## Download and select a full profile {#import}

1. Keep your original profile. Open [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Clash / Stash** and copy **Full Profile**.
2. On the Stash home screen, tap the current profile name, choose **Download from URL**, paste and download. Skip this if you already confirmed **Import** from the website.
3. Select the downloaded profile, return home, start and allow VPN access. Check groups and nodes and visit your target site. If loading fails, check [format and Smart group warnings](/en/account/subscriptions#format-warning).

<figure class="guide-figure">
  <a href="/illustrations/account-stash-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Locate Full Profile and DNS Override on the Clash / Stash tab">
    <img src="/illustrations/account-stash-en.svg?v=20261223-3" alt="Locate Full Profile and DNS Override on the Clash / Stash tab" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Add nodes to your own profile {#dns}

Reference **Node List** as a proxy provider in your profile and assign it to a group. With this setup, some Fusion nodes also need **DNS Override** from the same tab. Import it and enable `oixCloud DNS` for the active Stash profile. Keep both URLs private.

If nodes appear but fail to connect, check for a [custom proxy-server resolver](https://stash.wiki/features/dns-server), such as `proxy-server-nameserver`. Record the original value. Disable that setting or switch to the default full profile, then refresh in Stash and reconnect. The default full profile includes the required DNS.

[Stash setup guide](https://stash.wiki/en/get-started) · [Fusion nodes and filters](/en/account/subscriptions#fusion-dns)
