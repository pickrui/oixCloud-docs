# Low-speed traffic and speed limits {#low-speed}

When an ordinary plan exhausts its high-speed allowance without a replacement plan taking effect, these low-speed tiers apply while the plan remains valid. Check your active plan in the [user center](https://oixcloud.com/user) first.

| Active plan | Low-speed rate cap |
| --- | --- |
| Pass Iron, Pass Alu, Pass Bronze | 32&nbsp;KiB/s |
| Pass Silver, Pass Gold | 128&nbsp;KiB/s |
| Pass Platinum, Pass Diamond, Pass Titanium, Developer Licenses, Team License, Enterprise Licenses | 256&nbsp;KiB/s |

`1 KiB/s = 1024 bytes per second`. These are rate caps, not guaranteed download speeds. Uploads and downloads are both limited, and connections belonging to the same account within the same node service share the rate; each device or connection does not receive a separate allowance. Routes, protocols and any lower applicable caps also affect actual throughput.

| Condition | Effect and action |
| --- | --- |
| Abnormal resource use | Severe overuse or sustained abnormal resource consumption may lead to further restrictions. Check the account status and notices. |
| Gaming nodes | Normal use is unavailable in low-speed mode. Restore high-speed traffic first. |
| Pay-as-you-go plans | The table does not apply. If restricted, meet the current plan's funding requirements and wait for a system check. |
| Concurrent use | Low-speed mode is unsuitable for highly concurrent tasks, and connections may be restricted. Close unnecessary parallel tasks. |
| Validity and permitted use | Unlimited low-speed traffic remains subject to plan expiry and service terms. It does not mean unlimited speed, unlimited connections or permission for sustained abnormal resource use. |

To restore high-speed access, confirm that a new plan is active with available traffic, then allow the system and nodes to synchronize. If an existing connection remains slow, disconnect, reconnect and check again. Unless automatic traffic reset is on, adding funds alone does not restore an ordinary plan's traffic, and points recovery does not remove the exhausted-allowance restriction.

## Distinguish limits and recovery conditions {#limits}

<figure class="guide-figure">
  <a href="/illustrations/start-limits-en.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="Check each possible reason for a speed limit">
    <img src="/illustrations/start-limits-en.svg?v=20261223-1" alt="Check each possible reason for a speed limit" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Check each limit separately. Several may apply at once.</figcaption>
</figure>

| Situation | What to check | What restores service |
| --- | --- | --- |
| Low-speed mode after high-speed allowance runs out | Current allowance, expiry, activation queue and automatic traffic reset | Available traffic on a valid active plan, followed by a system check; with automatic reset on, enough balance for the reset price triggers a reset, otherwise adding funds alone does not add traffic to an ordinary plan |
| Insufficient funds on pay-as-you-go | Balance, commission and billing conditions | Sufficient funds and current plan conditions, followed by a check; points alone are not enough |
| Fair-use points cap | Points, activity requests and Working nodes | Normal use raises points above 10, then the system removes this cap |
| Plan expiry or an account restriction/ban | Expiry, account state and notices | Continue the plan or contact support according to the cause; points recovery alone does not restore service |

More than one restriction can apply. Unlimited low-speed traffic remains subject to expiry, request/node resource limits and service terms. It is not unlimited speed or permission for sustained abnormal use. See [Fair use](/en/account/fair-use) for points rules, automated detection and review requests.
