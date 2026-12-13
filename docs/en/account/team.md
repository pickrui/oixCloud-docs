---
description: Invite members, accept a team seat, switch between plans, manage access and check shared data usage.
---

# Team plan management

Everyone signs in with their own account. **Owners** connect with the account that purchased the plan and manage seats on the website. **Invited members** accept an invitation and select the team on each device. Never share the owner's login, an Access Token or a subscription URL.

- **Owners:** Go to **Services → [Team](https://oixcloud.com/user/team)** to check available seats and [invite members](#invite).
- **Members:** If Team is missing from the menu, use **Services → Access Token → [Join a team or view team subscriptions](https://oixcloud.com/user/team)**. You do not need to create a token. [Accept your invitation](#join) or [switch plans](#switch) if you already joined.

## Invite members and assign seats {#invite}

Check the seat count in the Plan Store before buying, then refer to your order and the Team page. **The owner counts as one seat.** For example, a Team plan showing 15 seats allows up to 14 invitees, and an Enterprise plan showing 30 allows up to 29. Paused members, unexpired invitations and seats on cooldown all count as occupied.

1. Both parties must verify their account email addresses. Owners can set a **Team name** to help members distinguish teams. Verifying the email domain with a TXT record is optional and does not affect invitations or joining.
2. Expand **Invite a member** on the Team page. Enter a label the member can see. The speed limit is in Mbps. Set it to `0` to use the plan speed. It cannot exceed the plan limit and does not set a data quota.
3. Select at least one option under **Allowed lines**. For members using third-party clients on Android, computers or routers, keep **Edge / Home ISP** selected rather than allowing only Fusion.
4. Choose one method below. Each invitation reserves a seat and **can be claimed once within 7 days**. Once claimed, an authorized seat changes from **Invited** to **Active**. For any other status, [check team access](/en/help/troubleshooting#team-access).

<figure class="guide-figure">
  <a href="/illustrations/account-team-invite-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Invite a member and choose lines">
    <img src="/illustrations/account-team-invite-en.svg?v=20261213-2" alt="Invite a member and choose lines" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

| Method | Steps |
| --- | --- |
| Share a link privately | Leave the email field blank or specify one address. Select **Create invitation link** and copy it before leaving. It appears only once. Send an unrestricted link only to the intended recipient. |
| Send email | Enter one address per line, up to 30 distinct addresses. Check seat availability, then select **Email invitations** and confirm. A batch uses the same lines and speed limit, with seat numbers appended to the labels. |

If the email is missing, check the recipient address and spam folder. **Resending invalidates the old link.** Select **Resend by email** to send a fresh 7-day link to the original address. For an incorrect address or lost manual link, select **Cancel invitation** and invite again. Canceling an unclaimed invitation releases the seat immediately.

## Accept an invitation and join a team {#join}

1. Sign in to your own account and verify your email. For an email invitation or a link restricted to an address, use that address.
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

Joining does not replace your personal subscription or require a personal plan. Owners use their own plan entry. Invited members select their team separately on each device. **Do not leave the team just to switch back to personal use.**

| Client | Where to select a plan |
| --- | --- |
| oixFlow | **oixCloud → Connection plan** on [iPhone / iPad](/en/oixflow/connect#team-plan) or [Apple TV](/en/oixflow/apple-tv#team-plan) |
| FlClash for oixCloud | The plan list on the [oixCloud account page](/en/flclash/connect#team-plan) |
| oixCloud Helper | **Account** in the [macOS dashboard](/en/other/surge#team-plan) or [Linux / NAS (Docker)](/en/other/helper-linux#team-plan) |
| Routers | [oixClash on OpenWrt or Merlin](/en/other/oixclash#team-plan) or [OpenClash with account integration](/en/other/openclash#team-plan) |

Disconnect before switching in oixFlow or FlClash for oixCloud. Wait for nodes to refresh, verify the selected plan and active profile, then connect. Personal node filters do not change team permissions. If no selector appears, check that your seat is active on the website and that your client version supports team plans.

### Import a team subscription in a third-party app {#import}

1. Find your **Team subscription** on the [Team page](https://oixcloud.com/user/team), not the personal subscription URLs in the User Center.
2. Copy the URL for Clash, Surge, Loon, Quantumult X or Shadowrocket. Add a separate remote subscription in the app, paste the team URL and save it under the team name.
3. Update and select the team profile or nodes. To switch back, select your original profile or nodes without deleting the team subscription.

Members can use only Edge / Home ISP and Fusion lines allowed by the plan and owner. Only compatible third-party apps on iPhone, iPad or Apple TV can receive Fusion entries. Seats exclude CIA, IXP and GIA and do not inherit the owner's dedicated IP or personal relays.

## Pause, resume or remove a member {#manage}

In **Members and invitations**, search by label, seat number or record number. Enter just the digits when searching by number. Expand the member, edit the label, lines or speed limit and select **Save settings**. Ask the member to refresh nodes.

**Check the member before resetting credentials or removing anyone.** In the examples, `#4` in the roster is a seat number, while `#42` under **Team subscription** is a record number. If several results match, select **Export filtered CSV** and compare the record number, seat number and label.

<figure class="guide-figure">
  <a href="/illustrations/account-team-members-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Manage a member’s access">
    <img src="/illustrations/account-team-members-en.svg?v=20261213-2" alt="Manage a member’s access" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

| Goal | Effect and action |
| --- | --- |
| Temporarily disable access | **Pause** keeps the seat. Select **Resume** to restore access. Bulk actions only affect selected eligible members on the current page. |
| Respond to a leaked team URL | **The member's old subscription and credentials will stop working.** Select **Reset credentials** and have them fetch a new team profile or reimport it in third-party apps. Pausing or resetting takes effect when nodes update and may not disconnect existing sessions immediately. |
| Revoke access or leave | **The old subscription stops working, used data is not refunded, the seat enters cooldown and rejoining requires a new invitation.** Owners select **Remove**. Members select **Leave team** under **Team subscription**. Check the cooldown before confirming and the availability time under **Seats on cooldown** (UTC+8). |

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
  <a href="/illustrations/account-team-overview-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Review team seats and shared data">
    <img src="/illustrations/account-team-overview-en.svg?v=20261213-2" alt="Review team seats and shared data" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface illustration · Fictional data</figcaption>
</figure>

- **Owners:** Check **Team usage this period** and **Top 5 members this period**. The pool includes the owner's usage. Member totals are neither extra charges nor individual quotas. The owner receives alerts at 80%, 90% and 100%. Crossing several thresholds at once triggers only the highest alert.
- **Members:** Check your own usage under **Team subscription**. Today, this month and the last 7 days use the date reports arrived (UTC+8). A dash means no record, not zero usage.
- **Reconciling totals:** **Shared data · last 7 days** is a sampled trend, not a bill. Owners can select **Export filtered CSV** for all matching rows. Keep the file private: it includes member labels and usage in bytes. **Activity log** covers membership changes over the last 90 days.

If the shared pool runs out, ask the owner to check [traffic resets and plan changes](/en/account/renewal). If your subscription is unavailable or nodes are still missing after access returns, [troubleshoot team access](/en/help/troubleshooting#team-access).
