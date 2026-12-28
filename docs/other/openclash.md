---
description: OpenWrt 上安装 OpenClash、登录账户、选择专用配置并验证设备联网
---

# OpenClash 安装与配置指南

[OpenClash 登录、导入与启动](/other/openclash-connect) · [OpenClash 更新、筛选与排查](/other/openclash-update)

适用于 OpenWrt / LuCI。[上游发行页](https://github.com/vernesong/OpenClash/releases/latest) 提供 `.ipk` / `.apk`，但不保证包含[oixCloud 账户集成](/other/openclash-connect)。使用账户登录流程前，先确认已安装包含该入口的维护版本；通用发行版不能仅靠更换内核增加这个标签

**找不到 oixCloud 标签？** 如果套餐支持普通订阅，可跳到[订阅网址导入](/other/openclash-connect#import-url)。使用仅限托管的线路时，请换用有账户入口的版本或[其他支持登录的客户端](/start/choose-client)，不要反复更换内核

## 固件与依赖要求

| 项目 | 选择方式 |
| --- | --- |
| 固件 | OpenWrt / LuCI，且软件源能提供所需内核模块与依赖；不能只凭路由器型号判断 |
| 包管理器 | `opkg` 选 `.ipk`，`apk` 选 `.apk`；LuCI 插件包标记为 `all`，代理内核仍须匹配 CPU 架构 |
| 防火墙 | 按 Firewall4 / nftables 或 Firewall3 / iptables 选择依赖，见 [维护仓库的安装说明](https://github.com/pickrui/OpenClash/tree/dev#快速开始) |
| 空间与内存 | 为插件、代理内核、配置和运行缓存预留空间；缺少对应固件版本的内核模块时应先解决软件源匹配问题 |

## 安装或更新插件 {#_1-安装或更新插件}

1. 已安装用户先到「服务 → OpenClash → 插件设置 → 版本更新」备份现有配置；备份可能含账号、令牌和订阅地址，妥善保存
2. 首次安装从对应的发行页或维护版本提供方获取安装包：`opkg` 固件用 `.ipk`，`apk` 固件用 `.apk`，在「系统 → 软件包」上传安装
3. 依赖同时按包管理器和防火墙类型选择：Firewall4 / nftables 与 Firewall3 / iptables 的依赖组合不同，使用发布页对应命令，不要混装
4. 在「版本更新」核对设备 CPU 的「编译版本」。更新插件时先等待地址检测，再点击可用地址的「插件」版本，等日志完成后刷新页面

LuCI 插件和代理内核可单独更新。找不到新菜单时，仅更新内核不会更新网页界面；安装失败先查看软件包错误、存储空间和固件依赖

### 导出和恢复插件备份 {#restore}

1. 在「插件设置 → 版本更新」选择备份范围。普通模式可用「备份文件」保存设置和内核。跨架构迁移选「不备份内核」，另装匹配的内核。「仅备份内核」无法恢复设置。**小闪存模式下先[单独保存实际运行的内核](/other/openclash-core#save-core)**
2. **恢复会替换备份覆盖的配置，可能中断全网连接**。先另存目标设备的当前备份，确认文件来自可信设备，架构与存储空间合适。到「配置管理 → 上传文件类型」选「备份文件」，上传完整或不含内核的 `.tar.gz` 备份
3. 确认恢复成功，再核对运行配置、内核版本和访问控制。设备绑定的身份和部分托管节点数据不随备份迁移，需要时重新登录并更新配置，再用局域网设备验证

<figure class="guide-figure">
  <a href="/illustrations/openclash-restore-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="恢复插件设置时选择备份文件类型">
    <img src="/illustrations/openclash-restore-zh.svg?v=20261223-3" alt="恢复插件设置时选择备份文件类型" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

安装完成后，继续[OpenClash 登录、导入与启动](/other/openclash-connect)
