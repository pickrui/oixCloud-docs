# oixClash on Merlin: backup, updates and troubleshooting

New to Merlin? [Install oixClash](/en/other/oixclash-merlin) and [verify the connection](/en/other/oixclash-merlin-connect). Before updating, export settings and note the plugin and core versions.

## Back up and restore local settings {#settings-backup}

1. Under **本机设置备份** (Local settings backup), select **导出已保存设置** (Export saved settings). The file includes switches, device policies, notes, DNS, bypass destinations and [module snapshots](/en/other/oixclash-overrides#snapshot), not account credentials, LAN proxy credentials or account rules.
2. Preserve any unsaved edits first. Select **导入备份文件** (Import backup), review the differences and select **载入为草稿** (Load as draft). This replaces the draft without changing the running proxy.
3. Check the draft, click **保存并应用** (Save and apply) and verify service status and device traffic. If saved settings cannot be read, wait for the automatic retry rather than configuring from the displayed defaults.

If applying fails, check the recovery message. For **设置恢复失败** (Settings recovery failed), use **诊断、备份与更新 → 重试恢复设置** (Diagnostics, backups and updates → Retry settings recovery). **设置已恢复，内核恢复失败** means the settings are back but the core did not restart. Check core status and logs separately.

## Update oixClash: plugin, core or nodes {#updates}

**Choose the right update.** Update the plugin for interface changes and features. Update the core for fixes to network processing or resource use. A plugin upgrade can keep the existing core. In account mode, **更新节点** (Update nodes) refreshes nodes, groups and rules without upgrading either component.

Connections may be interrupted. Save pending edits, export a backup and note the plugin version, core version and selected plan. Choose a time when a short interruption is acceptable.

If download or startup fails, [check runtime logs](/en/other/oixclash#runtime-logs) or [upload and repair the core](/en/other/oixclash#core-upload).

After upgrading, hard-refresh the admin page and [check both versions](/en/other/oixclash#updates). If the page still reports corrupt overrides, keep your data and draft intact. Before rolling back, [export a snapshot and check the older version’s size limits and subscription support](/en/other/oixclash-overrides#rollback).

### Update on Merlin {#update-merlin}

1. **Plugin:** click **检查更新** (Check for updates) by the version number, or open **诊断、备份与更新 → 插件更新 → 重新检查更新**. Review the notes, click **更新到 x.y.z** (Update to x.y.z), then refresh the page after installation.
2. **Core:** under **内核更新** (Core updates), click **检查内核更新** and then **更新到…** if available. Checking alone does not install anything. If the new core fails and a backup is available, select **回退上一版内核** (Revert to previous core).
3. If the old plugin cannot update online, get a full package from [Merlin installation](/en/other/oixclash-merlin#merlin) and install over the old version via **软件中心 → 离线安装**. Never bypass a failed integrity check. Download again and compare the SHA256 for that release.

Silent automatic updates are on by default, even when the proxy is off. Between 02:00 and 05:00 router time, combined upload and download across the main LAN and all managed guest networks must average below 64 KiB/s in each of five consecutive minutes. The router checks again after downloading. Panel activity, missing traffic data or a change of interfaces postpones installation. Turn the option off to keep notifications but require manual confirmation.

**Sign out before reverting to an older plugin.** A version without team support could use personal data instead.

### Check the update {#verify-update}

Refresh the page and check both versions, the selected plan and enabled state. After a normal upgrade, confirm that a previously enabled service is running. If you signed out before reverting, capture stays off. Sign in again, confirm the plan and enable the service manually. Click **测试连接** (Test connection), then open a direct site and a proxied site from the main LAN. If the previous core is incompatible with your team plan, keep a compatible version rather than switching to personal traffic.

## Troubleshooting

<span id="常见问题"></span>

| Symptom | Next step |
| --- | --- |
| Offline install reports a platform mismatch or a bad file name | Download the package for the platform the software center reports and remove `(1)` from the file name |
| **运行状态** shows 登录已失效 (sign-in expired) | Click 退出登录 (Sign out), then sign in again |
| Status shows 账号没有可用的套餐 (no active plan) | Renew, then click **保存并应用** |
| Status shows 路由器时间尚未同步 (router time not synchronized), or the log says the time is wrong | Check the time zone and NTP server under **Administration → System**; the plugin starts by itself once the time syncs |
| Not enough memory; the core cannot start | Enable memory optimization, close unneeded plugins, then click **保存并应用**. After a memory failure, the watchdog retries every 30 minutes. |
| Memory optimization is on, but the core is still extracted to RAM | Check JFFS space and the plugin log, free flash space, then save again. Enabling the option alone does not confirm a successful move. |
| The in-plugin updater cannot verify a package | [Download the package for your platform](/en/other/oixclash-merlin) and install it offline; do not skip integrity verification. |
| UDP forwarding fails in Standard mode | Click **自检** (Self-check) and look at the TPROXY and policy routing items; firmware without support only loses UDP, TCP stays proxied |
| Conflict with fancyss or MerlinClash | Turn off the other proxy plugin; only one can run |
| The router runs but a device still misbehaves | Check the device's gateway, DNS and IPv6, then the dashboard's connection list |
| The same node is slower through the router than on a phone or computer | • **Check the core architecture**: Click **自检** (Self-check) and check the core—64-bit hnd models should show **使用 arm64 内核** (using the arm64 core); to switch from armv7, install the HND 64-bit package offline. 32-bit models are limited by the CPU.<br>• **Check port filtering**: Speed tests on uncommon real-address ports may go direct, so turn off **仅代理常用端口** (Common ports only) temporarily before comparing |

Before contacting support, open **诊断、备份与更新 → 运行诊断** (Diagnostics, backups and updates → Run diagnostics), then select **下载脱敏报告** (Download redacted report). Review it for personal information before sharing.
