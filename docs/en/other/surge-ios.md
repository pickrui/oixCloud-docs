# Install Surge on iPhone or iPad and import a profile

Check the [Software Center](https://oixcloud.com/client#apple) and install Surge from the App Store. Fusion nodes offering AnyTLS require an eligible plan and [Surge iOS 5.17.0 or later](https://manual.nssurge.com/policies/anytls.html). For Mac, see the [desktop guide](/en/other/surge).

## Import and connect {#import}

**Switching profiles changes active rules, DNS and policy groups.** Save your original profile and selections before proceeding. Keep your own file separate.

1. For a personal plan, open [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details) in Safari. Choose **Surge → Full Profile → Import** and allow Surge to open. If the format changed, [check subscription settings](/en/account/subscriptions#format-warning) first.
2. For manual import, copy the full profile URL. In the Surge profile list, download from the URL and select the profile. Team members should use the [team Surge URL](/en/account/team-member#import). Pick one import method.
3. Update inside Surge, choose Rule mode and select a node in a policy group. Start and allow the VPN configuration. Visit a site that should use the proxy and check the matched policy and node in recent requests.

<figure class="guide-figure">
  <a href="/illustrations/account-surge-ios-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Choose a Surge full profile or add DNS for a node list">
    <img src="/illustrations/account-surge-ios-en.svg?v=20261223-4" alt="Choose a Surge full profile or add DNS for a node list" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Keep your own rules {#dns}

If your profile uses an external policy group, reference the **Node List** URL there. Update and check group members. For Fusion nodes needing special DNS, select **Import** for the **oix DNS module** under Surge on the website. Enable `oixCloud DNS` in Surge’s module list and reconnect. The default full profile includes the required DNS. Keep subscription links, module URLs and QR codes private.

## Missing nodes after updating {#check}

- Refresh inside Surge on the target device. Avoid fetching through a browser or converter. If only Fusion appears, [keep additional lines in the filter](/en/account/node-filters#preview-client).
- If your rules stopped applying, switch back to your saved profile, reconnect and check new requests. For TV, follow the [Surge tvOS deployment steps](/en/other/apple-tv#surge).
