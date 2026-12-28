# oixClash independent subscriptions: filter, merge and route {#subscriptions}

To route a site through a specific group, add a [local priority rule](#local-rules) without importing again. Signed in to oixCloud instead? Use [account rules](/en/other/oixclash-rules).

These features require plugin v0.0.52 or later and a [compatible core](/en/other/oixclash#updates). Import on [OpenWrt](/en/other/oixclash-openwrt#subscription) or [Merlin](/en/other/oixclash-merlin-connect#subscription), then return to **Independent subscriptions** (独立订阅). Merlin labels are in Chinese.

## Keep only the nodes you need {#merge}

To combine subscriptions or filter a single one, make sure you have a free profile slot. **Both options copy only nodes, not the original groups or rules.** The new profile uses a `Proxy` group and `MATCH,Proxy`. Source profiles remain unchanged.

1. Check **Source** (来源) next to one or more subscriptions. Open **Merge or filter nodes** (合并或筛选节点) and enter a **Snapshot name** (副本名称).
2. Optionally fill in **Include keyword** (名称包含) and **Exclude keyword** (排除名称). For example, include `Tokyo` and exclude `Test` to keep names containing Tokyo but not Test. Matching is case-insensitive.
3. Choose an option below. **Switching profiles interrupts connections.** Stop the service, select **Use** (使用) on the new profile, check for **Active** (当前使用), then enable the service and test.

| Option | How it refreshes |
| --- | --- |
| Create snapshot (生成副本) | Keeps the current nodes. Create another snapshot to pick up source changes. |
| Linked profile (动态合并) | Choose 1–3 sources, excluding other linked profiles. Creation uses saved nodes. **Refresh subscription** (更新订阅) fetches remote sources again and reads local nodes from the router. |

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-merge-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Filter nodes and choose how to merge">
    <img src="/illustrations/oixclash-openwrt-merge-en.svg?v=20261223-1" alt="Filter nodes and choose how to merge" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

Each new profile takes one of eight slots. A merged profile can contain up to 1,000 nodes and must fit within 1 MiB. Use **Rename** (重命名) in the list. Usage and expiry appear only if supplied by the provider and reflect the last successful refresh.

Daily refresh for a linked profile is off by default. If enabled, it fetches remote sources while the linked profile is active and running, even if daily refresh is off on those sources. A failed download or validation keeps the previous profile.

**Before deleting a source**, select **Unlink** (解除关联) on each linked profile that uses it. This keeps the current nodes and stops following the sources. To delete the active profile, stop the service and switch sources first.

## Add local priority rules to one profile {#local-rules}

Rule mode uses the first match in **[enabled override modules](/en/other/oixclash-overrides#rules) `+rules` → local priority rules → remote rule set → original subscription rules**. Modules apply across this router. Local priority rules and the remote rule set belong to this profile only. None can override device exclusions.

1. Open **Local priority rules** (本机优先规则) next to the subscription. Enter one rule per line. If no module rule matches, this example sends `example.com` and its subdomains directly. Other requests continue to the next rules.
2. Select **Save local rules** (保存本机规则). With this profile active, revisit the site from a managed device and check its outbound under [Live connections](/en/other/oixclash#connections).

```text
DOMAIN-SUFFIX,example.com,DIRECT
```

Limit: 128 rules and 8,192 bytes. `MATCH` is not allowed. **Saving an empty list removes this profile’s local rules.** They otherwise survive refreshes. If a referenced group disappears, change the target to a valid group before retrying the refresh.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-local-en.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="Save local priority rules for one profile">
    <img src="/illustrations/oixclash-openwrt-local-en.svg?v=20261223-2" alt="Save local priority rules for one profile" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

## Attach a remote rule set {#remote-rules}

Each profile, including a local import or a merged profile, can use one trusted public HTTPS rule set. **Replacing it overwrites the previous set.** Keep the old address privately. Do not share links containing credentials.

1. Select **Remote rule set** (远程规则集), enter the URL and choose the match policy on the router: `Proxy`, `DIRECT` or `REJECT`.
2. Select **Download and apply** (下载并应用). Check the rule count and policy in the list. The set refreshes with the profile. **Remove rule set** (移除规则集) removes only the rules it supplied.

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-remote-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Attach a remote rule set and select its policy">
    <img src="/illustrations/oixclash-openwrt-remote-en.svg?v=20261223-1" alt="Attach a remote rule set and select its policy" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

Use classical plain text (one rule per line) or YAML containing only a `payload` list, up to 2,048 entries and 128 KiB. Include match conditions only, not the policy. Example:

```yaml
payload:
  - DOMAIN-SUFFIX,example.com
```

Supported types: `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `IP-CIDR` and `IP-CIDR6`. IP rules may include `no-resolve`. Full profiles, scripts and nested providers are not supported.

In independent mode, newer plugins cancel a switch to an incompatible core when linked profiles or remote rule sets are saved. If you must switch, stop the service and return to oixCloud first. If existing profiles still run after a rollback but all independent subscriptions are locked for editing and refresh, keep them and update to a compatible core.
