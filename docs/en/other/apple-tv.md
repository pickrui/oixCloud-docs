# Third-party apps on Apple TV

Choose one of the third-party apps on Apple TV and test its profile on iPhone or iPad first. **Save your current configuration before deployment or sync to avoid overwriting TV settings.** Use a [team subscription](/en/account/team-member#import) for a team seat. For oixFlow, use its [Apple TV guide](/en/oixflow/apple-tv).

## Surge tvOS 6 {#surge}

1. Match the main Apple TV account to the iCloud account on the phone or tablet. [Import the full profile](/en/other/surge-ios#import) in Surge iOS 6 and test it there.
2. On the mobile device, open **More → Surge tvOS** and follow the deployment wizard for the target Apple TV. After profile changes or a **Redeploy Required** prompt, update Surge on the phone and deploy again.
3. Start Surge on TV. Check **External Resources** at the bottom before selecting and testing a node in **Policy Groups**. **A failed initial resource load may fall back to DIRECT.** For empty groups or an unexpected exit, check **More → Logs** and recheck resources. [Surge guide](https://kb.nssurge.com/surge-knowledge-base/guidelines/tvos)

<figure class="guide-figure">
  <a href="/illustrations/start-tv-clients-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Match the phone profile to the TV client">
    <img src="/illustrations/start-tv-clients-en.svg?v=20261223-4" alt="Match the phone profile to the TV client" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Stash {#stash}

Follow the [Stash guide](/en/other/stash#import) to download and select **Clash / Stash → Full Profile** on the phone. Use the same iCloud account and allow Stash to sync on both devices. When the profile appears on TV, verify its name, select it and start. If missing, check the account, sync permissions and active phone profile. [Stash profile sync](https://stash.wiki/index)

## Quantumult X {#quantumult}

Back up the current phone profile first. [Download a full profile](/en/other/quantumult-x#import) on the phone and save it to your own iCloud Drive. In the windmill menu, go to **Other Settings → Resources → Apple TV** and select the cloud profile to share. Load it in the TV app with the same iCloud account and check policy groups and node resources. Files stored only on the phone are not shared automatically. [Sharing instructions](https://doc.repcz.link/quantumultx/other-set/)

On the TV, select an available node, start Quantumult X and [verify the TV connection](#verify).

## Verify the TV connection {#verify}

Allow the VPN if prompted, reopen the target app on TV and check the node and new requests. A connected phone does not confirm TV connectivity. Some Fusion nodes require compatible versions and specific DNS. If using only a node list, check [DNS requirements by client](/en/account/fusion-dns#fusion-dns). Keep profiles and QR codes off public websites.
