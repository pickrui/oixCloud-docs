# oixClash 账号自定义规则 {#_7-编辑账号自定义规则}

<span id="_7-edit-account-custom-rules"></span>

<span id="routing-rules"></span>

oixClash 0.0.2 起可在插件的「自定义规则」中编辑网站上的同一份 [账号规则](https://oixcloud.com/user/rule)，账号规则排在默认规则之前。保存会影响使用这份规则的其他客户端；清空后保存会删除整份账号规则，操作前先保留需要的内容

[OpenWrt](/other/oixclash-openwrt#network) 在 LuCI 顶部点「自定义规则」，桌面端可展开编辑；[梅林](/other/oixclash-merlin) 先展开「高级设置 · 代理、DNS 与规则」，下图以梅林为例。团队 Token 不提供个人账号规则编辑，独立订阅不参与账号规则同步

如果使用独立订阅，请在该订阅旁打开[本机优先规则](/other/oixclash-subscriptions#local-rules)，下方的账号编辑器不会修改独立配置

只想改当前路由器，或使用团队 Token 时，可用[本机覆写模块](/other/oixclash-overrides#rules)。规则模式下，启用模块的 `+rules` 先于账号规则匹配

<figure class="guide-figure">
  <a href="/illustrations/oixclash-rules-zh.svg?v=20261127-4" target="_blank" rel="noopener" aria-label="oixClash · 账号自定义规则">
    <img src="/illustrations/oixclash-rules-zh.svg?v=20261127-4" alt="oixClash · 账号自定义规则" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 先备份未保存的草稿，再点「读取面板规则」。OpenWrt 显示「已同步」和字节数，梅林显示「已读取面板规则，可编辑后保存」
2. 每行写一条标准 Surge 格式的规则，无需 `rules:` 或行首短横线；`#` 或 `//` 开头的行是注释。策略填写 `DIRECT`、`REJECT` 或配置中已有的策略组名称
3. 点击「保存到面板并更新」，检查结果提示：插件运行中会更新并检查配置；插件未运行时，在下次开启时获取并检查
4. 确认处于规则模式，用局域网设备重新访问目标网站，验证是否按预期连接或拒绝。梅林还可点「切换节点」，在控制面板的「连接」核对命中规则和出口

```text
DOMAIN,ads.example.com,REJECT
DOMAIN-SUFFIX,example.com,DIRECT
```

把更具体的域名放在前面。上例先拒绝 `ads.example.com`，其余 `example.com` 子域名直连

路由器编辑器最多处理 8192 个 UTF-8 字节，中文等字符会占多个字节。更长的规则请在网站编辑，再点插件「更新节点」，不要截短原规则来适配编辑器

| 提示或情况 | 处理方式 |
| --- | --- |
| 全局模式下仍直连，或新连接没有命中规则 | 检查[大陆 IP 直连](/other/oixclash-bypass#mainland)和自定义绕过列表。防火墙直接转发的连接不会进入内核，调整后请用新连接测试 |
| 规则已被其他页面修改 | 先另存当前草稿，重新读取最新规则，再合并需要的修改；不要直接覆盖别处的新内容 |
| 面板保存成功，但路由器尚未应用 | 网站上的规则已经改变，先修正规则或网络问题，再点「更新节点」并验证连接 |
| 无法读取，或当前版本没有规则入口 | 在网站编辑账号规则，保存后点「更新节点」获取；插件内读取和保存还需要站点支持 |

重新读取会替换未保存的草稿，先确认提示。账号规则与节点筛选的共享范围不同，见 [订阅与筛选](/account/subscriptions#account-rules)
