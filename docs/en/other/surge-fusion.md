# Import Fusion directly in Surge Mac

Note the active profile name, export it and check that you can restore it. For managed IXP and other dedicated lines, use [oixCloud Helper](/en/other/surge#downloads).

## Use AnyTLS Fusion directly in Surge Mac {#native-fusion}

If your plan includes Fusion, [Surge Mac 6.4.3 or later](https://manual.nssurge.com/policies/anytls.html) can connect directly to Fusion nodes that offer AnyTLS. **You don’t need Helper for these nodes.**

1. Choose the subscription for your plan:
   - **Personal plan:** In [User Center → Subscription URLs](https://oixcloud.com/user#subscription-details), select **Surge → Full Profile**. Click **Import** or copy the URL and add it as a remote profile in Surge. If you see a [format warning](/en/account/subscriptions#format-warning), check your **Main Subscription** settings first.
   - **Team seat:** Add the [team’s Surge subscription URL](/en/account/team-member#import) in Surge instead of your personal URL.
2. Update and select the profile in Surge Mac. Fetching it with a browser, subscription converter or another Mac app may leave out Fusion nodes.
3. Click the Surge menu bar icon and select a Fusion node in the **Proxy** group. [Enable the system proxy or Enhanced Mode](/en/other/surge-routing#capture-mode), visit a site that uses this group and check the request list to see which node handled the request.

**The full profile already includes the oix DNS settings.** If your own profile uses only the **Node List**, go to **Subscription URLs → Surge → oix DNS Module** and click **Import**. Enable [the module](/en/account/fusion-dns#fusion-dns) in Surge to resolve managed Fusion domains.

**Only seeing Fusion?** By default, a personal subscription falls back to other lines only if no compatible Fusion nodes are available. To include Edge or Home ISP too, set each Fusion tier and other line you want to **Keep Only** in [Node Filters](/en/account/node-filters#preview-client). Confirm and update the profile in Surge.
