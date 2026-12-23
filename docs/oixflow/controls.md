# Apple Watch、控制中心与小组件

先在 iPhone 打开 oixFlow，添加配置，完成[首次 VPN 授权](/oixflow/connect)并测试连接。自签时需要保留对应组件，并为每个组件匹配[包名和描述文件](/oixflow/connect#bundle-id)。组件未安装时，系统不会显示相应入口

## 在手表上控制 iPhone {#watch}

1. 使用已配对且运行 watchOS 11 或以上版本的 Apple Watch。若表上没有 oixFlow，在 iPhone 的「Watch → 我的手表」查找[可用 App](https://support.apple.com/zh-cn/109023)，列出 oixFlow 时点「安装」
2. 在手表打开 oixFlow，等待「正在与 iPhone 同步」完成。点下方配置名，在「配置」中选择节点或代理链。直接选择组内当前节点会固定到该节点
3. 点电源开关，在 iPhone 确认 VPN 状态和当前选择。手表控制的是配对手机的连接。列表显示不全时用手机选择，无法同步时打开手机 App 并在手表点「重试」

## 添加控制中心按钮 {#controls}

在 iPhone 或 iPad 打开控制中心，点左上角「＋ → 添加控制」，搜索 oixFlow。需要时按系统提示解锁

<figure class="guide-figure">
  <a href="/illustrations/oixflow-controls-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="区分连接开关、全局模式和直连模式">
    <img src="/illustrations/oixflow-controls-zh.svg?v=20261223-4" alt="区分连接开关、全局模式和直连模式" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

| 控制 | 打开 | 关闭 |
| --- | --- | --- |
| oixFlow 开关 | 连接 | 断开 |
| 切换模式 | 全局 | 规则 |
| 直连模式 | 直连 | 规则，不会恢复之前的全局模式 |

若网关检测强制直连，先在 App 核对网络状态，无法直接切回规则或全局。切换后用新连接验证出口

## 在主屏幕查看状态 {#widget}

长按主屏幕空白处，点「编辑 → 添加小组件」，选择 oixFlow 的「连接状态」，选小号或中号并添加。使用播放或停止按钮控制连接。看到「过期」时回到 App 确认真实状态

[Apple 控制中心说明](https://support.apple.com/zh-cn/guide/iphone/iph59095ec58/ios) · [添加小组件](https://support.apple.com/zh-cn/118610)
