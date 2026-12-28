---
description: 在 OpenWrt 或梅林让指定目标 IP、CIDR 或端口绕过 oixClash，订阅纯文本地址列表并验证直连
---

# oixClash 绕过目标 IP 与端口 {#bypass}

例如，想让所有受接管设备访问办公服务器时直连，其他请求仍按原规则处理，可以把服务器的真实 IP 加入绕过列表。防火墙会直接转发匹配的连接，内核的规则和全局模式都不会改写它。DNS 接管和防泄漏限制仍然生效

| 你想做什么 | 选择 |
| --- | --- |
| 让一台局域网设备退出接管 | OpenWrt 在「设备管理」的设备列表选「直连」。梅林在「设备管理 → 展开设备列表」取消该设备的「使用代理」。保存并应用，另查设备上手动设置的代理 |
| 让一个域名直连，地址可能变化 | 用[覆写模块的域名规则](/other/oixclash-overrides#rules) |
| 绕过固定服务器或网段 | [手填目标地址](#manual)或[订阅绕过 IP](#list) |
| 绕过所有服务器的同一目标端口 | 在[本机模块](#ports)填写端口 |

## 手填绕过目标 IP {#manual}

先[更新插件与配套内核](/other/oixclash#updates)。手填目标和本机模块需要 v0.0.56 起的版本，IP 列表订阅需要 v0.0.64 起的版本。设置保存在当前路由器，切换个人账号、团队或独立订阅后仍生效

- **梅林** 进入「软件中心 → oixClash → 高级设置 · 代理、DNS 与规则 → 覆写与绕过」
- **OpenWrt** 进入「服务 → oixClash → 覆写模块 → 覆写与绕过」

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-bypass-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在梅林填写绕过目标 IP，或从下方订阅地址列表">
    <img src="/illustrations/oixclash-merlin-bypass-zh.svg?v=20261223-2" alt="在梅林填写绕过目标 IP，或从下方订阅地址列表" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在「绕过目标 IP」输入真实目标地址或 CIDR 网段。下方均为文档示例，请替换后再用。支持换行、空格或逗号，手填区不会保存 `#` 后的注释

   ```text
   203.0.113.5
   198.51.100.0/24
   2001:db8::/48
   ```

2. **检查是否还有未完成的设备和网络草稿**，点「保存并应用」会一并提交。保存后重新打开页面，核对地址，再[测试新连接](#verify)
3. 要撤销，删除对应项并应用。若同一地址还在启用的模块或订阅中，也要调整对应来源

## 订阅绕过 IP {#list}

多台路由器共用同一份名单时，可在可信服务器上维护纯文本文件，内容按上例写。文件不能为空，不加 `[General]`、域名、端口或规则。无效地址、Fake-IP 地址池或混入其他指令都会使整份列表更新失败

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-bypass-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="从 OpenWrt 的绕过目标 IP 下方添加列表订阅并设置更新间隔">
    <img src="/illustrations/oixclash-openwrt-bypass-zh.svg?v=20261223-2" alt="从 OpenWrt 的绕过目标 IP 下方添加列表订阅并设置更新间隔" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在手填框下点「订阅绕过 IP」，填写名称和公网 HTTPS 原文地址。内网服务器请先核对[内网 HTTP 限制](/other/oixclash-overrides#lan)，仅对可信来源单独授权
2. 默认每 1440 分钟更新，可填 15 至 10080 的整数或填 `0` 仅手动更新。启用后核对草稿，点「保存并应用」完成首次下载和校验
3. 在服务器修改列表后，对已保存且启用的列表点「立即更新」，检查结果。失败保留上次有效内容，见[更新与排错](/other/oixclash-overrides#refresh)
4. 停用或移除列表并应用后，手填项和其他模块仍然有效。导出[覆写快照](/other/oixclash-overrides#snapshot)时，列表会转换为静态模块，导入后不会自动下载

## 用模块绕过目标端口 {#ports}

**端口绕过对所有目的地址生效**。下例会分别绕过列出的地址和所有目标端口为 `5349` 的连接。若只需绕过服务器，请删掉端口行。若只需绕过端口，请删掉地址行

打开[本机覆写模块](/other/oixclash-overrides#rules)，点「新增模块」，粘贴并修改以下内容，勾选启用，核对草稿后点「保存并应用」

```ini
[General]
WAN_AC_BLACK_IPS = 203.0.113.5,198.51.100.0/24
WAN_AC_BLACK_PORTS = 5349
```

手填、订阅和启用模块中的地址合并去重，合计最多 256 个地址或网段、64 个端口。IP 订阅也占用[模块数量和容量](/other/oixclash-overrides#refresh)

### 绕过 IP 列表超过 256 条怎么办？ {#large-lists}

拆成多个订阅仍共用同一上限。需要长期直连且地址经常变化的服务，优先用[域名规则](/other/oixclash-overrides#rules)。应用直接连接 IP 时，域名规则可能无法匹配

如果只是临时下载大型游戏更新，且能接受**这台设备上的其他应用也绕过路由器代理**，先记下原设备策略。保存时会一起检查其他修改，请先撤回尚未保存的超限修改，或停用超限的列表。按[设备直连方式](#bypass)保存并应用，再重新开始下载。完成后恢复原策略、保存并重新连接。设备上单独设置的代理仍需另行检查

## 验证与排错 {#verify}

1. 在同一台受接管设备上关闭旧连接，重新访问目标。若能查看目标服务器的访问记录，核对来源是否为直连出口。另访问一个原本走代理的站点，在[实时连接](/other/oixclash#connections)核对它仍走代理。仅凭目标未出现在连接列表中无法确认访问成功
2. 域名仍走代理时，检查设备解析到的地址是否在列表内。绕过只匹配真实地址，使用 Fake-IP 时可为该域名[追加 Fake-IP 过滤](/other/oixclash-overrides#dns)，重新解析后再试。不要把 Fake-IP 地址池加入列表
3. IPv6 仅在[双栈 TUN](/other/oixclash-network#tun)下接管。若目标有多个 IPv4 或 IPv6 地址，逐一核对实际连接使用的地址
4. 需要回退插件或内核时，先[导出快照并移除不兼容的订阅](/other/oixclash-overrides#rollback)
