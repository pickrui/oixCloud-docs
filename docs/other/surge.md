---
description: 在 Surge Mac 直接导入 AnyTLS Fusion 订阅，或安装 oixCloud Helper 接入托管节点
---

# oixCloud Helper 与 Surge

相关教程　[Surge iPhone / iPad](/other/surge-ios) · [第三方 Apple TV 配置](/other/apple-tv)

使用 AnyTLS Fusion 时可[直接导入订阅](/other/surge-fusion#native-fusion)。使用托管 IXP 等专用线路时，请安装 [oixCloud Helper](#downloads)

**切换前**，记下 Surge 当前配置名称，导出并确认能恢复。只想添加节点、保留自己的规则时，使用[本地节点列表](/other/surge-routing#keep-profile)。已安装 Helper 可直接[接入并验证](/other/helper-surge#apply-helper)

## oixCloud Helper 下载与系统要求 {#downloads}

oixCloud Helper 在本机连接托管节点，Surge 通过 Helper 的本地代理端口转发流量。它也支持 Linux，不是 iPhone / iPad 的 `.sgmodule` 模块

Helper 的系统要求与 FlClash for oixCloud 不同，不要混用安装包

| macOS | 处理器 | 完整应用 ZIP |
| --- | --- | --- |
| 14 及以上 | Apple Silicon | `oixcloud-helper-arm64.zip` |
| 14 及以上 | Intel | `oixcloud-helper-amd64.zip` |
| 12 / 13 | Apple Silicon 与 Intel 通用 | `oixcloud-helper-legacy.zip` |

首次使用可直接[下载启动包 ZIP](https://github.com/pickrui/oixcloud-external-proxy-program/archive/refs/heads/main.zip)，启动器会自动选择版本。手动安装应用时才需要在[发行页](https://github.com/pickrui/oixcloud-external-proxy-program/releases/latest)按上表选文件。只用独立命令的用户可查看[对应架构的命令文件与校验步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#手动安装应用或独立命令)

macOS 11 不受支持，Legacy 尚未经过充分实机验证。Surge Mac 当前稳定版要求 macOS 12.0 及以上，下载见 [Surge 官网](https://nssurge.com/)，系统下限见 [官方更新源](https://nssurge.com/mac/latest/appcast-signed.xml)

::: warning 从 v0.1.6 或更早版本升级
macOS Helper 从 v0.1.7 起更换签名，旧更新器和启动器无法验证。右键菜单栏图标，选「退出 oixCloud Helper」，**不要点「注销」，否则会清除自动端口映射**。保留原配置路径、设备标识和数据目录。启动包或手动安装用户需重新下载启动包或手动替换一次，以后可用内置更新。旧令牌若只存在钥匙串中，升级后用原账户重新登录，核对席位与映射。见[旧版迁移步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#从旧版迁移)
:::

## 安装和登录

先备份当前 Surge 配置，首次登录向导可能直接切换配置

1. 选择一种安装方式。使用启动包时解压并双击 `启动 oixCloud.command`，首次使用可选「常驻启动」。手动安装时先核对发行页的 SHA-256，再解压相应的应用 ZIP，打开 `oixCloud Helper.app`。已有 Homebrew 安装的用户请沿用[原启动方式](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-安装)
2. 确认菜单栏出现 oixCloud 图标。若已安装，只需[检查更新](#update-helper)，无需再启动另一份 Helper
3. 左键点按菜单栏的 oixCloud 图标，在控制面板选「概览 → 登录」。用邮箱和密码登录，或粘贴在网站[新增时显示的完整 Access Token](/account/access-tokens#manual-token)。已有账户也可点「使用 Google 登录」，在这台 Mac 的浏览器中选择相同邮箱
4. 用网站账户登录的团队成员先[选择团队套餐](#team-plan)，再等节点加载。若出现「开始使用」，可直接选接入模式并点「接入 Surge」。刚开通套餐或仍看不到节点时，点控制面板底部的刷新箭头「更新节点」

登录成功后 Helper 即可获取托管节点，不需要批准设备；首次登录时账户会收到新设备登录提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)

### macOS 反复拦截 Helper {#helper-alert}

如果警告中出现 `oixcloud-external-proxy-program`，可能是以前设置的常驻服务在尝试启动。仅凭文件名无法确认来源。若提示含有恶意软件、文件已损坏或已移到废纸篓，请保留拦截，不要还原文件或重新运行启动器

**仅在不再使用独立 Helper 时**，请先让 Surge 或其他客户端切回不依赖 Helper 的配置。新旧版本可能共用启动项，停用后依赖本地映射端口的节点会断开。保留 Helper 的配置和数据，不要点「注销」

- **通过启动器或菜单栏设置了自动启动**　在「系统设置 → 通用 → [登录项与扩展](https://support.apple.com/zh-cn/guide/mac-help/mh15189/mac)」中，只移除能确认属于 oixCloud Helper 的登录项，或关闭它的后台运行开关
- **通过 Homebrew 服务启动**　在终端执行 `brew services stop oixcloud-external-proxy-program`，停止服务并取消登录时启动

停用后重启 Mac，在打开代理应用前观察是否仍有警告。仍需使用 Helper、无法确认启动项或仍有弹窗时，请[提交服务单](/help/support)，附上提示原文和已知的安装方式。请勿删除 FlClash for oixCloud 的 `FlClashHelperService`

## 更新 Helper {#update-helper}

右键点按菜单栏的 oixCloud 图标，在「工具」查看当前运行版本。**「检查更新」查看程序新版本，「更新节点」刷新节点列表**

- **Homebrew 安装，v0.1.10 起**　选择「工具 → 检查更新」，等索引刷新。点「立即更新」才会安装，点「稍后」可保留当前版本。如果 Homebrew 已安装新版，点「立即重启」即可切换。版本号相同也可能有配方修订
- **Homebrew 安装，早于 v0.1.10**　依次运行 `brew update` 和 `brew upgrade oixcloud-external-proxy-program`。成功后，原来通过服务运行的执行 `brew services restart oixcloud-external-proxy-program`，手动启动的退出后按原命令重新打开。详见 [Homebrew 安装与服务](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/configuration.md#homebrew-安装)
- **启动器或手动安装**　v0.1.7 及以上选择「工具 → 检查更新」。如果菜单已显示「更新…」，直接点该项，按提示安装并重启。更早版本先按[旧版迁移说明](#downloads)操作

**已安装但仍显示旧版？** 先完成登录或结算，保存固定端口和节点筛选修改。右键打开「工具」，点「已安装 v…，点击重启」。重启后核对版本、套餐与端口。若提示校验失败，保留当前进程，按[更新排错步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#更新失败)核对安装来源后再重试

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team-member#sign-in)**：在 Helper「概览 → 登录」粘贴 Token，等节点刷新后接入 Surge。无需切换套餐，以下切换步骤仅适用于网站账户

左键点菜单栏图标，在「账户」选择[团队席位](/account/team-member#switch)或「个人套餐」。等节点更新，核对端口映射，再到「接入 → 接入 Surge」更新配置。席位不可用时不会自动改用个人套餐

<figure class="guide-figure">
  <a href="/illustrations/helper-team-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在 Helper 选择团队席位">
    <img src="/illustrations/helper-team-zh.svg?v=20261213-2" alt="在 Helper 选择团队席位" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 团队模式下的规则来源 {#team-rules}

在「接入 → 生成规则」核对当前来源

| 显示 | 实际行为 |
| --- | --- |
| 团队基础规则 | 网站账户选了团队席位。Helper 自身和三个私网网段默认直连，其他流量交给 `Proxy` 组。刷新节点不会复制个人套餐规则 |
| 团队订阅 | 使用团队 Token 登录，按团队订阅下发的规则运行 |

<figure class="guide-figure">
  <a href="/illustrations/helper-team-rules-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="从生成规则判断团队规则来源">
    <img src="/illustrations/helper-team-rules-zh.svg?v=20261223-3" alt="从生成规则判断团队规则来源" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

要补少量例外，用 [custom.conf](/other/surge-routing#routing-rules)。要保留自己的整份 Surge 配置，用[本机节点列表](/other/surge-routing#keep-profile)，直接改托管文件会在刷新时被覆盖

[下一步：选择接入模式并验证 Surge](/other/helper-surge)
