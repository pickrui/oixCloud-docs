---
description: 从失败连接创建临时分流，导入分流模块并检查规则优先级
---

# 临时分流、分流模块与规则测试

以下按 FlClash for oixCloud v0.9.5 的入口操作。先确认当前配置，在规则模式下用新连接验证每次修改

## 暂时改一个网站的出口 {#temporary}

1. 打开「请求 → 连接」，搜索域名，点开一条连接，选右上角「⋯ → 临时分流」。旁边的「添加规则」用于长期规则
2. 在「添加规则」核对匹配条件，优先选准确域名。选择当前配置的策略组或直连等内置目标，点「确定」
3. 在弹出的「时长」中选 15 分钟、1 小时、本次连接或手动取消前，选定后自动保存。「本次连接」只在当前配置运行时可选，停止代理时失效。关闭旧连接，重新访问并核对命中规则和出口
4. 到「工具 → 临时分流」检查当前配置。确认需要长期使用时选「转为永久规则」，否则点「移除」，再用新连接检查原路线

<figure class="guide-figure">
  <a href="/illustrations/flclash-temporary-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="从连接详情设置域名、出口和时长">
    <img src="/illustrations/flclash-temporary-zh.svg?v=20261223-3" alt="从连接详情设置域名、出口和时长" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 让一组规则一起启停 {#modules}

1. 打开「工具 → 分流模块 → ＋」，选「新建本地模块」或从剪贴板、文件、URL 导入。只使用可信的静态规则。远程来源用可直接访问的公开 HTTPS 地址，不带登录信息、查询参数或重定向。不要填写自己的订阅链接
2. 按预览中的行号检查跳过的内容。出口可用 `DIRECT`、`REJECT` 等内置动作或当前已应用配置的策略组，不能直接填单个节点名。**只要一个出口不可用，整个模块都会跳过**。切换配置或重命名组后重新检查
3. 保存并启用模块，多个模块按希望的优先级排序。重新访问目标，在连接详情检查结果。要临时撤销这组规则，关闭模块
4. 保持远程来源时，可检查更新并预览变动。**直接改写远程模块内的规则并确认保存会转为本地模块**，以后不再从原网址更新

<figure class="guide-figure">
  <a href="/illustrations/flclash-modules-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="导入分流模块前检查规则和目标">
    <img src="/illustrations/flclash-modules-zh.svg?v=20261223-3" alt="导入分流模块前检查规则和目标" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 为什么命中了另一条规则 {#order}

叠加覆写时，按从前到后的顺序检查。先命中的规则生效，具体以[运行时配置](/flclash/profiles#history)为准

1. 已启用的 WebRTC 或 QUIC 阻断
2. 临时分流，新的在前
3. 已启用的分流模块，再到启用的 MITM 规则
4. 附加规则、个人规则、Tailscale 自动路由、保留的原配置规则。自动路由会插在个人规则末尾的 `MATCH` 前

桌面端还有[已识别 BT 程序直连](/flclash/rules#bittorrent-direct)等专门处理。要为单份订阅保留例外，见[叠加覆写](/flclash/rules#website-rule)

## 用同一条连接检查改动 {#rule-test}

- **检查当前命中**。在连接详情的「⋯」中打开「规则匹配测试」，或到「工具 → 规则匹配测试」，填写域名、目标 IP、端口、协议或进程等已知条件，点「测试匹配」。工具只模拟已加载的规则，不查 DNS、不连接网站，也不会替自动组选节点
- **排查保存的配置**。当前使用非 oixCloud 配置时，可以打开「工具 → 规则冲突分析」。分析会运行已启用的覆写脚本，请先核对脚本来源。查看重复、被前置规则覆盖和引用失效的条目。分析不会应用配置，也不会展开规则集
- **验证修复**。修正目标或顺序，保存并应用，再用相同条件测试。最后重新打开网站，在「请求」确认实际出口和连接结果

<figure class="guide-figure">
  <a href="/illustrations/flclash-rule-test-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="模拟已加载的规则并核对匹配结果">
    <img src="/illustrations/flclash-rule-test-zh.svg?v=20261223-3" alt="模拟已加载的规则并核对匹配结果" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>
