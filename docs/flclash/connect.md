---
description: "选择 FlClash for oixCloud 安装包，登录个人或团队套餐并连接"
---

# 登录与首次连接

适用于 FlClash for oixCloud；上游通用版的账户入口与本教程不同，请从 [软件中心](https://oixcloud.com/client) 下载

[下载与安装](#downloads) · [已安装，直接登录](#managed-login) · [启动代理](#start-proxy) · [Android TV](/flclash/android-tv)

**使用 Mac？** 请看[手动更新到 0.9.5 与首次打开说明](/flclash/macos)，旧版同样显示 0.9.5 时，请核对构建号 `2026122815`

## Windows、macOS、Android 与 Linux 下载要求 {#downloads}

优先从 [软件中心](https://oixcloud.com/client) 下载；也可使用本分支的 [最新 GitHub 发行页](https://github.com/pickrui/FlClash/releases/latest)，不要误装其他分支的通用版

| 系统 | 要求 | 安装包选择 |
| --- | --- | --- |
| Windows | Windows 10 及以上，64 位系统 | Intel / AMD 用 `amd64`（x64），ARM 设备用 `arm64`；`.exe` 为安装版，`.zip` 为便携版 |
| macOS | 普通版要求 macOS 13.0 及以上 | Apple Silicon 用 `arm64.dmg`，Intel 用 `amd64.dmg` |
| Android | v0.9.5 支持 Android 7.0（API 24）及以上 | 通常选 `arm64-v8a.apk`；32 位系统选 `armeabi-v7a.apk`，x86_64 设备或模拟器选 `x86_64.apk` |
| Linux | 64 位图形环境、glibc 2.35 及以上、GTK 3 等运行库 | 按 `uname -m` 选择 `amd64` / `arm64`，再选 `.deb`、`.rpm` 或 AppImage；ARM64 的 RPM / AppImage 可在 GitHub 发行页获取 |

**macOS 12 Monterey** 无法使用 v0.9.5 构建 `2026122815`。该发行页仅提供 macOS 13 及以上安装包，没有 `macos12` 兼容包

Linux 的 DEB 包声明依赖 `libgtk-3-0` 和 `libsecret-1-0`，应由包管理器安装依赖；RPM / AppImage 也仍需要兼容的系统运行库。AppImage 不会绕过 glibc 要求，只有 SSH 的服务器请看本页 [后台与服务器运行](#headless)

下载后用同一发行页的 `SHA256SUMS` 核对文件

### 下载后怎么安装？ {#install}

- **Windows**：双击 `.exe` 完成安装，从开始菜单打开。便携版先完整解压 `.zip`，在解压目录运行应用，保留同目录的文件。Windows 缺少运行库时见 [DLL 修复](/flclash/windows-dll)
- **macOS**：打开磁盘映像，将应用拖入「应用程序」，再按[首次打开说明](/flclash/macos)操作
- **Android**：用系统安装器打开 APK。若提示来源权限，只给本次使用的安装工具授权，安装后撤销。电视请看[遥控器操作](/flclash/android-tv)
- **Linux**：`uname -m` 显示 `x86_64` 选 `amd64`，`aarch64` 选 `arm64`。用系统软件安装器打开匹配发行版的 DEB 或 RPM。AppImage 需先在文件属性的权限中允许执行，再双击运行

<span id="managed-login"></span>

## 导入账户配置

1. 打开应用，进入「oixCloud」页面。若没有这个入口，先确认安装的是 FlClash for oixCloud
2. 默认用邮箱和密码登录。已有 oixCloud 账户也可选「使用 Google 登录」，或在表单底部切换到 Access Token 后粘贴完整令牌。[Google 登录步骤](/account/client-sign-in#google-client-login)
3. 用网站账户登录的团队成员先[选择团队套餐](#team-plan)。等托管配置下载完成，在「配置」确认已选中 oixCloud，再到「代理」选择节点或策略组。日常使用保持「规则」模式

<figure class="guide-figure">
  <a href="/illustrations/flclash-login-zh.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 登录账户">
    <img src="/illustrations/flclash-login-zh.svg?v=mobile-1" alt="FlClash for oixCloud · 登录账户" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

新设备首次登录会收到账户提醒，成功后即可使用套餐内的节点。个人 Access Token 需在网站[新增并保存完整令牌](/account/access-tokens#manual-token)，只显示一次。只想导入自己的订阅，可直接按[普通订阅导入步骤](/flclash/import-nodes#other-subscription)操作

管理员直接发放[团队 Token](/account/team-member#sign-in)时，选「Access Token」粘贴即可，无需注册、生成个人令牌或另选席位。账户页分别显示成员用量与团队共享流量，席位暂停时联系管理员

套餐或筛选变动后，在「oixCloud」页点「刷新节点」。旧版若分开显示「刷新」和「同步」，选「同步」

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team-member#sign-in)**：在 oixCloud 登录页选「Access Token」，登录后等待托管配置下载。无需切换套餐，以下切换步骤仅适用于网站账户

切换会移除旧的托管配置并重新同步。先断开连接，用[已加入团队的账户](/account/team-member#join)登录，在「oixCloud」页直接点团队或「个人套餐」。勾号表示当前选择。等同步完成，在「配置」核对选中的托管配置，再选节点并启动。团队模式下不显示个人节点筛选

<figure class="guide-figure">
  <a href="/illustrations/flclash-team-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在账户页切换团队套餐">
    <img src="/illustrations/flclash-team-zh.svg?v=20261213-2" alt="在账户页切换团队套餐" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

<span id="start-proxy"></span>

## 让应用使用代理

- **桌面**：在仪表盘开启「系统代理」，出站选「规则」，再点「状态」卡片的播放按钮。浏览器能用但游戏没有请求时，检查游戏是否忽略系统代理，必要时开启「虚拟网卡」并授权
- **Android**：先在「工具 → 进阶配置 → 网络」开启「VPN」，再回仪表盘点播放并允许系统请求。确认「工具 → 访问控制」包含目标应用。需要时设置[开机自启](/flclash/android#start-on-boot)

<span id="操作示意"></span>
<span id="illustrated-steps"></span>

<figure class="guide-figure">
  <a href="/illustrations/flclash-connect-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 仪表盘启动与接管">
    <img src="/illustrations/flclash-connect-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 仪表盘启动与接管" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

确认「出站」为「规则」，重新打开目标应用，[按平台验证接管](/flclash/capture#mode)

仪表盘顶部的状态按钮可查看内核状态。支持应用内更新的版本也会在这里显示下载进度；点开状态卡后，可以切换卡片查看更新是否已准备好安装

在「工具」搜索常用设置并收藏。桌面端可从托盘或菜单栏切换配置和节点、恢复自动选择、打开网络自检或查看失败连接。更换版本请看[更新通道与回退](/flclash/beta#channel)

## 验证连接

先访问目标网站，在[请求 → 连接](/flclash/diagnostics#other-platforms-and-routing)搜索域名，看命中规则指向哪个组。在「代理」中打开对应手动组并点选成员，再建立新连接核对[实际出口](/start/verify-connection)。也可以设置[自动组的首选节点](/flclash/proxies#choose-outbound)。套餐或节点变化后刷新托管配置

登录失败时保留原始报错与客户端版本，先排查网络、系统时间及账户状态

Windows 启动提示找不到 DLL 时，先按 [缺少 DLL 修复](/flclash/windows-dll) 核对具体文件和运行库

## Google 登录排查

没有按钮、浏览器未返回、流程超时或邮箱未注册时，按统一的 [Google 登录排查](/account/client-sign-in#google-troubleshooting) 处理

## 无图形界面与后台运行 {#headless}

FlClash for oixCloud 是图形客户端，常规桌面安装包没有独立的纯命令行运行模式。根据设备环境选择下面的方式

### 已有桌面环境，希望后台运行

1. 先在界面登录账户、同步托管配置并验证连接
2. 打开「常规 → 启动与后台」，开启「自启动」「静默启动」「自动运行」
3. 下次随系统自启动时，应用在后台启动并自动运行代理；需要操作时从托盘或菜单栏打开窗口

`--silent-launch` 只用于静默启动，并且需要同时开启「静默启动」设置，仍然依赖图形环境，不能用于只有 SSH 的服务器

### Linux 服务器或 NAS，希望通过浏览器操作

可使用 FlClash for oixCloud 的 Docker 镜像，在另一台设备的浏览器中登录和管理。宿主机无需本地桌面，容器内部仍运行图形客户端；部署步骤见 [FlClash for oixCloud Docker 教程](https://github.com/pickrui/FlClash/blob/main/docker/README_zh_CN.md)

::: warning 浏览器管理界面的访问范围
浏览器管理界面默认没有鉴权，不要直接暴露到公网。容器中的系统代理或虚拟网卡不会自动接管宿主机或其他局域网设备的流量，需按 Docker 教程单独配置代理端口与访问范围
:::

### 只有 SSH，希望使用纯命令行

可使用 oixCloud Helper 的公开 Docker 镜像，通过配置文件提供代理端口。按 [Helper Linux 与运行诊断](/other/helper-linux) 完成配置检查、启动和连接验证；Helper 的端口映射不等同于 FlClash for oixCloud 的规则分流与虚拟网卡接管
