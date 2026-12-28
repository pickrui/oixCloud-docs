---
description: 在 OpenWrt 和梅林为 oixClash 添加本机或远程覆写，指定域名规则、Hosts 和 DNS，导出或恢复覆写快照
---

# oixClash 覆写模块 {#overrides}

在「规则」模式下，用覆写模块让办公域名直连，切换套餐或订阅后仍可沿用这条规则。设置只保存在当前路由器，个人账号、团队和独立订阅共用。若只想改一份订阅，请用[本机优先规则](/other/oixclash-subscriptions#local-rules)。只需绕过 IP 或端口时，看[目标绕过](/other/oixclash-bypass)

先[更新插件和配套内核](/other/oixclash#updates)并强制刷新管理页。本机模块从 v0.0.56 起支持，公网 HTTPS 远程模块从 v0.0.58 起支持。内网 HTTP 和绕过 IP 订阅需要 v0.0.64 或更新版本

## 添加本机模块 {#rules}

- **OpenWrt** 打开「服务 → oixClash → 覆写模块」，找到「本机覆写模块」
- **梅林** 打开「软件中心 → oixClash → 高级设置 · 代理、DNS 与规则 → 覆写与绕过」，点「展开覆写模块」

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-module-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在 OpenWrt 新增模块，填写域名规则并启用">
    <img src="/illustrations/oixclash-openwrt-module-zh.svg?v=20261223-2" alt="在 OpenWrt 新增模块，填写域名规则并启用" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 点「新增模块」，取名 `Office`，在「模块内容」粘贴下例，把 `office.example` 换成自己的域名。已有单个 OpenClash 文本模块时也可从文件导入，先核对下方支持的字段

   ```yaml
   +rules:
     - DOMAIN-SUFFIX,office.example,DIRECT
   ```

2. OpenWrt 勾选「启用模块」，梅林勾选「启用」，用「上移」「下移」调整顺序。**「保存并应用」会同时提交设备和网络设置的草稿**，先检查其他改动，再保存
3. 使用「规则」模式，在受接管的设备上重新访问该域名和一个子域名，到[实时连接](/other/oixclash#connections)确认新连接走 `DIRECT`。再测一个无关域名，确认仍按原规则处理
4. 想撤销时取消勾选并保存。要永久移除，请先留存原文，再点「移除模块」（梅林为「移除」）并应用

**先匹配上方模块，再匹配下方模块**。每个模块的 `+rules` 从上到下匹配，命中即停止。未命中时继续匹配[账号规则](/other/oixclash-rules)或[独立订阅规则](/other/oixclash-subscriptions#local-rules)。若「实时连接」中看不到目标，请检查[大陆 IP 直连和自定义绕过](/other/oixclash-bypass#mainland)，已绕过的连接不会进入内核

规则最多 256 条。可用 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR`、`IP-CIDR6`、`SRC-IP-CIDR`、`DST-PORT`、`SRC-PORT`，端口填单个数字。目标可选 `DIRECT`、`REJECT` 或 `Proxy`

## 覆写 DNS 和 Hosts {#dns}

办公网常见的三个需求可以分别配置。只保留需要的字段，按两空格缩进，将域名、解析器和打印机地址换成实际值。可将下列片段接在上例最后一行之后，`dns` 和 `hosts` 均顶格写

```yaml
dns:
  fake-ip-filter+:
    - '+.office.example'
  nameserver-policy+:
    '+.office.example':
      - 192.168.1.53#DIRECT
hosts:
  printer.office.example: 192.168.1.30
```

| 需求 | 字段与验证 |
| --- | --- |
| 让办公域名返回真实地址 | 用 `fake-ip-filter+` 追加过滤域名。在 Fake-IP 模式下重新解析，检查结果是否已离开 Fake-IP 地址池。返回的真实 IP 可能命中[直连清单](/other/oixclash-bypass#mainland)或自定义绕过列表 |
| 让办公 DNS 解析内网域名 | `nameserver-policy+` 指定可达的 IPv4 解析器或带路径的 HTTPS 地址。可加 `#DIRECT`、`#Proxy` 或 `#RULES` 控制 DNS 请求路径。用没有写入 Hosts 的内网域名验证 |
| 固定打印机地址 | `hosts` 中每个完整域名只填一个 IP。用路由器 DNS 查询示例打印机域名，应返回 `192.168.1.30` |

同类映射不要重复填写同一域名。纯 YAML 可省略 `[YAML]` 标题，与 `[General]` [绕过项](/other/oixclash-bypass#ports)混写时需加上。仅支持这里列出的字段，不能导入整份配置、脚本或变量。提示 `#2:5` 时，检查第 2 个模块的第 5 行，有需要可先停用该模块

## 订阅远程覆写 {#remote}

远程文件更新后能改变路由和 DNS，请先检查来源与原文。模块文件使用上面的格式。[绕过 IP 订阅](/other/oixclash-bypass#list)只接受地址清单，[独立订阅的远程规则集](/other/oixclash-subscriptions#remote-rules)只写匹配条件

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-feed-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在 OpenWrt 填写远程模块原文地址和更新间隔">
    <img src="/illustrations/oixclash-openwrt-feed-zh.svg?v=20261223-2" alt="在 OpenWrt 填写远程模块原文地址和更新间隔" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在「本机覆写模块」点「新增远程订阅」，填写名称及公网 HTTPS 原文地址。GitHub 文件页点「Raw」获取原文地址。要跟随分支更新，使用分支链接，固定提交的链接不会变化。仓库页面和登录页均不可用
2. 更新间隔默认 1440 分钟，可填 15 至 10080 的整数，填 `0` 仅手动更新。勾选启用，核对其他草稿并点「保存并应用」。首次启用、重新启用或更改已启用来源的地址时会下载并校验
3. 对已保存且启用的订阅点「立即更新」，查看更新结果，再用新连接验证。需要定时更新时保持服务运行，OpenWrt 每 15 分钟、梅林每 5 分钟检查一次是否到期。重启后先用缓存，停用的模块不会下载

### 使用内网 HTTP 来源 {#lan}

**HTTP 明文内容可能被读取或篡改**。仅在可信局域网内使用允许匿名读取的原文文件。对该模块或 IP 列表单独开启「信任内网 HTTP 来源」，重新填写地址并在保存时确认。示例 `http://192.168.50.7:3000/team/list.txt` 需要换成自己的文件

只支持与路由器直连网段内另一台设备的固定私网 IPv4。不能填域名、路由器自身地址、凭据或查询参数，也不接受重定向。内网来源只直连，更换来源类型后需重填地址

### 更新失败怎么办 {#refresh}

- 「立即更新」不可用时，先处理设备、网络和覆写草稿。确认改动后保存并应用，再重试
- 公网 HTTPS 先直连。v0.0.63 起，DNS 失败、只得到 Fake-IP、连接失败或超时时，可经当前 `Proxy` 节点重试一次。服务未运行、OpenWrt 处于直连模式、本机更新代理不可用或策略最终直连时，不会经节点重试
- HTTP 错误、证书验证失败、格式或大小不符时不会换线路。先检查能否直接读取原文
- v0.0.66 起每个远程文件最多 64 KiB。**本机模块、远程模块和 IP 订阅合计最多 16 个**，所有模块的 JSON 合计也不能超过 64 KiB，包含名称、开关、订阅地址和缓存。文件本身未超限，加入后仍可能超过总容量
- [绕过目标 IP](/other/oixclash-bypass#large-lists)最多 1024 项，`+rules` 分流规则仍限 256 条
- 下载或校验失败保留上次有效内容。内容未变不会重启，有变化时通过整体校验后自动应用，重启失败会尝试恢复原配置

## 导出与导入覆写快照 {#snapshot}

在 OpenWrt 和梅林之间迁移这组设置时，使用「导出已保存的覆写」。OpenWrt 的跨平台设置备份只带设备策略、备注和 UDP 开关。两端的本机设置备份包含覆写快照

<figure class="guide-figure">
  <a href="/illustrations/oixclash-merlin-snapshot-zh.svg?v=20261223-2" target="_blank" rel="noopener" aria-label="在梅林展开覆写模块，导出静态快照或导入覆写文件">
    <img src="/illustrations/oixclash-merlin-snapshot-zh.svg?v=20261223-2" alt="在梅林展开覆写模块，导出静态快照或导入覆写文件" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在原路由器保存要迁移的改动，另行私下记下订阅地址、更新间隔和来源类型。展开模块后点「导出已保存的覆写」，保存 `oixclash-overrides.json`。文件包含绕过地址、停用模块和原文注释，分享前检查隐私内容
2. **导入 JSON 会替换目标路由器的绕过地址和模块草稿**。先备份目标路由器已保存的覆写，另存未提交的编辑。选择导入覆写文件，核对替换提示后确认。此时仅载入草稿
3. 远程模块会变成本机副本，IP 订阅会变成本机 `[General]` 模块。快照不含远程地址、更新间隔或内网 HTTP 授权。要继续自动更新，请用原来源重建订阅并移除对应静态副本，避免重复匹配
4. 核对模块顺序、启用状态、设备和网络草稿，再点「保存并应用」。验证原本应直连和代理的目标各一个

## 回退前检查 {#rollback}

先导出快照并另存来源信息。若从 v0.0.66 回退到 v0.0.65，先将自定义绕过地址精简到 256 项以内，手填列表不超过 8192 个字符，所有模块的 JSON 合计不超过 12 KiB。保存并确认配置可用后再回退

**仅停用不够**，请移除目标版本不支持的内网 HTTP 来源、IP 列表订阅或远程模块并保存应用，再按 [OpenWrt](/other/oixclash-openwrt#update-openwrt) 或[梅林](/other/oixclash-merlin-update#update-merlin)步骤回退。若有动态合并或远程规则集，先检查[独立订阅兼容性](/other/oixclash-subscriptions#remote-rules)

升级后旧 LuCI 页面可能误报「覆写数据损坏」。先强制刷新，核对插件和内核版本，勿清空草稿
