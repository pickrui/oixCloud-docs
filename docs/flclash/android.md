---
description: "设置 Android 应用访问控制、开机自启、快捷操作和后台运行"
---

# Android 应用访问与后台运行

先在「工具 → 进阶配置 → 网络」开启「VPN」，从仪表盘启动并允许 Android 建立连接，再到「工具 → 访问控制」选择应用。[检查 VPN 是否生效](/flclash/capture#android-vpn)

## 选择哪些应用进入 VPN

<figure class="guide-figure">
  <a href="/illustrations/flclash-android-zh.svg?v=20261030-2" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 选择进入 VPN 的应用">
    <img src="/illustrations/flclash-android-zh.svg?v=20261030-2" alt="FlClash for oixCloud · 选择进入 VPN 的应用" width="1120" height="982" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

| 模式 | 含义 |
| --- | --- |
| 白名单模式 | 只有选中应用的流量进入 VPN |
| 黑名单模式 | 选中应用不进入 VPN，其余应用按 VPN 设置处理 |

1. 在「应用访问控制」右上角更多菜单选择「开启」
2. 打开「更多 → 设置 → 模式」，选择白名单或黑名单，再返回列表勾选应用
3. 点右上角勾号「保存」，按提示重新建立 VPN；底部状态栏显示当前模式与所选数量
4. 先用一款应用验证，避免把“排除”误当成“允许”

进入 VPN 之后，流量仍会按规则选择代理或直连。访问控制不等同于给每个应用指定一个远程节点

## 找不到应用

按系统要求允许读取应用列表，再刷新。可使用界面提供的包名录入方式时，应填写真实包名，不用应用显示名称代替

## 重启后自动连接 {#start-on-boot}

FlClash for oixCloud v0.9.5 起支持「开机自启」，默认关闭。它与打开应用时生效的「自动运行」不同

1. 先手动连接一次，完成 VPN 授权并确认当前配置可用
2. 打开「工具 → 常规 → 启动与后台」，开启「开机自启」
3. 重启并解锁设备，检查系统 VPN 状态，再从允许的应用访问网站。若未自动连接，检查系统是否允许应用自启动和后台运行

## 快捷操作与定时暂停 {#quick-actions}

点仪表盘闪电图标，或从通知、桌面小组件打开「快捷操作」。可选择节点、切换配置或测试指定代理组延迟，切换后回到「代理」确认选择

**暂停期间应用可能直接联网**。正在运行时点「定时暂停代理」，选择 5、15、30 或 60 分钟。要提前恢复，点「结束定时暂停」。到期后仍遵循[网络排除](/flclash/networks)，手动停止会取消计时。恢复后核对 VPN 和新连接出口

<figure class="guide-figure">
  <a href="/illustrations/flclash-android-quick-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在 Android 快捷操作中选择节点和定时暂停">
    <img src="/illustrations/flclash-android-quick-zh.svg?v=20261223-3" alt="在 Android 快捷操作中选择节点和定时暂停" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 切到后台后断开

如果只在熄屏后出现通话中断或推送延迟，先检查「工具 → 常规 → 启动与后台 → 空闲时暂停代理」。临时关闭后重新连接，再次熄屏测试。若只在某个 Wi-Fi 下发生，核对[按需运行](/flclash/networks)

检查系统 VPN 状态与电池优化、后台运行、自启动等限制。不同品牌设置路径不同，以系统说明为准

同时使用多个 VPN 通常会造成接管冲突。先关闭其他 VPN，再重现；仅在 Wi-Fi 或蜂窝异常时分别测试并记录网络类型

## 调整后验证

重新打开目标应用，查看连接记录。应用已被排除时，没有对应内核请求属于预期，不应通过修改 DNS 来补救
