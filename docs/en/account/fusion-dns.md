# Fusion DNS and speed tests in third-party apps

[Check Fusion support for your plan and client](/en/account/nodes#fusion-access), then check DNS for the type of profile you imported.

## Fusion DNS for third-party apps {#fusion-dns}

iPhone and iPad import guides · [Surge](/en/other/surge-ios) · [Shadowrocket](/en/other/shadowrocket) · [Loon](/en/other/loon) · [Stash](/en/other/stash) · [Quantumult X](/en/other/quantumult-x)

Update the subscription directly in [Surge Mac](/en/other/surge-fusion#native-fusion) or a compatible app on iPhone, iPad or Apple TV. A browser or subscription converter may omit [compatible Fusion nodes](/en/account/nodes#fusion-access). If a node appears but will not connect, check how you imported it:

- **Default full profile:** The required DNS settings are included. No separate module is needed. If you edited the Clash template or disabled DNS in the profile, switch back to the default full profile and update it.
- **Shadowrocket’s Universal Subscription, or the Node List in Loon, Stash or Surge:** In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select your client. On the **oix DNS Module** row, select **Import**, or select **Copy** and add it in the app. In Loon, look for **DNS Plugin**. For Stash, use **DNS Override** on the **Clash / Stash** tab. If you configured a custom proxy-server DNS resolver in Stash, [check related policies](/en/other/stash#dns) or switch to the default full profile.
- **Quantumult X Node List:** A module cannot change DNS in Quantumult X. Switch to the full profile to connect to Fusion nodes that need these DNS settings.

The oix DNS module appears only if your plan includes Fusion and a module is available for the client. Like your subscription URL, the module URL is private. Do not share it.

This DNS setting in third-party apps applies only to managed Fusion domains. The app may query both encrypted and plaintext DNS servers in parallel for these domains. Not every lookup is encrypted.

<figure class="guide-figure">
  <a href="/illustrations/account-dns-module-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Find the oix DNS module in the Shadowrocket tab">
    <img src="/illustrations/account-dns-module-en.svg?v=20261223-1" alt="Find the oix DNS module in the Shadowrocket tab" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Shadowrocket connectivity tests with the oix DNS module {#shadowrocket-connect}

If you enable the **oix DNS module** (listed as **oixCloud DNS**) in Shadowrocket, the default **ICMP** method cannot test nodes in bulk. Switch to **CONNECT** after enabling the module. If the module is off, leave your settings unchanged.

1. Open **Settings** and set the ping method to **CONNECT**. Pressing and holding **Connectivity Test** on the Home tab changes the method for one test only.
2. Go back to **Home** and tap **Connectivity Test**. Reachable nodes show their latency in milliseconds (ms).

<figure class="guide-figure">
  <a href="/illustrations/shadowrocket-connect-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Use CONNECT for Shadowrocket latency tests">
    <img src="/illustrations/shadowrocket-connect-en.svg?v=20261223-1" alt="Use CONNECT for Shadowrocket latency tests" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Separate views of the module, test method and Home screen</figcaption>
</figure>
