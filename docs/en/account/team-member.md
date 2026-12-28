# Join a team and use a team plan

Assigning seats? See the [owner guide](/en/account/team).

**Joining as a member?** Use the table below. You do not need to buy a personal plan. A team invitation code is for joining a team. [Register](/en/account/register) if the invited email has no account. Skip registration with a team token or subscription URL.

| What you received | How to connect |
| --- | --- |
| Team token | [Sign in with the token on your device](#sign-in). No website account or plan selection is needed. |
| Team subscription URL | [Import it in a third-party app](#import). Do not paste it into a sign-in field. |
| Invitation link or code | [Accept the invitation](#join) with your own website account, then [select the team](#switch) on each device. You do not need a personal plan. |

## Sign in with a team token {#sign-in}

Use the full team token from the owner. Skip personal token creation and plan selection. Follow the instructions for your device.

- **[oixFlow](/en/oixflow/connect#team-plan) and [FlClash for oixCloud](/en/flclash/connect#team-plan)** — Choose **Access Token** on the oixCloud sign-in page and paste your token.
- **[Apple TV](/en/oixflow/apple-tv#team-plan)** — Use the same Apple Account on both devices. **Sync replaces the proxies, subscriptions and policy groups on the TV.** You can restore the previous configuration when you turn sync off. Sign in with the team token on your iPhone or iPad, enable **Sync to Apple TV**, then turn on **iCloud Sync** on the TV.
- **oixCloud Helper** — On [macOS](/en/other/surge#team-plan), paste the token under **Overview → Sign in**. On [Linux / NAS](/en/other/helper-linux#team-plan), set `accessToken` in `config.json` and omit the member record number.
- **Routers** — Select **Use a token** on [oixClash OpenWrt](/en/other/oixclash-openwrt#team-plan) or enter the **登录令牌** on [Merlin](/en/other/oixclash-merlin-connect#team-plan). In [integrated OpenClash](/en/other/openclash-connect#team-plan), choose **Plugin Settings → oixCloud → Token Login**.

Wait for nodes to load, then [verify the connection](/en/start/verify-connection). If you lose the token, ask the owner to [reset it](/en/account/team#manage).

## Accept an invitation and join a team {#join}

1. Sign in to your own account and verify your email. If Team is missing from the menu, use **Services → Access Token → Manage team tokens, join a team or view team subscriptions**. You do not need a personal token. For an email invitation or a link restricted to an address, use that address.
2. Open the trusted invitation link. If the invitation is missing after sign-in, open [Team](https://oixcloud.com/user/team), expand **Join a team** and paste the full link or code into **Invitation link or code**.
3. The owner can see your usage on this team and manage your access, but cannot use your personal plan or balance. Verify the sender before selecting **Accept invitation**.
4. Under **Team subscription**, check the team name, member label and record number (`#`). This is not the seat number. If the invitation is invalid, check whether you already joined, then verify the email address, expiry and that you have the latest link.

<figure class="guide-figure">
  <a href="/illustrations/account-team-join-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Accept an invitation and find your subscription">
    <img src="/illustrations/account-team-join-en.svg?v=20261213-2" alt="Accept an invitation and find your subscription" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Before and after accepting · Links hidden</figcaption>
</figure>

## Switch between personal and team plans {#switch}

These steps apply only to website accounts. Joining does not replace your personal subscription or require a personal plan. Owners use their own plan entry. Invited members select their team separately on each device. **Do not leave the team just to switch back to personal use.**

| Client | Where to select a plan |
| --- | --- |
| oixFlow | **oixCloud → Connection plan** on [iPhone / iPad](/en/oixflow/connect#team-plan) or [Apple TV](/en/oixflow/apple-tv#team-plan) |
| FlClash for oixCloud | The plan list on the [oixCloud account page](/en/flclash/connect#team-plan) |
| oixCloud Helper | **Account** in the [macOS dashboard](/en/other/surge#team-plan) or [Linux / NAS (Docker)](/en/other/helper-linux#team-plan) |
| Routers | [oixClash OpenWrt](/en/other/oixclash-openwrt#team-plan) · [oixClash Merlin](/en/other/oixclash-merlin-connect#team-plan) or [OpenClash with account integration](/en/other/openclash-connect#team-plan) |

Disconnect before switching in oixFlow or FlClash for oixCloud. Wait for nodes to refresh, verify the selected plan and active profile, then connect. Personal node filters do not change team permissions. If no selector appears, check that your seat is active on the website and that your client version supports team plans.

## Import a team subscription in a third-party app {#import}

1. Token users should ask the owner for the appropriate team URL. With a website account, find your **Team subscription** on the [Team page](https://oixcloud.com/user/team), not the personal subscription URLs in the User Center.
2. Use the URL for Clash, Surge, Loon, Quantumult X or Shadowrocket. Add a separate remote subscription in the app, paste the team URL and save it under the team name.
3. Update and select the team profile or nodes. To switch back, select your original profile or nodes without deleting the team subscription.

Members can use only Edge / Home ISP and Fusion lines allowed by the plan and owner. Update the team’s Surge profile directly in [Surge Mac 6.4.3 or later](/en/other/surge-fusion#native-fusion) to get Fusion nodes that support AnyTLS. Compatible third-party apps on iPhone, iPad or Apple TV can also receive some Fusion nodes. Seats exclude CIA, IXP and GIA and do not inherit the owner's dedicated IP or personal relays.

## Check seat usage

**Members:** When signed in with a team token, distinguish shared pool totals from your seat usage in supported clients. Resetting the token preserves seat usage. With a website account, check your own usage under **Team subscription**. Today, this month and the last 7 days use the date reports arrived (UTC+8). A dash means no record, not zero usage.

If the shared pool runs out, ask the owner to check [traffic resets and plan changes](/en/account/renewal). If your subscription is unavailable or nodes are still missing after access returns, [troubleshoot team access](/en/help/troubleshooting#team-access).
