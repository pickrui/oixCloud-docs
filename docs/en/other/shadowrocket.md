# Shadowrocket Universal Subscription and latency tests

For a personal plan on iPhone or iPad, Universal Subscription refreshes nodes while keeping your routing rules. Invited members should start with [team subscriptions](/en/account/team-member#import).

## Import a Universal Subscription {#import}

1. In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Shadowrocket**. Choose **Import** beside **Universal Subscription** and confirm in the app.
2. For manual setup instead, copy the URL from the same row. Open **Home → +**, choose `Subscribe` as the type, paste the URL and save. Use just one import method.
3. Refresh inside Shadowrocket, expand the subscription and choose an eligible node. Connect, allow the system VPN configuration and visit your target site.

<figure class="guide-figure">
  <a href="/illustrations/account-dns-module-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Locate the subscription and DNS module on the Shadowrocket tab">
    <img src="/illustrations/account-dns-module-en.svg?v=20261223-3" alt="Locate the subscription and DNS module on the Shadowrocket tab" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

**No Fusion nodes in the list?** Check [device support, line access and filters](/en/account/node-filters#missing-nodes) first. The module below only resolves hostnames for nodes you already have.

## Fusion nodes appear but fail to connect {#dns}

Some Fusion nodes require dedicated DNS. On the same tab, choose **Import** beside **oix DNS Module**. In **Config → Modules**, verify that `oixCloud DNS` is enabled. For manual import, copy the module URL, tap **+** in the module list, paste and download. Keep this URL private and use it only for the module.

**After enabling the module**, choose `CONNECT` for the ping method in **Settings**. Tap **Connectivity Test** on Home. Holding the test button changes the method for one run only. If tests still fail, try a real connection and check the subscription refresh and module separately.

<figure class="guide-figure">
  <a href="/illustrations/shadowrocket-connect-en.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Use CONNECT for bulk latency tests">
    <img src="/illustrations/shadowrocket-connect-en.svg?v=20261223-3" alt="Use CONNECT for bulk latency tests" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

A successful refresh only confirms that nodes were fetched. If CONNECT fails but browsing works, try a different test target and check the method. If tests pass but browsing fails, check whether routing uses the chosen node and review the site error. If both fail, compare another node in the same subscription. If every node times out, leave the module enabled and test the same node and site on Wi-Fi and cellular where available. Record which network failed and the actual browsing error. There’s no need to import the module again.

[Check Fusion nodes and filters](/en/account/node-filters#missing-nodes) · [Shadowrocket community guide](https://github.com/LOWERTOP/Shadowrocket/wiki/)
