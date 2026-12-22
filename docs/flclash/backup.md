---
description: "选择性恢复配置、比较兼容与覆盖策略，在本机或 WebDAV 备份和迁移数据"
---

# 备份、恢复与 WebDAV

入口：「工具 → 备份与恢复」

## 先备份当前数据

<figure class="guide-figure">
  <a href="/illustrations/flclash-backup-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 备份与恢复入口">
    <img src="/illustrations/flclash-backup-zh.svg?v=20261223-2" alt="FlClash for oixCloud · 备份与恢复入口" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

::: warning 恢复前先备份
在重大调整或恢复另一份备份之前，先创建本地备份并保存到自己控制的位置，确认提示备份成功。备份包含普通订阅与个人设置，应按敏感文件保管，不上传到公开 Issue
:::

## 选择恢复策略与范围

<figure class="guide-figure">
  <a href="/illustrations/flclash-restore-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 选择恢复范围">
    <img src="/illustrations/flclash-restore-zh.svg?v=20261223-2" alt="FlClash for oixCloud · 选择恢复范围" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

::: warning 先检查哪些数据会被替换或删除
替换或删除配置会清除该配置的本地历史、分流模块、网络场景、临时规则、筛选收藏、关注的应用、节点收藏和最近使用记录。先保留当前备份，在最后的确认页逐项核对
:::

1. 在「选项 → 恢复策略」选择「兼容」或「覆盖」。兼容会合并数据，同 ID 的配置可能被更新，同 ID 的脚本会保留原件并将导入项另存。覆盖会替换配置、脚本、规则、自定义节点、模块、资源和图标集等，备份中没有的项目会被移除
2. 本地恢复先选范围，再选备份文件。WebDAV 恢复先按设备和时间选记录，再选范围

| 恢复范围 | 会改变什么 |
| --- | --- |
| 选择性恢复 | **始终按兼容策略合并**，即使上一步选了覆盖。逐个勾选配置，随配置恢复其附加规则。全局规则、脚本、自定义节点、资源和设置等需另选，未选的项目保留 |
| 恢复应用设置以外的所有数据 | 按所选策略恢复配置、脚本和规则等，保留本机应用设置 |
| 恢复所有数据 | 按所选策略恢复数据，同时应用备份里的应用及网络设置，即使策略为兼容 |

选择性恢复勾选后点右上角 ✓「预览」。所有范围都要在「确认恢复范围」核对来源、策略、新增、替换、删除和同名冲突，确认无误再点「恢复」

恢复的配置不会自动关联脚本。检查脚本内容后，到「配置 → 目标配置菜单 → 覆写 → 标准 → 覆写脚本」重新选择。核对端口、接管方式与节点后再测试连接

## 使用 WebDAV

<figure class="guide-figure">
  <a href="/illustrations/flclash-webdav-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 绑定 WebDAV 备份位置">
    <img src="/illustrations/flclash-webdav-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 绑定 WebDAV 备份位置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 填写可访问的 WebDAV 地址与账号，优先使用服务提供方的 HTTPS 地址
2. 执行一次手动备份，确认远程列表出现新的备份
3. 恢复前核对恢复策略，再按设备和时间选择记录，以及需要的恢复范围
4. 设置保留数量时，确认旧备份清理符合你的需求

保留数作用于本设备较早的 WebDAV 备份。备份与恢复不是实时双向同步，另一台设备不会因为这里保存成功就立即变化

## 跨设备迁移后

以下按 v0.9.5 正式版说明。v0.9.6-pre.2 起的测试版可选[为本次备份加入账号](/flclash/beta#account)，恢复账号后仍需同步托管配置

重新完成 VPN 或管理员授权，核对端口、应用访问控制和当前配置。托管节点文件不随便携备份迁移，需要在新设备登录 oixCloud 并同步；Tailscale 设备身份与认证密钥也不在备份中，需要重新授权

WebDAV 密码不写入导出备份，新设备需要重新填写。同机恢复可保留匹配服务器已有的密码。恢复失败时保留原备份，记录版本与报错，不反复覆盖现有可用配置
