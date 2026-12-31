---
description: 在 macOS 13 及以上手动更新 FlClash for oixCloud，核对安装包，区分开发者验证提示和恶意软件警告
---

# macOS 手动更新与首次打开

**FlClash for oixCloud 0.9.5 正式版需要手动安装**。更新时请从正式发行页重新下载 DMG，即使旧版也显示 0.9.5。此版使用 Ad-hoc 签名，未使用 Apple 开发者证书，也未经 Apple 公证

**已收到恶意软件或文件损坏警告，或文件已被系统移到废纸篓？** 请停止安装，直接查看[如何处理安全警告](#blocked)

## 选择安装包 {#download}

在苹果菜单 →「关于本机」查看 macOS 版本和[芯片类型](https://support.apple.com/zh-cn/116943)。以下两个安装包仅适用于 **macOS 13 及以上**，本次没有 macOS 12 兼容包

| 「关于本机」显示 | 从 [0.9.5 正式发行页](https://github.com/pickrui/FlClash/releases/tag/v0.9.5) 下载 |
| --- | --- |
| 「芯片」一栏显示 Apple 芯片 | [Apple 芯片版（ARM64）](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-arm64.dmg) |
| 「处理器」一栏显示 Intel | [Intel 版（x64 / AMD64）](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-amd64.dmg) |

请使用刚下载的 DMG，旧安装包可能同名。要校验 SHA-256，在「终端」输入 `shasum -a 256`，留一个空格，把 DMG 拖入窗口，按回车。对照发行页 `SHA256SUMS` 里对应架构的文件，文件名前的 64 个字符应逐一相同。若不一致，请停止安装

::: details 查看两个 DMG 的 SHA-256 校验值
```text
flclash-macos-arm64.dmg
ba6a35cf7780dbcd8fc5f71cf96ce40a4cb6f06afdf0b8702d140ec73db47da3

flclash-macos-amd64.dmg
d90ef7b1c656bf9a773b558f363115013988d4a9e264a30146cdf37393aa15d4
```
:::

## 覆盖安装 {#install}

1. 旧版仍能打开时，可先在「工具 → 备份与恢复」[备份个人设置](/flclash/backup)，然后断开连接，从菜单栏退出应用。若 macOS 提示安全风险，请先[核对警告内容](#blocked)。没有安全警告且旧版已打不开或已移除时，可跳过备份，无需恢复旧文件
2. 打开新 DMG，将 **FlClash for oixCloud** 拖到「应用程序」。如提示已有同名应用，确认是同一款客户端后选「替换」。无需卸载、清除数据或另外安装 oixCloud Helper
3. 从「应用程序」打开新装的应用。若被阻止，先看下方的提示分类。成功打开后，在「关于」确认显示 `v0.9.5`，再检查当前账户和配置并连接

如果应用已打开并明确提示[原配置的加密密钥缺失或无效](#missing-key)，请按下方说明处理，无需反复覆盖安装

## macOS 阻止打开时 {#blocked}

::: danger 提示「将损坏你的电脑」「包含恶意软件」「已损坏」，或系统已自动移到废纸篓
停止安装，不要从废纸篓还原或尝试放行。即使 SHA-256 一致，也请保留系统拦截。无需为截图重新下载或再次打开文件
:::

请在[服务单](https://oixcloud.com/user/ticket)中注明 macOS 版本和芯片类型，分开填写以下信息。请勿发送带参数的下载链接、令牌或订阅地址

- **弹窗中的文件名**　提供提示原文，尤其是引号里的名称。说明警告最早出现在哪一步，例如打开 DMG、启动应用或开启虚拟网卡。如有截图，请只保留提示框并遮住个人信息
- **下载的安装包名**　提供 DMG 文件名、下载渠道和大致时间。新旧安装包可能同名。原 DMG 还在时，可附上 SHA-256，或在访达中选中文件，按 **Command + I** [显示简介](https://support.apple.com/zh-cn/guide/mac-help/mchlp1774/mac)，只抄下「大小」中的字节数。文件已移除就跳过这一步

**没有打开应用也反复弹窗时，请先看引号里的名称**。安装包大小相同不能确认文件内容相同，也不能据此解除拦截

- `FlClashHelperService` 是 FlClash for oixCloud 的虚拟网卡后台服务，可能在主程序退出后仍由系统启动。保留系统拦截，不要反复开启虚拟网卡或重装服务。请在服务单中说明是否在重启 Mac 后、打开应用前就出现提示
- `oixcloud-external-proxy-program` 属于独立的 oixCloud Helper。仅在确认不再使用它时，按[独立 Helper 的启动项说明](/other/surge#helper-alert)操作。这些步骤不适用于 `FlClashHelperService`

<figure class="guide-figure">
  <a href="/illustrations/flclash-macos-alerts-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="先辨认 macOS 的安全提示">
    <img src="/illustrations/flclash-macos-alerts-zh.svg?v=20261223-1" alt="先辨认 macOS 的安全提示" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>提示分类示意 · 实际措辞随 macOS 版本变化</figcaption>
</figure>

### 仅提示无法验证开发者或 Apple 无法检查是否含有恶意软件 {#open-anyway}

这类提示表示 Apple 未能验证应用。只有在确认下载来源可信、核对文件无误，并愿意承担运行未经公证软件的风险时，才按以下步骤单独允许此应用打开

1. 从「应用程序」尝试打开 **FlClash for oixCloud**。看到上述验证提示后，点「完成」或「取消」
2. 在约一小时内打开苹果菜单 →「系统设置 → 隐私与安全性」，向下滚动到「安全性」
3. 确认被阻止的应用名称是 **FlClash for oixCloud**，点「仍要打开」，按 Mac 的提示验证身份并确认打开

<figure class="guide-figure">
  <a href="/illustrations/flclash-macos-open-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="仅在核实来源与文件后确认打开">
    <img src="/illustrations/flclash-macos-open-zh.svg?v=20261223-1" alt="仅在核实来源与文件后确认打开" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

看不到「仍要打开」时，先核对提示原文。若已超过一小时，可从「应用程序」再尝试打开一次。公司或学校管理的 Mac 请联系管理员。仍然没有此选项时，请[提交服务单](/help/support)，不要关闭系统安全保护

参阅 Apple 的[打开来自未知开发者的 Mac App](https://support.apple.com/zh-cn/guide/mac-help/mh40616/mac)和[不同安全提醒的含义](https://support.apple.com/zh-cn/102445)

## 登录时要求访问钥匙串 {#keychain}

若同时出现[恶意软件或损坏警告](#blocked)，请停止操作。单独出现钥匙串提示时，先核对请求的应用和钥匙串项目

1. 确认是自己刚从「应用程序」打开或登录的官方 FlClash for oixCloud。托管设备的项目名可能显示为 `com.oixcloud.clash.managed-device`。来源不明时点「拒绝」
2. 若系统要求「登录」钥匙串密码，通常填写这台 Mac 的本地登录密码。请勿填写 oixCloud 网站密码。确认来源后可点「允许」授权本次访问，再检查节点能否刷新
3. 如果密码不被接受或反复提示，先按 [Apple 钥匙串说明](https://support.apple.com/zh-cn/guide/keychain-access/kyca1242/mac)核对。不要清空钥匙串或改名配置目录。联系支持时说明出现在哪一步，附「关于」中的完整版本和构建号，不要发送密码

## 提示「原配置的加密密钥缺失或无效」 {#missing-key}

仅在「恢复本地配置」明确提示「原配置的加密密钥缺失或无效」时继续。其他错误也可能只有「重试」和「退出」两个按钮，请按提示排查，不要改名资料目录

先点「退出」，确认使用原来的 Mac 和 macOS 用户。若要找回旧配置，请先检查故障前的系统备份。重试或重装无法重新生成丢失的原密钥

::: warning 仅在接受重新配置后继续
以下步骤会让应用另建本机资料。原目录会保留，但改名无法解密旧配置。请先确认有可用的加密备份和重新导入订阅的途径。不要清理钥匙串、删除偏好设置或把资料目录发给他人
:::

1. 完全退出 FlClash for oixCloud。在访达按 **Shift + Command + G**，输入 `~/Library/Application Support/` 并回车
2. 仅将 `com.oixcloud.clash` 文件夹改名为 `com.oixcloud.clash-old`。若重名，换一个未使用的名字，不要合并。找不到原文件夹就停止操作
3. 重新打开应用。部分偏好和登录状态可能保留。若已登录，在「oixCloud」中点「刷新节点」，否则先[重新登录](/flclash/connect#managed-login)。普通订阅从原来源导入，或从可用的[应用备份](/flclash/backup)恢复
4. 如仍显示原提示，保留改名后的目录，在[服务单](/help/support)中说明停在哪一步并附提示原文
