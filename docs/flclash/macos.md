---
description: 在 macOS 13 及以上手动更新 FlClash for oixCloud，核对安装包，区分开发者验证提示和恶意软件警告
---

# macOS 手动更新与首次打开

**FlClash for oixCloud 0.9.5 正式版（构建号 `2026122223`）需要手动安装**。即使旧版也显示 0.9.5，只要构建号较早，就要重新下载安装包。此版改用 Ad-hoc 签名，未使用 Apple 开发者证书，也未经 Apple 公证。旧版无法在应用内自动替换为此版本

## 选择安装包 {#download}

在苹果菜单 →「关于本机」查看 macOS 版本和[芯片类型](https://support.apple.com/zh-cn/116943)。以下两个安装包仅适用于 **macOS 13 及以上**，本次没有 macOS 12 兼容包

| 「关于本机」显示 | 从 [0.9.5 正式发行页](https://github.com/pickrui/FlClash/releases/tag/v0.9.5) 下载 |
| --- | --- |
| 「芯片」一栏显示 Apple 芯片 | [Apple 芯片版（ARM64）](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-arm64.dmg) |
| 「处理器」一栏显示 Intel | [Intel 版（x64 / AMD64）](https://github.com/pickrui/FlClash/releases/download/v0.9.5/flclash-macos-amd64.dmg) |

请使用刚下载的 DMG，旧安装包可能同名。要校验 SHA-256，在「终端」输入 `shasum -a 256`，留一个空格，把 DMG 拖入窗口，按回车。对照发行页 `SHA256SUMS` 里对应架构的文件，文件名前的 64 个字符应逐一相同。若不一致，请停止安装

::: details 查看两个 DMG 的 SHA-256 校验值（构建号 2026122223）
```text
flclash-macos-arm64.dmg
b3f77256a279edd238cfdf56db9181ebacc35de52a28c570ef442225f07e9733

flclash-macos-amd64.dmg
285190ea7fa9a8dca5279a1e240664bf4b9b61ffbd15d594cc8c05c474fa5897
```
:::

## 覆盖安装 {#install}

1. 旧版仍能打开时，可先在「工具 → 备份与恢复」[备份个人设置](/flclash/backup)，然后断开连接，从菜单栏退出应用。旧版已打不开或被移除时，直接进行下一步，无需恢复旧文件
2. 打开新 DMG，将 **FlClash for oixCloud** 拖到「应用程序」。如提示已有同名应用，确认是同一款客户端后选「替换」。无需卸载、清除数据或另外安装 oixCloud Helper
3. 从「应用程序」打开新装的应用。若被阻止，先看下方的提示分类。成功打开后，在「关于」确认显示 `v0.9.5+2026122223`，再检查当前账户和配置并连接

## macOS 阻止打开时 {#blocked}

::: danger 提示「将损坏你的电脑」「包含恶意软件」「已损坏」，或系统已自动移到废纸篓
停止安装该文件，不要从废纸篓还原，也不要尝试放行。请在[服务单](https://oixcloud.com/user/ticket)中提供 macOS 版本、芯片类型、安装包文件名、下载渠道和提示原文。截图只需截取提示框，遮住个人信息。请勿发送带参数的下载链接、令牌或订阅地址
:::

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
