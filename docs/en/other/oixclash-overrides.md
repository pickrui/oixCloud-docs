---
description: Add local and remote oixClash overrides on OpenWrt and Merlin, set rules, DNS and hosts, and transfer snapshots.
---

# oixClash override modules {#overrides}

In **Rule** mode, use a module to keep office domains on a direct route even when you switch plans or subscriptions. Personal accounts, teams and independent subscriptions share these settings on this router. To change just one profile, use [local priority rules](/en/other/oixclash-subscriptions#local-rules). For IPs or ports alone, see [destination bypass](/en/other/oixclash-bypass).

[Update the plugin and matching core](/en/other/oixclash#updates) and hard-refresh the admin page. Local modules require v0.0.56 or later, public HTTPS modules v0.0.58, and LAN HTTP sources and bypass list subscriptions v0.0.64.

## Add a local module {#rules}

- **OpenWrt** — Go to **Services → oixClash → Overrides** and find **Local override modules**.
- **Merlin** — Open **软件中心 → oixClash → 高级设置 · 代理、DNS 与规则 → 覆写与绕过** (Software Center → oixClash → Advanced settings → Overrides and exclusions). Select **展开覆写模块** (Expand override modules).

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-module-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Add a module, enter a domain rule and enable it on OpenWrt">
    <img src="/illustrations/oixclash-openwrt-module-en.svg?v=20261223-2" alt="Add a module, enter a domain rule and enable it on OpenWrt" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. Select **Add module**, name it `Office` and paste this example into **Module content**. Replace `office.example` with your domain. You can also import a single OpenClash text module after checking its fields against the supported list below.

   ```yaml
   +rules:
     - DOMAIN-SUFFIX,office.example,DIRECT
   ```

2. Check **Enable module** on OpenWrt or **启用** on Merlin. Use **Move up** (上移) and **Move down** (下移) to set the order. **Save & apply** (保存并应用) **also commits device and network drafts**. Review those changes before saving.
3. In **Rule** mode, open new connections to the domain and a subdomain from a managed device. Confirm `DIRECT` in [Live connections](/en/other/oixclash#connections). Test an unrelated site to check that its route is unchanged.
4. To undo the change, disable the module and save. To delete it permanently, keep a copy first, then select **Remove module** (移除 on Merlin) and apply.

The core checks modules from top to bottom and evaluates each module’s `+rules` in order. The first match wins. Unmatched requests continue to [account rules](/en/other/oixclash-rules) or [independent subscription rules](/en/other/oixclash-subscriptions#local-rules). If a destination is missing from Live connections, check [mainland China and custom IP bypass](/en/other/oixclash-bypass#mainland). Bypassed connections never reach the core.

Use up to 256 rules. Supported types are `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `IP-CIDR`, `IP-CIDR6`, `SRC-IP-CIDR`, `DST-PORT` and `SRC-PORT`. Specify a single number for each port. Targets are `DIRECT`, `REJECT` and `Proxy`.

## Override DNS and hosts {#dns}

Keep only the fields you need. Indent with two spaces and replace the example domains, resolver and printer address. You can append this block to the first example with `dns` and `hosts` starting in the first column.

```yaml
dns:
  fake-ip-filter+:
    - '+.office.example'
  nameserver-policy+:
    '+.office.example':
      - 192.168.1.53#DIRECT
hosts:
  printer.office.example: 192.168.1.30
```

| Goal | Field and check |
| --- | --- |
| Return real IPs for office domains | Add names with `fake-ip-filter+`. In Fake-IP mode, resolve them again and check for addresses outside the Fake-IP pool. A real IP may match the [mainland China list](/en/other/oixclash-bypass#mainland) or a custom bypass entry. |
| Resolve internal names through office DNS | `nameserver-policy+` accepts a reachable IPv4 resolver or an HTTPS URL with a path. Optional `#DIRECT`, `#Proxy` and `#RULES` control the DNS request route. Test an internal name absent from hosts. |
| Pin the printer address | Map each exact hostname to one IP under `hosts`. Query the router’s DNS for the sample printer name and expect `192.168.1.30`. |

Avoid duplicate names within each mapping type. Plain YAML needs no `[YAML]` header. Include it when also using `[General]` [bypass entries](/en/other/oixclash-bypass#ports). Only the fields described here are supported. Full configurations, scripts and variables cannot be imported. For `#2:5`, check line 5 of module 2 or temporarily disable that module.

## Subscribe to remote overrides {#remote}

Remote changes can affect routing and DNS. Check the source and raw file first. Use the module format above. [Bypass list subscriptions](/en/other/oixclash-bypass#list) accept addresses only. [Remote rule sets for independent profiles](/en/other/oixclash-subscriptions#remote-rules) take match conditions only.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-feed-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Set the raw URL and update interval for a remote module on OpenWrt">
    <img src="/illustrations/oixclash-openwrt-feed-en.svg?v=20261223-2" alt="Set the raw URL and update interval for a remote module on OpenWrt" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. Under **Local override modules**, select **Add remote module** (新增远程订阅). Enter a name and a public raw HTTPS URL. On GitHub use **Raw** on the file page. Use a branch link to follow updates. A commit link stays fixed. Repository pages and sign-in pages will fail.
2. The interval defaults to 1440 minutes. Enter an integer from 15 to 10080, or `0` for manual updates only. Enable the module, review other drafts and select **Save & apply**. First activation, reactivation and changing an enabled source URL trigger download and validation.
3. Select **Update now** (立即更新) on a saved, enabled subscription. Check the result and test a new connection. Scheduled checks require a running service. OpenWrt checks every 15 minutes and Merlin every 5 minutes for due updates. After a restart the router uses the cache first. Disabled modules do not download.

### Use a LAN HTTP source {#lan}

**Plain HTTP content can be read or modified in transit.** Use only anonymously readable files on a trusted LAN. Enable **Trust this LAN HTTP source** (信任内网 HTTP 来源) for that module or list, re-enter the address and confirm when saving. Replace `http://192.168.50.7:3000/team/list.txt` with your file URL.

Use another device’s fixed private IPv4 on a directly connected subnet. Hostnames, the router’s own address, credentials, query parameters and redirects are unsupported. LAN downloads always go direct. Re-enter the URL after switching source types.

### Troubleshoot updates {#refresh}

- If **Update now** is unavailable, review pending device, network and override changes. Save and apply the intended changes, then retry.
- Public HTTPS tries direct first. From v0.0.63, DNS failure, Fake-IP-only results, connection failure or timeout can trigger one retry through the current `Proxy` node. There is no proxy retry if the service is stopped, OpenWrt is in Direct mode, the local update proxy is unavailable or the policy resolves to direct.
- HTTP errors, certificate failures, invalid content and size errors do not trigger a route change. Check that you can access the raw file.
- From v0.0.66, each remote file can be up to 64 KiB. **Local modules, remote modules and bypass subscriptions share a limit of 16 entries.** Their combined JSON, including names, switches, URLs and cached content, must also fit within 64 KiB. A file that fits on its own can still exceed the combined limit.
- [Bypass destinations](/en/other/oixclash-bypass#large-lists) allow up to 1024 entries. The limit for `+rules` remains 256 routing rules.
- A failed download or validation keeps the last valid content. Unchanged content skips a restart. Changes apply automatically after combined validation. If restart fails, the router attempts to restore the previous configuration.

## Export and import an override snapshot {#snapshot}

Use **Export saved overrides** when moving between OpenWrt and Merlin. OpenWrt portable settings backups carry only device policies, notes and the UDP switch. Local settings backups on both platforms include override snapshots.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-snapshot-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Expand modules on Merlin to export a snapshot or import an override file">
    <img src="/illustrations/oixclash-merlin-snapshot-en.svg?v=20261223-2" alt="Expand modules on Merlin to export a snapshot or import an override file" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

1. Save the edits you want to transfer. Privately record source URLs, intervals and source types separately. Expand the modules and select **导出已保存的覆写** (Export saved overrides). Save `oixclash-overrides.json`. Check for private information before sharing, including bypass addresses, disabled modules and comments.
2. **Importing JSON replaces the destination router’s draft bypass list and modules.** Back up its saved overrides and keep unsaved edits separately. Select the override file for import and review the replacement prompt before confirming. This only loads a draft.
3. Remote modules become local copies and IP subscriptions become local `[General]` modules. The snapshot omits URLs, intervals and LAN HTTP trust. For ongoing updates, recreate the subscriptions and remove their static copies to avoid duplicate matches.
4. Check module order, enabled states, device and network drafts. Select **Save & apply**. Test one direct destination and one proxied destination.

## Before rolling back {#rollback}

Export a snapshot and record source details first. Before reverting from v0.0.66 to v0.0.65, reduce custom bypass destinations to 256 or fewer, keep the manual list within 8192 characters and limit combined module JSON to 12 KiB. Save and verify the configuration before rolling back.

**Disabling alone is insufficient.** Remove LAN HTTP sources, bypass subscriptions or remote modules unsupported by the target version, then save and apply. Follow the [OpenWrt](/en/other/oixclash-openwrt#update-openwrt) or [Merlin](/en/other/oixclash-merlin-update#update-merlin) rollback steps. Check [independent profile compatibility](/en/other/oixclash-subscriptions#remote-rules) first if you use linked profiles or remote rule sets.

After an upgrade a stale LuCI page may report corrupt overrides. Hard-refresh the page and check both versions. Keep the draft intact.
