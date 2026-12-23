---
description: Generate team tokens for account-free access, invite website accounts, manage seats and check shared data usage.
---

# Team plan management

**Joining as a member?** Use the table below. You do not need to buy a personal plan. A team invitation code is for joining a team. [Register](/en/account/register) if the invited email has no account. Skip registration with a team token or subscription URL.

Owners connect with the account that purchased the plan and assign seats under **Services → [Team](https://oixcloud.com/user/team)**. **Never give members the owner's password, personal Access Token or personal subscription URL.**

| What you received | How to connect |
| --- | --- |
| Team token | [Sign in with Access Token](#token) in a supported client. No website account or plan selection is needed. |
| Team subscription URL | [Import it in a third-party app](#import). Do not paste it into a sign-in field. |
| Invitation link or code | [Accept the invitation](#join) with your own website account, then [select the team](#switch) on each device. You do not need a personal plan. |

## Add members and assign team seats {#invite}

Check the seat count in the Plan Store before buying, then refer to your current order and the Team page. **The owner counts as one seat.** If **Add member** is missing, check available seats. Paused members, unexpired invitations and seats on cooldown all count as occupied.

### Generate a team token (default) {#token}

1. Verify the owner’s account email first. Under **Members and invitations → Add member**, enter a recognizable label. Set the speed limit in Mbps or enter `0` to use the plan speed. It cannot exceed the plan limit and does not set a data quota.
2. Select at least one option under **Allowed lines**. If members also use third-party apps that do not support Fusion, keep **Edge / Home ISP** selected rather than allowing only Fusion.
3. Select **Generate team token**. **The full token and URLs appear only when generated or reset.** Copy the token or expand **Subscription links for third-party apps** and copy the appropriate URL. Send it privately to the intended member. Each token occupies one seat and must not be shared between people.
4. The member signs in with **Access Token** in a supported client and waits for nodes to load. The token connects directly to that seat and allows usage checks, not account management or plan switching. If lost, ask the owner to [reset the token](#manage).

<figure class="guide-figure">
  <a href="/illustrations/account-team-invite-en.svg?v=20261214" target="_blank" rel="noopener" aria-label="Add a member and generate a team token">
    <img src="/illustrations/account-team-invite-en.svg?v=20261214" alt="Add a member and generate a team token" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

### Invite a member with a website account {#account-invite}

Use this option for members who need to switch between personal and team plans. Both parties must verify their email addresses. Under **Add member**, expand **Invite a website account instead** and fill in the member-visible label, speed limit and allowed lines in that form. **Do not generate a token first.** A team name helps distinguish teams. Email domain verification by TXT record is optional.

Each invitation reserves a seat and can be claimed once within 7 days. Once claimed and authorized, the seat changes from **Invited** to **Active**.

| Method | Steps |
| --- | --- |
| Share a link privately | Leave the email field blank or specify one address. Select **Create invitation link** and copy it before leaving. It appears only once. Send an unrestricted link only to the intended recipient. |
| Send email | Enter one address per line, up to the number of available seats or 30 distinct addresses, whichever is lower. Select **Email invitations** and confirm. A batch uses the same lines and speed limit, with seat numbers appended to the labels. |

If the email is missing, check the recipient address and spam folder. **Resending invalidates the old link.** Select **Resend by email** to send a fresh 7-day link to the original address. For an incorrect address or lost manual link, select **Cancel invitation** and invite again. Canceling an unclaimed invitation releases the seat immediately.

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
| Routers | [oixClash OpenWrt](/en/other/oixclash-openwrt#team-plan) · [oixClash Merlin](/en/other/oixclash-merlin#team-plan) or [OpenClash with account integration](/en/other/openclash#team-plan) |

Disconnect before switching in oixFlow or FlClash for oixCloud. Wait for nodes to refresh, verify the selected plan and active profile, then connect. Personal node filters do not change team permissions. If no selector appears, check that your seat is active on the website and that your client version supports team plans.

### Import a team subscription in a third-party app {#import}

1. Token users should ask the owner for the appropriate team URL. With a website account, find your **Team subscription** on the [Team page](https://oixcloud.com/user/team), not the personal subscription URLs in the User Center.
2. Use the URL for Clash, Surge, Loon, Quantumult X or Shadowrocket. Add a separate remote subscription in the app, paste the team URL and save it under the team name.
3. Update and select the team profile or nodes. To switch back, select your original profile or nodes without deleting the team subscription.

Members can use only Edge / Home ISP and Fusion lines allowed by the plan and owner. Update the team’s Surge profile directly in [Surge Mac 6.4.3 or later](/en/other/surge#native-fusion) to get Fusion nodes that support AnyTLS. Compatible third-party apps on iPhone, iPad or Apple TV can also receive some Fusion nodes. Seats exclude CIA, IXP and GIA and do not inherit the owner's dedicated IP or personal relays.

## Pause, resume or remove a member {#manage}

In **Members and invitations**, search by label, seat number or record number. Enter just the digits when searching by number. Expand the member, edit the label, lines or speed limit and select **Save settings**. Ask the member to refresh nodes.

**Check the member before resetting credentials or removing anyone.** In the examples, `#4` in the roster is a seat number, while `#42` under **Team subscription** is a record number. Expand the member to verify the record number. Token-only seats are marked **Team token**.

<figure class="guide-figure">
  <a href="/illustrations/account-team-members-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Manage a member’s access">
    <img src="/illustrations/account-team-members-en.svg?v=20261213-2" alt="Manage a member’s access" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

| Goal | Effect and action |
| --- | --- |
| Temporarily disable access | **Pause** keeps the seat. Select **Resume** to restore access. Bulk actions only affect selected eligible members on the current page. |
| Lost or exposed team token or associated URL | **Both the old token and URLs expire. Usage is retained.** Verify the label and seat number, select **Reset token** and privately send the replacement. Have the member sign in or import again. Old node credentials stop working after nodes refresh. |
| Leaked team URL for a website account | **The member's old subscription and credentials will stop working.** Select **Reset credentials** and have them fetch a new team profile or reimport it in third-party apps. Pausing or resetting takes effect when nodes update and may not disconnect existing sessions immediately. |
| Revoke access or leave | **The old token and subscription stop working, used data is not refunded, the seat enters cooldown and rejoining requires a new seat assignment.** Owners select **Remove**. Website account members can select **Leave team** under **Team subscription**. Check the cooldown before confirming and the availability time under **Seats on cooldown** (UTC+8). |

If the owner's plan expires, ends or changes to a personal plan, access can stop without removing members. For **Outside seat limit** after a downgrade, ask the owner to check the active plan and seat range instead of leaving and rejoining.

### Move seats without removing members {#seats}

**Check seat numbers before moving to a smaller plan, not just the member count.** When going from 30 seats to 15, a member in seat 16 loses access even if only 12 seats are occupied. Review members and pending invitations while the current plan is active.

<figure class="guide-figure">
  <a href="/illustrations/account-team-seats-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Reassign a seat before changing plans">
    <img src="/illustrations/account-team-seats-en.svg?v=20261213-2" alt="Reassign a seat before changing plans" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

1. If **Reassign seats** is available, expand it, use **Select member** to choose the member who needs access and choose a **Destination seat** within the new limit.
2. **If the destination is occupied by a member, the two members swap seats.** Check both numbers before selecting **Reassign seats** and confirming. This does not change subscription URLs, reset usage or resume paused members.
3. Refresh [Plan Management](https://oixcloud.com/user/bought) and check the next plan and affected seats before [switching](/en/account/plan-changes#manual-activation). If you receive a warning about losing access, also check the pending plan order, renewal target and balance.

Members already outside the limit can only move to a free seat. They cannot replace a member, a pending invitation or a seat on cooldown. If there is no free seat, review unused invitations first. Removing an existing member does not free the seat immediately.

## Check shared data usage and the activity log {#usage}

<figure class="guide-figure">
  <a href="/illustrations/account-team-overview-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Review team seats and shared data">
    <img src="/illustrations/account-team-overview-en.svg?v=20261223-4" alt="Review team seats and shared data" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

- **Owners:** Check team usage for this period. **Top 5 current members by usage** ranks active seats for this period. Member totals also include those who left. Owner usage is estimated by subtracting member usage from the shared total. Account deletions may inflate this estimate. A dash means no estimate is available. Member usage is counted once. Owners receive alerts at 80%, 90% and 100%. Crossing several thresholds at once triggers only the highest alert.
- **Members:** When signed in with a team token, distinguish shared pool totals from your seat usage in supported clients. Resetting the token preserves seat usage. With a website account, check your own usage under **Team subscription**. Today, this month and the last 7 days use the date reports arrived (UTC+8). A dash means no record, not zero usage.
- **Reconciling totals:** **Shared data · last 7 days** is a sampled trend, not a bill. Owners can select **Export filtered CSV** for all matching rows. Keep the file private: it includes member labels and usage in bytes. **Activity log** covers membership changes over the last 90 days.

If the shared pool runs out, ask the owner to check [traffic resets and plan changes](/en/account/renewal). If your subscription is unavailable or nodes are still missing after access returns, [troubleshoot team access](/en/help/troubleshooting#team-access).
