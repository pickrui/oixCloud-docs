---
description: "Check sign-in, plan status, nodes, DNS and speed to isolate a connection problem."
---

# Connection and speed troubleshooting

Choose the closest symptom, then work through its checks. Change one condition at a time and keep the before-and-after results.

| Symptom | Check first |
| --- | --- |
| [Cannot sign in or no nodes appear](#cannot-sign-in-or-no-nodes-appear) | Website, account, credentials and plan validity |
| [A website node is missing from the subscription](#missing-subscription) | Connection method, URL in use, filter preview and refresh result |
| [Team seat or subscription unavailable](#team-access) | Signed-in account, selected plan, seat status and allowed lines |
| [Data ran out or renewal did not happen](#plan-continuation) | Pending plans, traffic reset or renewal queue |
| [Connected but websites do not load](#connected-but-websites-do-not-load) | Local network, traffic capture, mode and selected node |
| [OS reports the proxy is off](/en/flclash/diagnostics#system-proxy) | Local proxy checks and active network settings |
| [Offline after quitting or uninstalling](/en/flclash/capture#offline-after-exit) | Check for a manual proxy pointing to a stopped local service |
| [Slow speeds or high latency](#it-works-but-speed-is-low-or-latency-is-high) | High-speed allowance, restrictions and comparable node tests |
| [Limited with traffic remaining](#limits) | Points, requests, Working nodes and account notices |
| [Wrong streaming region](#the-node-works-but-the-streaming-region-is-wrong) | Actual exit, unlock settings and platform conditions |
| [Local resolvers in a DNS test](#a-dns-test-lists-local-resolvers) | Intentional direct access, routing lookups and traffic capture |

## Cannot sign in, or no nodes appear

If you only have a team token or team subscription URL, skip website sign-in and personal token creation. [Check the team seat](#team-access). For registration, see [missing email codes](/en/account/register#email-code).

Try signing in to the [User Center](https://oixcloud.com/user) first, then follow the row that matches what you see.

| What you see | What to do |
| --- | --- |
| Website password fails or authenticator lost | Try an existing passkey first. Review [reset effects and recovery steps](/en/account/recovery#reset) before requesting an email reset. |
| Website sign-in works, but the client rejects your credentials | Enter the account password or full Access Token in its respective field. If client password sign-in is disabled, use an Access Token or Google sign-in where supported. [Check sign-in methods](/en/account/client-sign-in#first-client-login). |
| An email/password, Google or historical Apple session ends unexpectedly | Check its entry under [Signed-in clients](https://oixcloud.com/user/token#devices). Devices sharing a sign-in are signed out together. Sign-ins unused for 60 days are also removed. Sign in again on the devices you use. For Apple TV, [sync again](/en/oixflow/apple-tv#approval) from a signed-in iPhone or iPad. |
| A dedicated subscription is missing | After 60 days without a linked sign-in or valid Access Token, check the [collapsed subscriptions](/en/account/subscriptions#unlinked-clients). After 180 days, the subscription and its filters are deleted. Check **Subscription Configuration** before saving filters to avoid changing another subscription. |
| A device using an Access Token suddenly signs out | Check whether the token expired, was deleted or was regenerated. Use the new value after regeneration. For an expired or deleted token, [create a new one](/en/account/access-tokens#manual-token) and update the devices or scripts that used it. Changing the account password also revokes all client sign-ins and Access Tokens. |
| The client reports an invalid device registration | Sign out in the client and sign in again. Nodes can then load without a separate approval. |
| The client says the device clock is too far from the server | Enable automatic date and time, or NTP on a router, then try again. |
| You paid, but the client shows no active plan | Follow the [payment and activation checks](/en/help/support#payment) to compare your top-up history with the **Active** record in Plan Management. |

If a new-device alert is unfamiliar, check the sign-in it identifies and follow the [steps for revoking that credential](/en/account/client-sign-in#device-approval).

<figure class="guide-figure">
  <a href="/illustrations/account-tokens-en.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="Signed-in clients sharing one sign-in are listed separately from manually created Access Tokens">
    <img src="/illustrations/account-tokens-en.svg?v=mobile-1" alt="Signed-in clients sharing one sign-in are listed separately from manually created Access Tokens" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>The iPhone and Apple TV share a sign-in in this example. The router uses a separate Access Token.</figcaption>
</figure>

### Team seat or subscription unavailable {#team-access}

**Signed in with a [team token](/en/account/team-member#sign-in)?** No plan list is needed. For paused or unavailable access, ask the owner to check the seat and plan. Have the owner [reset a lost or exposed token](/en/account/team#manage). After a reset, use the new token or URL. Removed members need a new seat assignment.

**Joined with a website account?** Open [Team](https://oixcloud.com/user/team). A missing personal plan does not mean your team access has expired. Do not leave the team to refresh it.

| Symptom | Next step |
| --- | --- |
| No team subscription | Check the email you used and [whether you joined](/en/account/team-member#join). If the website shows the team but the app does not, refresh the account, check version support and [select the team on this device](/en/account/team-member#switch). |
| Paused or outside the seat limit | Ask the owner to check your record. Paused members need to be resumed manually. For a lower seat limit, check the new plan and [available seats](/en/account/team#seats). |
| Shared data depleted | Ask the owner to check [resets and the next plan](/en/account/renewal). Depletion does not remove you. Continued access depends on current permissions. |
| Plan ended, unavailable or no allowed lines | Check both accounts and the plan expiry. Ask the owner to verify that your device supports the assigned lines. Personal filters cannot grant team access. |
| Nodes still missing after access returns | Select or refresh the team again. In third-party apps, update the [team subscription](/en/account/team-member#import). If credentials were reset, import the new URL. |

### A website node is missing from the subscription {#missing-subscription}

1. Search for the same name in the website’s [node list](https://oixcloud.com/user/node). If it is missing there too, check the **Active** plan and its included lines.
2. If the website lists the node, check the [connection method](/en/account/nodes#fusion-access). On plans with Fusion, Smart Selection in a dedicated client may omit IXP. [Surge Mac](/en/other/surge-fusion#native-fusion) and compatible apps on iPhone, iPad or Apple TV hide other lines such as Edge by default if compatible Fusion nodes are available.
3. Find the **URL this device uses** and [preview the filters by client type](/en/account/node-filters#preview-client). The third-party preview combines results across apps. Set all the lines you want to **Keep Only**, then check the regions, original node names and **Kept** count.
4. Save and [refresh the client](/en/account/node-filters#apply-filter). If a third-party subscription returns HTTP 422 or reports that no nodes match, relax the filter, save and update again. If the node appears but will not connect, check [DNS for your app](/en/account/fusion-dns#fusion-dns).

If a first import rejects a personal subscription URL, [copy the full subscription URL](/en/start/quick-start#import-subscription) and try again. After **Replace URL**, update devices using the old URL. If you also reset account connection credentials, refresh the subscription or managed profile on every client. If a URL was exposed, follow the [steps for that type of leak](/en/account/security#match-the-response-to-the-leak).

## Connected, but websites do not load

1. Pause other VPNs or proxies. Check that a site you normally reach directly opens on the current network.
2. Connect the client and open the affected site once. On iPhone or iPad, use [oixFlow’s Network Check and request history](/en/oixflow/diagnostics#network-check). In FlClash for oixCloud, run the [network self-check](/en/flclash/diagnostics) on Windows or macOS. If system DNS passes but other lookups time out, [check core DNS and oix DNS separately](/en/flclash/diagnostics#dns-checks). On Android or Linux, inspect connections and logs.
3. If the request is missing, check whether the app uses the system proxy or is excluded from the VPN or TUN. If the request appears, check the matched rule and outbound, then try the same site on another available node.

If a direct connection to Edge or Home ISP fails from mainland China, try the same site on the same network and client using a CIA, Fusion, GIA or [managed IXP node](/en/account/ixp#ixp-access) included in your plan. If you use a cloud server to reach the IXP address from the panel, follow [IXP connection troubleshooting](/en/account/ixp#ixp-troubleshooting) to check the path from the device to the forwarder and from the forwarder to IXP.

## It works, but speed is low or latency is high

Check your remaining high-speed allowance, pay-as-you-go settings, and whether low-speed or fair-use restrictions apply. **Keep the current node selected if you need a stable exit IP.** If a change of exit IP is acceptable, compare a few nodes on the same network at roughly the same time. Assess latency, bandwidth and playback separately.

Share existing results with the time and time zone, region, ISP, node, test server and whether the test used one or multiple connections. A plan’s listed Mbps rate is an upper limit. Results from different servers alone cannot locate congestion. There is no need to spend more data repeating the tests.

### Data ran out or renewal did not happen {#plan-continuation}

Open [Plan Management](https://oixcloud.com/user/bought) and check the active plan’s expiry and the pending queue. When your account is eligible to continue, the next eligible prepaid plan starts first.

| What you see | What to check if no eligible plan is pending |
| --- | --- |
| An ordinary plan ran out of data before expiry | Check the active record’s [automatic traffic reset](/en/account/renewal#traffic-reset) and whether balance and commission cover the reset price. If no reset takes place, [low-speed access](/en/account/low-speed) applies until expiry. |
| The plan expired | Check the first eligible record in the [renewal queue](/en/account/renewal#auto-renew) and its price. If funds are short, the system does not charge a cheaper backup. |

## Why am I limited with traffic still remaining? {#limits}

Traffic allowance, points and plan speed apply separately. Use the [limit comparison](/en/account/low-speed#limits), then inspect activity requests and Working nodes in [Account Profile](https://oixcloud.com/user/profile). Few currently open connections do not mean few new requests over a minute; repeated speed tests add activity too.

For a points-limit notice, reduce abnormal activity and observe subsequent points using the [fair-use recovery rules](/en/account/fair-use#recovery). Disconnecting completely leaves no activity records and does not guarantee points will rise. Avoid guessing by repeatedly changing nodes, reinstalling the client or buying plans.

Automated abnormal-use detection is active. If the account shows a suspension or ban, stop abnormal use and follow [the support instructions](/en/help/support#restrictions). Do not treat it as temporary throttling that points recovery will automatically remove.

## The node works, but the streaming region is wrong

Check the node actually used by the streaming service's policy group, its exit region, and your streaming settings. Reconnect, then reopen the app. Account region, platform caches, and the platform's own restrictions can also affect the result. Include the specific platform, node, and time of the error in your support ticket.

## A DNS test lists local resolvers

Distinguish intentional direct lookups, lookups needed for routing and queries that bypass the client. DNS encryption, proxy DNS and VPN / TUN capture address different stages; Global mode does not guarantee zero leaks.

Follow the client-specific steps and verification guidance: [oixFlow DNS and IPv6](/en/oixflow/dns#dns-leaks-settings-that-help) or [FlClash for oixCloud DNS and capture](/en/flclash/dns-leaks).

## Client-specific tools


<figure class="guide-figure">
  <a href="/illustrations/flclash-diagnostics-en.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="Run a network self-check">
    <img src="/illustrations/flclash-diagnostics-en.svg?v=20261213-1" alt="Run a network self-check" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>FlClash for oixCloud desktop example · Follow the relevant guide for other clients</figcaption>
</figure>

- [oixFlow requests, DNS and network events](/en/oixflow/diagnostics)
- [FlClash for oixCloud network check and connections](/en/flclash/diagnostics)
