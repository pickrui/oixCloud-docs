# oixClash 独立订阅：筛选、合并与分流 {#subscriptions}

如果只想把一个网站分到指定策略组，直接给这份订阅加[本机优先规则](#local-rules)，不必重新导入。用 oixCloud 登录时，请改用[账号自定义规则](/other/oixclash-rules)

以下功能需要 v0.0.52 或更新的插件和[配套内核](/other/oixclash#updates)。先按 [OpenWrt](/other/oixclash-openwrt#subscription) 或[梅林](/other/oixclash-merlin-connect#subscription)的步骤导入，再回到「独立订阅」列表

## 只保留需要的节点 {#merge}

想把两份订阅的节点放在一起，或只保留某一份里的部分节点，先确认列表还有空位。**两种合并都只复制节点，不沿用原策略组和规则**。新配置使用 `Proxy` 组和 `MATCH,Proxy`，不会改写原订阅

1. 勾选一份或多份订阅旁的「来源」，打开「合并或筛选节点」，填「副本名称」
2. 可选填「名称包含」和「排除名称」。例如包含 `Tokyo`、排除 `Test`，会保留名字里有 Tokyo 但没有 Test 的节点，不区分大小写
3. 按下表选择生成方式。**切换配置会中断连接**，先关闭服务，再对新配置点「使用」，确认「当前使用」后重新启用并测试

| 选择 | 何时更新 |
| --- | --- |
| 生成副本 | 固定为当前节点，原订阅变化后需要重新生成 |
| 动态合并 | 选 1–3 份来源，不能嵌套动态合并。创建时用已保存的节点，点「更新订阅」时重新下载远程来源，本地来源仍用路由器保存的节点 |

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-merge-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="筛选节点并选择合并方式">
    <img src="/illustrations/oixclash-openwrt-merge-zh.svg?v=20261223-1" alt="筛选节点并选择合并方式" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

每次生成占用 1 个名额，合计最多 8 份配置。每份合并结果最多 1000 个节点、1 MiB。列表中可「重命名」；用量和到期时间仅在服务商提供相应信息时显示，以最近一次成功更新为准

动态合并的每日更新默认关闭。单独开启后，只要该合并配置正在运行，即使原订阅已关闭每日更新，也会重新获取远程节点。任一来源下载或校验失败时保留原配置

**删除来源前**，先在引用它的动态合并配置上点「解除关联」，保留当前节点并停止跟随来源更新。要删除正在使用的配置，先停用服务并切换到其他来源

## 只给这份订阅添加本机优先规则 {#local-rules}

规则模式下按 **[启用的覆写模块](/other/oixclash-overrides#rules) `+rules` → 本机优先规则 → 远程规则集 → 原订阅规则** 顺序匹配，命中即停止。模块作用于这台路由器，本机优先规则和远程规则集仅属于当前配置。以上规则都不会让已排除的设备重新经过代理

1. 点订阅旁的「本机优先规则」，每行写一条。若前面的覆写规则未命中，下例让 `example.com` 及其子域名直连，其余请求仍按后续规则处理
2. 点「保存本机规则」。使用这份配置时，从受管设备重新访问目标网站，在[实时连接](/other/oixclash#connections)核对出口

```text
DOMAIN-SUFFIX,example.com,DIRECT
```

最多 128 条、8192 字节，不接受 `MATCH`。**清空后保存会删除这份配置的本机规则**。刷新订阅时会保留本机规则；若引用的策略组已消失，先改为有效的组名，再重试更新

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-local-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="只为选中的订阅保存本机优先规则">
    <img src="/illustrations/oixclash-openwrt-local-zh.svg?v=20261223-2" alt="只为选中的订阅保存本机优先规则" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 绑定远程规则集 {#remote-rules}

每份配置可绑定一个可信的公网 HTTPS 规则集，包括本地导入和合并配置。**替换会覆盖上一份规则集**，请先保留原地址。不要公开带有访问凭据的链接

1. 点「远程规则集」，输入地址，在本机选择匹配后的策略 `Proxy`、`DIRECT` 或 `REJECT`
2. 点「下载并应用」，核对列表里的规则数量和策略。规则集随该配置刷新；「移除规则集」只删除它带来的规则

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-remote-zh.svg?v=20261223-1" target="_blank" rel="noopener" aria-label="绑定远程规则集并选择匹配策略">
    <img src="/illustrations/oixclash-openwrt-remote-zh.svg?v=20261223-1" alt="绑定远程规则集并选择匹配策略" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

支持 classical 纯文本（每行一条）或只含 `payload` 列表的 YAML，最多 2048 条、128 KiB。规则只写匹配条件，不写策略。示例：

```yaml
payload:
  - DOMAIN-SUFFIX,example.com
```

支持 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR` 和 `IP-CIDR6`。IP 规则可加 `no-resolve`。不能直接填完整订阅、脚本或嵌套提供器

独立订阅模式下，若已保存动态合并或远程规则集，新版插件会取消切换到不支持这些功能的内核。确需切换时，先停用服务并切回 oixCloud。若回退后已有配置仍能运行，但所有独立订阅都无法编辑或刷新，请保留订阅并更新配套内核
