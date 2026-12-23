---
description: 切换更新通道，了解测试版的订阅信任、会话授权、流量排行和账号备份
---

# 更新通道与测试版功能

## 切换与回退 {#channel}

1. 在每台设备上单独打开「关于 → 更新通道」。默认是「正式版」。切换前先[备份配置](/flclash/backup)，记录版本和当前选择
2. 选择「测试版」会取消原通道尚未完成的下载并检查版本。核对版本号和说明后再确认安装。旧版 Mac 无法自动替换时请按[手动更新说明](/flclash/macos)操作
3. 要回退，先切回「正式版」。切换通道不会降级。支持应用内替换的安装包按提示点「回退到正式版」。重启后核对版本、配置和连接，部分测试版设置可能暂不可用

| 桌面端安装方式 | 切换版本时怎么做 |
| --- | --- |
| Windows 安装版、Linux AppImage | 使用原安装位置的程序，出现安装提示后核对目标版本再确认 |
| Windows ZIP、Linux DEB / RPM | 备份后退出应用，下载目标版本的同架构包。便携版另解压到空目录，系统包用原包管理器安装指定版本 |
| macOS | 0.9.5 构建 `2026122223` 使用 Ad-hoc 签名，和 0.9.6-pre.2 之间不能在应用内互换。下载对应版本的 DMG，按[手动安装步骤](/flclash/macos)操作，校验值必须取自目标版本 |

<figure class="guide-figure">
  <a href="/illustrations/flclash-channel-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="切换更新通道后核对待安装的版本">
    <img src="/illustrations/flclash-channel-zh.svg?v=20261223-4" alt="切换更新通道后核对待安装的版本" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

以下按已发布的测试包说明，**v0.9.5 正式版没有这些入口**。用「关于」中的完整版本号核对，不要只看更新通道

### 升级后先检查当前配置 {#compatibility}

从 v0.9.6-pre.1 起内核改为 Concord。打开首页，先看配置提醒、跳过的节点和当前选择。Android 升级后先在应用内连接一次，再用快捷开关或开机自启。回退时若列出不兼容的网络、代理组、上游代理或订阅脚本，按提示处理后再确认安装

- 旧配置的 `relay` 组需按[代理链教程](/flclash/proxy-chains#create-chain)改用 `dialer-proxy`。不支持的 Shadowsocks 加密方式会导致相应节点被跳过。外部面板不能再用 `/restart` 或 `/upgrade` 管理内核
- 在配置的代理组编辑器选择「智能选择」，添加成员，按需调整节点权重和切换容差。保存应用后用多次新连接检查选择。Smart 会综合测速、建连和首个响应延迟，忽略 LightGBM 参数
- 在[自定义节点](/flclash/import-nodes#single-node)中可导入 Naive 的 HTTPS 或 QUIC 分享链接，支持分享时从该节点菜单导出。OpenVPN 快捷编辑支持多行证书和私钥，粘贴时保留换行。链接和私钥均须保密
- 「请求」按分段记住筛选和排序。宽屏下取消选中请求可查看连接、DNS 质量和热门主机。排查前检查筛选，区分立即失败与超时

## 订阅自带入站与流量记录 {#trust}

从 [v0.9.6-pre.1](https://github.com/pickrui/FlClash/releases/tag/v0.9.6-pre.1) 起，普通 URL 订阅默认忽略自带入站。**信任订阅可能开放无需认证的局域网端口**。只有核对过来源、监听地址、端口和认证且确实需要时，才到「配置 → 对应配置菜单 → 编辑」开启「信任此订阅」，保存并应用。更换 URL 或恢复后重新确认信任状态

- 暂停本机记录并保留已有流量数据时，关闭「常规 → 连接 → 记录本机流量」
- 需要按日期对比时，到「工具 → 流量统计 → 按日期查看流量」，切换日、周或月。**在本机保存排行**会从开启时开始统计，按本地日期加密存储应用、域名、主机名、节点名及流量，最多 90 天。关闭并确认会删除排行，单独保存的总量仍保留

## 临时允许 Tailnet 设备访问本机 {#tailscale}

先在「工具 → Tailscale」编辑目标网络。上游代理、物理网卡、监听端口、DNS、MagicDNS 短名、中继模式、MTU、IPv6 偏好和空闲断开时间可以按网络设置。一次只调一项，应用后到首页核对状态和在线设备数。手写配置时将 Tailscale 节点放在 `proxies` 中，不支持从 `proxy-providers` 加载

同样从 pre.1 起，默认不开放入站。**允许访问本机、发布子网或提供互联网出口都会扩大其他设备可访问的范围**。先核对控制端访问策略，只给所需设备和端口授权

1. 在「工具 → Tailscale」打开已应用且运行的网络，进入「高级 → 本次会话访问权限」。在「来源设备 IP」逐个填入获准设备的 Tailnet IP，多个用逗号分隔
2. 按需选择响应 Ping、允许访问本机 TCP 或 UDP 服务并填写端口。要发布私有子网或用本机作互联网出口，另在控制端批准对应路由或出口
3. 点「确认授权」，从获准设备验证目标服务。使用 TUN 透传还要开启 TUN 并确保有回程路由，切换网络后重新授权
4. 用完点「撤销全部授权」。停止或重新应用配置后需要重新授权，先检查会话状态再排查节点

## 仅为下一次备份加入账号 {#account}

从 [v0.9.6-pre.2](https://github.com/pickrui/FlClash/releases/tag/v0.9.6-pre.2) 起，登录后打开「工具 → 备份与恢复 → 选项」，开启默认关闭的「包含 oixCloud 账号」。选择本地或 WebDAV 备份，在弹窗单独设置并确认 12–256 个字符的备份口令，妥善保存口令，再点「备份」

<figure class="guide-figure">
  <a href="/illustrations/flclash-beta-account-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="测试版备份时为登录凭据设置单独口令">
    <img src="/illustrations/flclash-beta-account-zh.svg?v=20261223-3" alt="测试版备份时为登录凭据设置单独口令" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

**口令只加密登录凭据，其他备份内容仍须妥善保管**。丢失口令无法从该文件恢复账号。新设备恢复时选「恢复 oixCloud 账号」，输入口令，完成凭据验证与设备登记，再同步托管节点。已登录的账号不会被替换
