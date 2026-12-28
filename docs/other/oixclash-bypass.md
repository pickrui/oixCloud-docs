---
description: 在梅林和 OpenWrt 开关大陆 IP 直连，检查 IPv4 和 IPv6 网段，添加或订阅绕过目标 IP、网段与端口
---

# oixClash 大陆 IP 直连与自定义绕过 {#bypass}

想让国内网站直连，先检查「大陆 IP 直连」。只需让办公服务器直连时，添加它的真实 IP 即可。两种设置都作用于路由器接管的流量，DNS 接管与防泄漏限制仍然生效

| 你想做什么 | 选择 |
| --- | --- |
| 绕过国内 IP，或让全局模式也能代理这些地址 | [大陆 IP 直连](#mainland) |
| 让一台局域网设备退出接管 | OpenWrt 在「设备管理」的设备列表选「直连」。梅林在「设备管理 → 展开设备列表」取消该设备的「使用代理」。保存并应用，另查设备上手动设置的代理 |
| 让一个域名直连，地址可能变化 | 用[覆写模块的域名规则](/other/oixclash-overrides#rules) |
| 绕过固定服务器或网段 | [手填目标地址](#manual)或[订阅绕过 IP](#list) |
| 绕过所有服务器的同一目标端口 | 在[本机模块](#ports)填写端口 |

## 大陆 IP 直连 {#mainland}

**默认开启，升级会保留原有的关闭设置**。真实目标地址命中清单时，路由器直接转发连接。即使选了「全局」，这些连接也不会进入内核或出现在「实时连接」里。要让内核处理这些地址，请关闭此项，再按需选择「规则」或「全局」

1. 先[核对插件和内核版本](/other/oixclash#updates)。梅林打开「软件中心 → oixClash → 高级设置 · 代理、DNS 与规则」，OpenWrt 打开「服务 → oixClash → 设备管理 → 高级接管」
2. 勾选或取消「大陆 IP 直连」，核对其他草稿后点「保存并应用」。服务运行时查看「运行状态」，开启后应看到已加载的 IPv4 网段数。[双栈 TUN](/other/oixclash-network#tun) 还会显示 IPv6 网段数
3. 让设备重新解析域名并[测试新连接](#verify)。关闭后仍走直连时，再检查设备策略、自定义绕过列表和[常用端口限制](/other/oixclash-lan#ports)

v0.0.66 内置的 geo-lite 清单有 5,497 个 IPv4 网段和 2,016 个 IPv6 网段，不占用[自定义绕过额度](#large-lists)。服务运行且开启直连时，每天检查一次更新。两份清单独立校验，实际数量可能随更新变化。与内置清单相比，某一类地址新增或移出的比例超过 0.5% 时，该清单会保留原版，另一份仍可更新。下载失败时继续使用上次有效清单或内置清单

若运行状态提示直连未生效，请查[运行日志](/other/oixclash#runtime-logs)。旧版防火墙缺少 `ipset` 支持时，相应流量会交给内核处理。使用 Fake-IP 或排查 Play 商店时，另看[真实地址与虚拟地址的区别](/other/oixclash-network#dns-bypass)

## 手填绕过目标 IP {#manual}

先[核对绕过额度](#large-lists)并[更新插件与配套内核](/other/oixclash#updates)。手填目标和本机模块需要 v0.0.56 起的版本，IP 列表订阅需要 v0.0.64 起的版本。设置保存在当前路由器，切换个人账号、团队或独立订阅后仍生效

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

最多可绕过 64 个目标端口。地址与网段另行计数

## 绕过 IP 列表超过 1024 项怎么办？ {#large-lists}

如果仍提示最多 256 项，先[更新插件和内核](/other/oixclash#updates)，再强制刷新管理页。v0.0.66 起，手填、已启用的 IP 订阅和覆写模块合并去重后，最多可绕过 **1024 个地址或网段**

- 同一地址与它的 `/32`（IPv4）或 `/128`（IPv6）写法只算一项。不同前缀即使范围重叠也分别计数。可先删除已被同一清单中其他网段完整包含的条目
- 手填列表最多 48 KiB。每个远程文件最多 64 KiB，IP 订阅还会占用[模块数量和总容量](/other/oixclash-overrides#refresh)。条数没超限也要检查文件大小

拆成多个订阅仍共用同一上限。需要长期直连且地址经常变化的服务，优先用[域名规则](/other/oixclash-overrides#rules)。应用直接连接 IP 时，域名规则可能无法匹配

如果只是临时下载大型游戏更新，且能接受**这台设备上的其他应用也绕过路由器代理**，先记下原设备策略。保存时会一起检查其他修改，请先撤回尚未保存的超限修改，或停用超限的列表。按[设备直连方式](#bypass)保存并应用，再重新开始下载。完成后恢复原策略、保存并重新连接。设备上单独设置的代理仍需另行检查

## 验证与排错 {#verify}

1. 在同一台受接管设备上关闭旧连接，重新访问目标。若能查看目标服务器的访问记录，核对来源是否为直连出口。另访问一个原本走代理的站点，在[实时连接](/other/oixclash#connections)核对它仍走代理。仅凭目标未出现在连接列表中无法确认访问成功
2. 域名仍走代理时，检查设备解析到的地址是否在列表内。绕过只匹配真实地址，使用 Fake-IP 时可为该域名[追加 Fake-IP 过滤](/other/oixclash-overrides#dns)，重新解析后再试。不要把 Fake-IP 地址池加入列表
3. IPv6 仅在[双栈 TUN](/other/oixclash-network#tun)下接管。若目标有多个 IPv4 或 IPv6 地址，逐一核对实际连接使用的地址
4. 需要回退插件或内核时，先[导出快照并移除不兼容的订阅](/other/oixclash-overrides#rollback)
