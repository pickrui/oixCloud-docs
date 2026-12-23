---
description: "配置脚本触发方式，测试手动运行并使用快捷指令控制连接"
---

# 自动化与按需连接

适用于 iPhone / iPad

## 始终开启

「设置」中的「始终开启」使用系统按需 VPN 行为，让系统按条件建立连接。启用后观察锁屏、切换 Wi-Fi 与蜂窝后的状态

若需要某些网络直连，先查看 [网络预设](/oixflow/networks)。排查系统按需连接时，临时关闭相关选项并记录结果，避免与其他 VPN 的按需规则同时启用

## 自动化脚本

<figure class="guide-figure">
  <a href="/illustrations/oixflow-automation-zh.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="oixFlow · 设置脚本触发方式">
    <img src="/illustrations/oixflow-automation-zh.svg?v=20261123-1" alt="oixFlow · 设置脚本触发方式" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 进入「设置 → 自动化」，新建脚本
2. 填写名称，按脚本原作者要求选择客户端类型
3. 设置手动、定时或支持的网络事件触发方式
4. 在 JavaScript 栏粘贴可信代码，按脚本要求填写参数和超时。先开启「手动」并保存，连接 VPN 后点「立即运行」。关闭手动触发时不会显示该按钮
5. 在「最近运行」或「活动 → 脚本」核对结果。若一直超时，检查脚本是否按所选客户端的 API 调用 `$done()` 结束执行。测试通过后再开启自动触发

脚本在 VPN 扩展内运行，VPN 未连接时不要期待定时任务继续执行。脚本需要正确结束；定时规则匹配时，仍在运行的同一脚本不会叠加执行

## 快捷指令

在快捷指令中添加「连接」或「断开连接」，连接动作可先选择节点或代理链，并在 VPN 建立后继续下一步。「刷新订阅」可刷新指定订阅；刷新全部订阅时还会检查订阅的规则集、模块和 MITM 规则集。需要判断是否快到期时，可读取第三方订阅提供的到期日和剩余流量

自动化脚本与 HTTP 请求/响应重写是不同入口，修改网页流量请使用 [模块](/oixflow/modules) 或 [MITM](/oixflow/mitm)

脚本可主动访问网络，只使用可信来源，并在填写账号或 Cookie 前确认脚本用途
