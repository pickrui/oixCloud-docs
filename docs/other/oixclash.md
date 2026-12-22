---
description: 在梅林或 OpenWrt 安装 oixClash，登录启用、验证局域网连接、更新插件或内核
---

# oixClash 安装与配置指南

先看路由器管理页的菜单，再选对应指南。两个系统的安装包不能混用。启用前先关闭其他透明代理插件

| 看到的菜单 | 首次安装 | 日常操作 |
| --- | --- | --- |
| LuCI → 系统 → 软件包 | [OpenWrt：脚本或 IPK](/other/oixclash-openwrt) | [设备、DNS 与节点](/other/oixclash-openwrt#network) |
| KoolCenter 软件中心 → 离线安装 | [梅林 Merlin：上传压缩包](/other/oixclash-merlin) | [接管、DNS 与节点](/other/oixclash-network) |

已安装？[切换接管方式、添加访客网](/other/oixclash-network#tun) · [检查 WebRTC 防泄漏](/other/oixclash-network#webrtc) · [检测流媒体](#streaming) · [合并订阅](/other/oixclash-subscriptions#merge)

## 选择配置来源 {#source}

- **oixCloud 账号或团队 Token**：登录后使用托管节点。团队成员请先核对[登录方式](#team-plan)
- **独立订阅（v0.0.51 起）**：不用登录 oixCloud。插件和内核都要支持导入，切换前需停用服务。按系统查看：[OpenWrt 导入](/other/oixclash-openwrt#subscription) · [梅林导入](/other/oixclash-merlin#subscription)

## 团队套餐 {#team-plan}

收到[团队 Token](/account/team#token)直接用令牌登录，不需要再选择套餐。使用网站邀请时，先取消登录后自动启用，再按平台切换：[OpenWrt](/other/oixclash-openwrt#team-plan) · [梅林](/other/oixclash-merlin#team-plan)

## 更新 oixClash 插件、内核或节点 {#updates}

**从旧版升级**：先备份，再更新插件。安装插件可能保留旧内核，刷新页面后还要检查内核更新。TUN、网络工具和订阅合并需要 v0.0.52 或更新的插件，以及配套内核（本版为 `alpha-oix-c6be295`）。只点「更新节点」不会增加这些功能

需要新版界面或功能时更新插件，修复网络处理问题时更新内核。账号模式点「更新节点」同步节点、策略组和规则。独立订阅用「更新订阅」，本地文件需重新导入。更新前保存编辑并备份，安装可能短暂中断代理

- [OpenWrt：版本与维护](/other/oixclash-openwrt#update-openwrt)
- [梅林：诊断、备份与更新](/other/oixclash-merlin#update-merlin)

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
