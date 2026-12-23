# Recover your account and sign in again

On a device that still works, check your account email, plan and expiry. **Keep that session open and check that you can receive email at that address.** A new account will not inherit your plan.

## Choose the right password action {#choose}

| Situation | Action and consequences |
| --- | --- |
| First password after Google registration | Use **Set sign-in password** in the welcome email within 30 minutes. Sign back in to the website. Client sessions, subscriptions and security settings stay intact. Google sign-in still works after the link expires. |
| You know your password | [Change it in Account Settings](/en/account/security#change-password). This revokes all client sign-ins and Access Tokens, clears passkeys and replaces the main subscription URL, including its settings and filters. Two-step verification stays on if enabled. |
| Forgotten password or lost authenticator | Email reset has the same effects as a change and also disables two-step verification. If you have a passkey, try signing in with it to check the account first. |

Other personal subscription URLs normally stay valid for a verified email address. **Claiming a previously unverified address through reset** also revokes all personal subscriptions, replaces node credentials and disconnects Telegram and historical Apple links.

<figure class="guide-figure">
  <a href="/illustrations/account-recovery-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Request a reset link for the original account">
    <img src="/illustrations/account-recovery-en.svg?v=20261223-4" alt="Request a reset link for the original account" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Reset by email {#reset}

1. Record your main subscription filters and devices to reconnect. Open [Forgot password](https://oixcloud.com/password/reset) or select **Forgot your current password?** under [Password](https://oixcloud.com/user/edit#settings-password).
2. Enter the original email and select **Send reset email**. Complete verification if prompted. Check your inbox and spam. Open the single-use link within 30 minutes. If it expires, select **Send a new reset email**.
3. Enter your new password twice. Review the effects above before selecting **Reset Password**. Keep the message and link private.
4. Sign in to the website and check your plan. Set up [two-step verification and passkeys](/en/account/security#passkey) again. Sign in to clients, [create new Access Tokens](/en/account/access-tokens#manual-token) as needed, replace the main subscription URL and reapply filters. Refresh and verify nodes and exits.

## Previously used only Apple sign-in {#apple}

Keep the old app installed and signed in. Check the original email and, if you used Hide My Email, verify forwarding from the relay address. Use the original account email and password or a valid Access Token for that account in the client. Recover mailbox access first if you cannot receive messages. If the website is still accessible, submit non-sensitive details in a [support ticket](/en/help/support).
