# Move to a new phone or computer {#change-device}

**Keep the old app and profile** until the new setup works. You can usually keep your plan. If the device is lost or credentials may be exposed, [revoke the affected sign-in](/en/account/client-sign-in#device-approval) first.

## Save what you need {#back-up}

- **Managed nodes only**. Note your email, plan and node filters. Check access to email and two-factor authentication. The website cannot show the full Access Token again.
- **Custom oixFlow settings**. Open **Settings → Configuration History → Encrypted Backup**, enable a full backup and [export it outside the app](/en/oixflow/sync#configuration-history). Keep the password separately. Sign-in state and managed nodes are excluded.
- **Local FlClash for oixCloud profiles**. Open **Tools → Backup and Restore**, create a [local backup](/en/flclash/backup), verify success and transfer it privately.
- **Third-party app**. Record the subscription source and export custom rules. If switching apps, get the matching format instead of importing another app’s backup.

<figure class="guide-figure">
  <a href="/illustrations/start-migration-en.svg" target="_blank" rel="noopener" aria-label="Back up the old device and verify the new one before revoking access">
    <img src="/illustrations/start-migration-en.svg" alt="Back up the old device and verify the new one before revoking access" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Connect the new device {#reconnect}

1. [Install a compatible client](/en/start/choose-client). Back up any existing settings first. When restoring to the same app, review differences in oixFlow or start with selective restore in FlClash for oixCloud. Check what will be replaced or deleted.
2. Sign in to the original account. Website team members must [select the team again](/en/account/team-member#switch). Use a team token directly, or ask the owner to reset a lost one. In third-party apps, [import the subscription again](/en/start/quick-start#import-subscription).
3. Check the active profile, nodes, rules and app selection. Allow system proxy or VPN access as prompted, then [verify a new request](/en/start/verify-connection).

## Retire the old device {#old-device}

**Revoking a shared sign-in invalidates it on every device using it.** Check [signed-in clients](/en/account/client-sign-in#signed-in-clients) and revoke only a record used exclusively by the old device. If they share a personal Access Token, move the new device and active scripts to separate credentials before revoking it. Creating a new token leaves old tokens valid.

**Can the old device still connect?** A downloaded profile may still work. If you have the device, try refreshing nodes without signing in again. A working connection alone can’t confirm that the sign-in is still valid.

If the device holds a personal subscription URL, check which other devices use it before replacing it. To invalidate downloaded profiles too, [reset account connection credentials](/en/account/security#match-the-response-to-the-leak). **Every device sharing those credentials must then refresh its profile.** You can skip the reset for a routine move.
