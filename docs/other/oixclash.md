---
description: 在梅林或 OpenWrt 安装 oixClash，登录启用、验证局域网连接、更新插件或内核
---

# oixClash 安装与配置指南

先看路由器管理页的菜单，再选对应指南。两个系统的安装包不能混用。启用前先关闭其他透明代理插件

| 看到的菜单 | 首次安装 | 日常操作 |
| --- | --- | --- |
| LuCI → 系统 → 软件包 | [OpenWrt：脚本或 IPK](/other/oixclash-openwrt) | [设备、DNS 与节点](/other/oixclash-openwrt#network) |
| KoolCenter 软件中心 → 离线安装 | [梅林 Merlin：上传压缩包](/other/oixclash-merlin) | [接管、DNS 与节点](/other/oixclash-network) |

## 选择配置来源 {#source}

- **oixCloud 账号或团队 Token**：登录后使用托管节点。团队成员请先核对[登录方式](#team-plan)
- **独立订阅（v0.0.51 起）**：不用登录 oixCloud。插件和内核都要支持导入，切换前需停用服务。按系统查看：[OpenWrt 导入](/other/oixclash-openwrt#subscription) · [梅林导入](/other/oixclash-merlin#subscription)

## 团队套餐 {#team-plan}

收到[团队 Token](/account/team#token)直接用令牌登录，不需要再选择套餐。使用网站邀请时，先取消登录后自动启用，再按平台切换：[OpenWrt](/other/oixclash-openwrt#team-plan) · [梅林](/other/oixclash-merlin#team-plan)

## 更新 oixClash 插件、内核或节点 {#updates}

需要新版界面或功能时更新插件，修复网络处理问题时更新内核。账号模式点「更新节点」同步节点、策略组和规则。独立订阅用「更新订阅」，本地文件需重新导入。更新前保存编辑并备份，安装可能短暂中断代理

- [OpenWrt：版本与维护](/other/oixclash-openwrt#update-openwrt)
- [梅林：诊断、备份与更新](/other/oixclash-merlin#update-merlin)

## 更新后检查 {#verify-update}

刷新页面，分别核对插件版本、内核版本、所选套餐和运行状态。点「测试连接」，再用主局域网设备分别访问直连和代理网站
