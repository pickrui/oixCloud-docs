# Apple Watch, Control Center and widgets

Open oixFlow on iPhone, add a profile, [allow VPN access](/en/oixflow/connect) and test a connection. When self-signing, keep the corresponding components and match each to [its own ID and provisioning profile](/en/oixflow/connect#bundle-id). Missing components will not appear in system controls.

## Control the paired iPhone {#watch}

1. Use a paired Apple Watch with watchOS 11 or later. If oixFlow is missing, open **Watch → My Watch** on iPhone. Check [Available Apps](https://support.apple.com/en-us/109023) and tap **Install** if oixFlow is listed.
2. Open oixFlow on the watch and wait for **Syncing with iPhone** to finish. Tap the configuration name below the switch and choose a node or chain in **Configurations**. Choosing the current member of a group pins that node.
3. Tap the power button and verify the VPN and selection on the paired iPhone. The watch controls that phone’s connection. Use the phone for a truncated list. If sync fails, open the iPhone app and tap **Retry** on the watch.

## Add Control Center buttons {#controls}

Open Control Center on iPhone or iPad, tap **+ → Add a Control** at the top left and search for oixFlow. Unlock if prompted.

<figure class="guide-figure">
  <a href="/illustrations/oixflow-controls-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Choose between the VPN switch and the two mode controls">
    <img src="/illustrations/oixflow-controls-en.svg?v=20261223-4" alt="Choose between the VPN switch and the two mode controls" width="1120" height="1120" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

| Control | On | Off |
| --- | --- | --- |
| Toggle oixFlow | Connect | Disconnect |
| Switch Mode | Global | Rule |
| Direct Mode | Direct | Rule, even if previously Global |

When gateway detection forces Direct, check the network status in the app first. You cannot switch straight back to Rule or Global. Test a new connection after changing modes.

## Check status on the Home Screen {#widget}

Touch and hold an empty area, tap **Edit → Add Widget** and choose the small or medium **Connection Status** widget for oixFlow. Tap play or stop to control the connection. If the widget says **Stale**, check the current state in the app.

[Apple Control Center guide](https://support.apple.com/en-us/guide/iphone/iph59095ec58/ios) · [Add widgets](https://support.apple.com/en-us/118610)
