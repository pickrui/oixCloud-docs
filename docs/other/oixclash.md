---
description: 在梅林或 OpenWrt 安装 oixClash，登录启用、验证局域网连接、更新插件或内核
---

# oixClash 安装与配置指南

先看路由器管理页的菜单，再选对应指南。两个系统的安装包不能混用。启用前先关闭其他透明代理插件

| 看到的菜单 | 首次安装 | 日常操作 |
| --- | --- | --- |
| LuCI → 系统 → 软件包 | [OpenWrt：脚本或 IPK](/other/oixclash-openwrt) | [设备、DNS 与节点](/other/oixclash-openwrt#network) |
| KoolCenter 软件中心 → 离线安装 | [梅林 Merlin：上传压缩包](/other/oixclash-merlin) | [接管、DNS 与节点](/other/oixclash-network) |

梅林日常操作　[登录与启动](/other/oixclash-merlin-connect) · [备份、更新与排查](/other/oixclash-merlin-update)

已安装？[切换接管方式、添加访客网](/other/oixclash-network#tun) · [检查 WebRTC 防泄漏](/other/oixclash-network#webrtc) · [检测流媒体](#streaming) · [合并订阅](/other/oixclash-subscriptions#merge)

只改这台路由器？[大陆 IP 直连](/other/oixclash-bypass#mainland) · [绕过目标 IP 或端口](/other/oixclash-bypass) · [添加覆写模块](/other/oixclash-overrides) · [订阅远程覆写](/other/oixclash-overrides#remote) · [迁移覆写快照](/other/oixclash-overrides#snapshot)

## 选择配置来源 {#source}

- **oixCloud 账号或团队 Token**：登录后使用托管节点。团队成员请先核对[登录方式](#team-plan)
- **独立订阅（v0.0.51 起）**：不用登录 oixCloud。插件和内核都要支持导入，切换前需停用服务。按系统查看：[OpenWrt 导入](/other/oixclash-openwrt#subscription) · [梅林导入](/other/oixclash-merlin-connect#subscription)

## 团队套餐 {#team-plan}

收到[团队 Token](/account/team-member#sign-in)直接用令牌登录，不需要再选择套餐。使用网站邀请时，先取消登录后自动启用，再按平台切换：[OpenWrt](/other/oixclash-openwrt#team-plan) · [梅林](/other/oixclash-merlin-connect#team-plan)

服务运行时，账号用量会自动刷新。显示 `—` 表示暂时没有可用数据，请先核对套餐，不要按零用量计算

- **OpenWrt** 在「运行状态」看共享池和「本人今日」。要查本期用量，打开「套餐与账号」，团队 Token 看「本人本期」，网站账户选团队后看「本人已用」。服务停用后不再自动刷新，可点「刷新套餐」
- **梅林** 在「流量」栏查看共享池。团队 Token 看「本人本期」，网站账户选团队后看「本期我用了」

## 更新 oixClash 插件、内核或节点 {#updates}

**先保存编辑并备份**。安装可能短暂中断代理。更新插件后，单独核对内核版本，轻量包或覆盖安装可能沿用旧内核。更新内核后强制刷新管理页

梅林和 OpenWrt 使用 [v0.0.66](https://github.com/pickrui/oixclash-merlin/releases/tag/v0.0.66) 的[大陆 IP 直连](/other/oixclash-bypass#mainland)和 [1024 项自定义绕过](/other/oixclash-bypass#large-lists)时，请搭配 `alpha-oix-7c9e463` 或更新的内核。该内核还改进了上游 DNS 不可用时的恢复机制，详见 [DNS 解析超时排查](/other/oixclash-network#dns-bypass)

TUN、网络工具和订阅合并需要 v0.0.52 起的插件，本机覆写需要 v0.0.56，公网 HTTPS 远程覆写需要 v0.0.58，内网 HTTP 和订阅绕过 IP 需要 v0.0.64 或更高版本。各项都需要配套内核

从 v0.0.65 起，OpenWrt 可在[高级接管](/other/oixclash-lan)设置常用端口、屏蔽 QUIC 和局域网代理。升级保留已有设置

「更新节点」只同步账号的节点、策略组和规则。独立订阅用「更新订阅」，本地文件需重新导入。这些操作都不会升级插件或内核

- [OpenWrt：版本与维护](/other/oixclash-openwrt#update-openwrt)
- [梅林：诊断、备份与更新](/other/oixclash-merlin-update#update-merlin)

### 手动上传或修复内核 {#core-upload}

路由器下载内核失败时，可用电脑或手机下载对应架构的原始 `.gz` 文件。**不要解压、改名或上传插件安装包。安装会短暂中断代理**，先保存设置并备份。磁盘上的内核丢失或损坏时，内存副本可能仍在运行，请在重启路由器前修复

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-core-upload-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在梅林检查内核更新，下载对应的压缩包再上传安装">
    <img src="/illustrations/oixclash-merlin-core-upload-zh.svg?v=20261223-2" alt="在梅林检查内核更新，下载对应的压缩包再上传安装" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

- **OpenWrt** 已装内核时打开「版本与维护 → 检查内核更新」。有更新或修复可用时，在弹窗点「下载对应的 .gz 文件」。首次安装点顶部「手动安装内核」，默认使用插件内置清单，链接失效时点「重新检查」。点「上传内核」，选择文件并确认
- **梅林** 展开「诊断、备份与更新 → 内核更新」，点「检查内核更新 → 下载对应内核」。下载完成后点「上传并安装」，选择原文件并确认

使用在线检查结果时，在成功检查后 24 小时内上传。路由器重启、检查过期或版本变动后重新检查。校验失败时，重新取得页面指定的文件，勿跳过校验

若提示「修复内核」，可用匹配的同版本文件修复，已有回退点和跳过记录会保留。安装后按[更新后检查](#verify-update)验证。若旧插件无法修复，按平台使用下方离线升级方法

**同时离线升级插件**时，OpenWrt 将与本版清单和架构匹配的原名 `.gz` 放在 `oixclash-openwrt.sh` 同级的 `core/` 目录，再按[脚本安装步骤](/other/oixclash-openwrt#install)操作。梅林按[离线安装步骤](/other/oixclash-merlin)选择通用包或对应平台的完整包。覆盖安装会检查内核的日志脱敏能力，已兼容的内核可能保留

## 更新后检查 {#verify-update}

刷新页面，分别核对插件版本、内核版本、所选套餐和运行状态。点「测试连接」，再用主局域网设备分别访问直连和代理网站

## 网络工具：切换节点与测速 {#tools}

先启用服务。OpenWrt 在 LuCI 的 oixClash 页面顶部点「网络工具」；梅林在「运行 → 主策略」旁点「网络工具」。若提示内核不支持，请[分别检查插件和内核](#updates)

1. 打开「节点与策略」，选目标网站实际使用的手动策略组。可按名称或协议筛选，点星号临时收藏
2. 点「测速」测单个节点的延迟，或点「测速筛选结果」依次测试普通节点。测速不是下载带宽测试，也不会替你切换节点
3. 点「切换」，确认显示「当前使用」，再从受管设备新建连接。若网站仍走旧出口，先查[实时连接](#connections)中的命中规则；切换主策略不会改变其他组的选择

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-tools-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="在网络工具中切换节点">
    <img src="/illustrations/oixclash-openwrt-tools-zh.svg?v=20261223-1" alt="在网络工具中切换节点" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 流媒体检测 {#streaming}

- **测策略组**：进入「流媒体」，先核对「检测策略组」。这里会沿用之前选中的组；要测主策略，请选 `Proxy`，再点「检测服务」或「检测全部服务」
- **比较其他节点**：在「节点与策略」找到目标节点，点卡片上的「流媒体检测」，核对组名和节点名后再检测。不会切换当前节点。「停止检测」会停止后续请求

检测仅访问 Netflix、YouTube Premium、Disney+ 和 Prime Video 的公开页面，不登录账号。地区和测试片目仅供参考，不能证明会员权限或实际播放情况；结果为「暂无法判断」时，请在对应应用中验证

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-streaming-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="核对要检测的策略组与流媒体结果">
    <img src="/illustrations/oixclash-openwrt-streaming-zh.svg?v=20261223-1" alt="核对要检测的策略组与流媒体结果" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 检查网站、DNS 和出口 IP {#checks}

「网络检测 → 访问检测」通过主策略访问所列网站，不代表该网站在规则模式下的实际出口。点「DNS」查看内核解析结果；修改 DNS 后仍看到旧结果，可点「清理内核 DNS 缓存」再试

点「检测出口 IP」并确认后，浏览器和主策略会分别访问 `ipify.org`，地址默认隐藏。浏览器本身也可能经过路由器代理，两者相同不代表没有 [WebRTC 泄漏](/other/oixclash-network#webrtc)

### 核对实时连接 {#connections}

打开「实时连接」，让设备重新访问目标网站，按设备 IP 或域名筛选，核对规则和出口。**断开会中断该条连接，应用可能自动重连**；只在确定目标后点「断开」并确认。分享截图前遮住设备地址和域名

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-live-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="用实时连接核对域名、规则与出口">
    <img src="/illustrations/oixclash-openwrt-live-zh.svg?v=20261223-1" alt="用实时连接核对域名、规则与出口" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

仅此页打开时每 3 秒采样，最多显示 96 台设备和 36 条内核可见的活动连接。筛选限于已返回的数据，速率估算不是套餐用量。「操作记录」最多保留最近 100 条工具操作，和收藏、测速结果一样只在本次工具页有效

## 查看运行日志 {#runtime-logs}

从 v0.0.55 起，账号模式与独立订阅均可查看启停、配置应用、更新和常见连接故障。要查服务为什么没启动，请看「运行日志」。要查刚刚点过哪些网络工具按钮，请看工具页的「操作记录」

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-logs-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在 OpenWrt 筛选运行日志并下载当前结果">
    <img src="/illustrations/oixclash-openwrt-logs-zh.svg?v=20261223-2" alt="在 OpenWrt 筛选运行日志并下载当前结果" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在 OpenWrt 的「运行状态」点「运行日志」。梅林在「运行」开关旁点「运行日志」。先看最近一次启动失败原因，再按故障时间查找事件
2. 窗口可见时约每 2 秒刷新，向上滚动会暂停。选「错误」或「警告」缩小范围，切回全部级别查看前后事件，点「继续刷新」恢复追踪
3. 「复制日志」和「下载日志」只包含**当前筛选结果**。需要上下文时先切回全部。运行日志最多保留最近 100 条脱敏事件，分享前仍请检查内容
4. 若 OpenWrt 反复掉线，可对比故障前后的系统启动标识和运行时间。标识改变说明路由器重启，标识相同且运行时间连续时先查内核退出、控制接口和网络异常。仅凭没有关机通知不能判断重启原因

**清空前先保存需要的记录**。「清空日志」会清除运行日志和最近的启动失败记录，OpenWrt 还会清除跨重启诊断摘要。切换账号、套餐或订阅来源前也请先留存
