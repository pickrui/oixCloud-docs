# Stash profile import and DNS overrides

Related guides · [Surge for iPhone and iPad](/en/other/surge-ios) · [Third-party clients on Apple TV](/en/other/apple-tv)

For a personal plan on iPhone or iPad, use Stash 3.4 or later for AnyTLS Fusion as recommended by the [oixCloud download center](https://oixcloud.com/client#apple). Team members should use a [team URL](/en/account/team-member#import).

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

### Downloaded profile shows `yaml: unmarshal errors` {#yaml-error}

The profile hasn’t loaded yet. If the message includes `cannot unmarshal !!seq into string`, a field expecting a string received a list. The line number alone can’t identify a DNS setting or node as the cause.

1. Check the Stash version **on the affected device**. On iPhone or iPad, update to 3.4 or later first. Keep the original profile.
2. [Download the default full profile](#import) directly in Stash. Avoid browsers and converters because the service adapts the DNS format to the client version. **Node List** and **DNS Override** are separate inputs.
3. Select and start the new profile. If loading still fails, [report](/en/help/support) the OS, Stash version, import type, line number and redacted error. Leave out the full YAML and URL.

## Add nodes to your own profile {#dns}

Reference **Node List** as a proxy provider in your profile and assign it to a group. With this setup, some Fusion nodes also need **DNS Override** from the same tab. Import it and enable `oixCloud DNS` for the active Stash profile. Keep both URLs private.

If listed nodes fail to connect, check `hosts`, `proxy-server-nameserver-policy` and `proxy-server-nameserver` in [resolver order](https://stash.wiki/features/dns-server). Domain policies take priority. Removing only the last field while retaining the policy can prevent loading. Back up first. Refresh and reconnect with the default full profile for comparison before removing the two custom DNS fields together.

[Stash setup guide](https://stash.wiki/en/get-started) · [Fusion nodes and filters](/en/account/fusion-dns#fusion-dns)
