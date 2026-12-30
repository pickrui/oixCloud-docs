# Sign in to a client and sign out devices {#client-sign-in}

<span id="登录、退出与访问令牌"></span>

## Sign-in, sign-out, and Access Tokens

With a [team token](/en/account/team-member#sign-in), choose **Access Token** in a supported client. No plan selection is needed. Ask the owner to reset a lost or exposed token. It is not managed in your personal account.

Website account credentials appear in two sections of [Access Token Management](https://oixcloud.com/user/token):

| Section | What it lists | Expiry |
| --- | --- | --- |
| Access Tokens | Tokens you create. Paste one into a client to sign in, or use it with third-party clients and scripts. Devices signed in with a token are listed under it | Follows the validity you chose |
| Signed-in clients | Email/password, Google or historical Apple sign-ins. Each row represents one sign-in credential. Ending it signs out every device that uses it | No fixed expiry. Sign-ins unused for 60 days are removed automatically |

A successful background sync counts as use. If several devices share a sign-in, activity on any of them keeps that sign-in active. [Dedicated client subscriptions](/en/account/subscriptions#unlinked-clients) have a separate timer. After 60 consecutive days without a linked sign-in or valid Access Token, the subscription is collapsed. After 180 days, it is deleted along with its filters.

Signing out in a client clears its local sign-in state. The credential stays valid on the server. If iCloud account sync or Apple TV sync is enabled, the sign-in state on other devices may also change. To revoke the credential, find the corresponding sign-in or Access Token on the website.

## Sign in to a custom client {#first-client-login}

Choose a method offered on your device:

- Email and password.
- **Sign in with Google**, if the client offers it. See [Sign in to a client with Google](#google-client-login).
- [Create a personal Access Token](/en/account/access-tokens#manual-token) or use your existing [team token](/en/account/team-member#sign-in) directly. Paste the full token in **Access Token**. Subscription URLs do not work here.

With a team token, wait for nodes to load without choosing a plan. With a personal account, select a plan and wait for managed nodes to load. Invited members [select their team on each device](/en/account/team-member#switch) using their own login, not the owner’s. On a new device, sign in again or paste your saved Access Token. You cannot copy a client sign-in credential from the website.

Maintained versions of oixFlow for iPhone/iPad, FlClash for oixCloud, macOS Helper, OpenClash with account integration and oixClash for Merlin offer Google sign-in. Apple TV [receives the account from an iPhone or iPad](/en/oixflow/apple-tv#approval). Linux Helper reads credentials from its [configuration file](/en/other/helper-linux).

## What to do about a “New device signed in” alert {#device-approval}

Once a client signs in, the device can load nodes immediately without website approval. If two-step verification is enabled, the website asks for an authenticator code at password sign-in and for some account actions.

The **New device signed in** alert arrives by email and, if linked, Telegram. It names the client, device fingerprint and time. If you do not recognize the device, follow the link in the alert to open the matching entry.

- For email/password, Google or a previous Apple sign-in, select **Sign out** under **Signed-in clients**. Check which devices share the sign-in before confirming.
- For an Access Token, delete the matching token under **Access Tokens**, or [regenerate it](/en/account/access-tokens#refresh-client-token) and update the devices and scripts you still use.

If you suspect your account password was exposed, [change your password](/en/account/security#change-password). This signs out all clients and deletes all Access Tokens.

The former device approval page and the Telegram bot's `/device` command have been removed; old links open **Signed-in clients**. Apple TV still signs in through **Sync to Apple TV** on the iPhone and no longer needs the iPhone to approve it. See [Apple TV sign-in](/en/oixflow/apple-tv#approval).

## Signed-in clients {#signed-in-clients}

Open [Access Token Management → Signed-in clients](https://oixcloud.com/user/token#devices). Sign-ins are grouped by client. Each row shows the device name, sign-in date and, when available, the last use. Devices with separate sign-ins can be signed out individually.

- For example, when oixFlow syncs an iPhone sign-in to Apple TV, the devices share a sign-in credential. Once Apple TV uses it, the iPhone entry shows **Also used by Apple TV**.
- A credential shared by older versions of the same client appears as **Signed in before this update**. Each device gets its own entry after signing in separately with a current client. Devices running OpenClash 0.48.014 or earlier need a plugin update first.
- Devices that use an Access Token are listed under that token in **Access Tokens**.

<figure class="guide-figure">
  <a href="/illustrations/account-tokens-en.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="Check whether ending an iPhone sign-in will also sign out Apple TV">
    <img src="/illustrations/account-tokens-en.svg?v=mobile-1" alt="Check whether ending an iPhone sign-in will also sign out Apple TV" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

**End a sign-in**

1. Find the sign-in under its client using the device name and last use.
2. Select **Sign out** on that row and check the devices listed in the confirmation. Confirming immediately revokes the credential and signs out every device that uses it.
3. Sign in again on the devices you still use. For Apple TV, [sync the account](/en/oixflow/apple-tv#approval) from the iPhone or iPad after signing in again.
4. Check **Subscription Configuration**. If the same client still has another sign-in, the new sign-in inherits its settings. After all sign-ins end, the client reconnects to its dedicated subscription if one exists, or to your main subscription otherwise. If you previously selected a different URL, select it again as needed. A manual Access Token uses [its bound URL](/en/account/subscriptions).

To sign out every device at once, [change your password](/en/account/security#change-password).

## Sign in with Apple on older oixFlow builds {#apple-client-login}

Current versions of oixFlow no longer offer **Sign in with Apple**. Even if an older build shows the button, use another method for the same account. Keep a device signed in and [verify your original email and plan](/en/account/recovery#apple) before updating or renewing. Historical sign-in records still help identify and sign out devices.

## Sign in to a client with Google {#google-client-login}

1. Select **Sign in with Google** in the client, then continue in the system authentication window or browser.
2. Choose the Google account matching the email of your existing oixCloud account. If prompted, verify the email on your oixCloud account first. This entry signs in existing accounts; it does not register new ones.
3. After verification, return to the client that started sign-in. On a phone, tap **Return to App** if offered. For a router, open the plugin at its LAN address, allow the pop-up and keep the original tab open. For macOS Helper, complete verification in a browser on the same Mac.
4. Wait for account information and managed nodes before connecting. If the flow expires or return verification fails, start again from the client instead of reopening an old completion page.

Both the website and client must support Google sign-in. Otherwise use email and password or an Access Token. Never enter your Google password in oixCloud. After Google registration, use **Set sign-in password** in the welcome email within 30 minutes. You can still sign in with Google after it expires. Check [initial setup and reset effects](/en/account/recovery#choose) before requesting a reset.

### Google sign-in troubleshooting {#google-troubleshooting}

| Symptom | Next step |
| --- | --- |
| No button in the client | Check the installed version and release channel. Both client and website must support the flow; maintained source does not establish availability in your stable build |
| Browser does not return | On a phone, tap **Return to App** if offered. For a router, allow pop-ups and return to the original plugin tab. For Helper, return to the Mac that started sign-in. Restart an expired flow from the client. |
| Email not registered | Choose the Google account matching your existing oixCloud email, or register on the website first |
| Signed in but no nodes | Wait for the managed profile, then check the plan, node filter and sync result |

Do not sign out other devices or regenerate Access Tokens to diagnose a browser return. Neither helps Google sign-in; they only make the affected devices sign in again.
