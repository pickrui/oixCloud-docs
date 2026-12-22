# 导入第三方节点与订阅 {#添加自有节点或订阅}

<span id="import"></span>

在 iPhone / iPad 上可以直接导入第三方节点或订阅，无需先登录托管账户。要同时保留托管节点，请查看[混用两种节点来源](/oixflow/mixed-nodes)

## 添加单个第三方节点 {#single-node}

<figure class="guide-figure">
  <a href="/illustrations/oixflow-add-node-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="oixFlow · 从链接添加自己的节点">
    <img src="/illustrations/oixflow-add-node-zh.svg?v=20261223-3" alt="oixFlow · 从链接添加自己的节点" width="1120" height="982" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

1. 打开「代理 → 服务器」，点工具栏的添加按钮，进入「添加代理」
2. 选择「链接」，粘贴一条完整的节点分享链接，例如 `ss://`、`vless://`、`trojan://`、`anytls://` 或 `hy2://`，再点「继续」；二维码则选择「二维码 → 继续」后扫描
3. 没有分享链接时，选择「手动 → 继续」，在编辑器选择协议，填写名称、地址、端口及该协议需要的密码、UUID、TLS、SNI 或传输参数，核对后「保存」
4. 链接解析后，在「预览导入」检查新增和跳过的节点，点「导入」。回到「服务器」确认新节点，在主页选择它并连接，用[请求详情](/oixflow/diagnostics)核对实际出口

一次添加多个节点时，在「链接」中每行粘贴一条节点分享链接。预览中的 `#3` 指输入的第 3 行。发现重复、无效或不支持的链接时，取消预览，按行号修正后重新继续。订阅网址请单独导入

<figure class="guide-figure">
  <a href="/illustrations/oixflow-preview-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="根据行号排查重复或无效的节点链接">
    <img src="/illustrations/oixflow-preview-zh.svg?v=20261223-3" alt="根据行号排查重复或无效的节点链接" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

使用便于区分的名称，参数应由节点提供方给出。支持哪些协议和选项，以当前版本的协议选择器和导入校验为准；同为 Clash／Surge 格式不代表其中每一种节点都能使用

HTTP／HTTPS 代理在「手动」中填写最清楚。「链接」入口只有在 HTTP(S) 地址同时包含用户名、密码、显式端口且没有业务路径时，才将其识别为单节点；其他 HTTP(S) 地址会按订阅下载。不要把代理服务地址当作订阅地址反复导入

### 编辑 HTTP 代理的 ECH 设置 {#http-ech}

长按可编辑的 HTTP 节点，选「编辑」。仅在服务端支持 TLS 且提供方要求时，打开 TLS 并展开「高级设置 → 启用 ECH」。若提供方给了 Base64 格式的参数，粘贴到「ECH 配置」，保存并重连。暂时关闭 ECH 后保存，已填写的值会保留。重新启用时先核对提供方是否更换过配置

## 添加第三方订阅 {#third-party-subscription}

1. 复制提供方给出的完整 Clash、Surge 或 sing-box 订阅网址。使用 oixCloud 普通订阅时，在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选中「Clash / Stash」，复制「完整配置」；使用托管节点可直接[登录账户](/oixflow/connect)
2. 打开「代理 → 服务器 → 添加 → 链接」，粘贴网址。仅当提供方要求时才开启 `Remnawave HWID`，它会经 HTTPS 向该订阅发送本机设备标识
3. 点「继续」，等待下载，在「预览导入」核对新增和跳过的节点，再点「导入」。订阅二维码也可以从「二维码」入口读取
4. 在「服务器」展开新增订阅，核对名称和节点数量，在主页选择节点并验证连接

「链接」会保存订阅网址，之后可在该订阅上点「更新」。客户端会提取支持的节点，如有条目跳过，可到「活动 → 事件」查看原因。要连同策略组和规则一起导入，请按下面的完整配置步骤操作

## 从配置文件导入 {#profile-file}

只导入文件里的节点，打开「代理 → 服务器 → 添加 → 文件」，点「继续」选择文件，在「预览导入」核对节点后点「导入」。导入的节点可独立使用，之后要更新内容需重新导入文件

要连同策略组和规则一起导入，保持「规则」模式，打开「代理 → 策略 → 路由规则 → ＋ → 导入规则集」，选择兼容的 Clash YAML 或 Surge 配置文件

**完整配置可能增加影响现有流量的规则、策略组和相关资源**。仅想增加节点时，优先使用上面的节点订阅入口；需要导入完整配置时，先保留当前来源或可恢复副本，再选择文件，查看导入摘要和不支持项后确认。导入后分别在「服务器」「策略」和「路由规则」中核对结果，用新请求检查匹配顺序与出口

本地文件是导入时的内容副本，没有整份文件的远程更新地址；文件内单独引用的远程代理集或规则集仍按各自来源管理。导入成功不等于 DNS、模块或原客户端全部功能都已迁移

## 一键导入链接 {#add-proxy-link}

支持此功能的版本可打开 `oixflow://add-proxy?link=…` 或 `anywhere://add-proxy?link=…` 链接，也可在添加代理页粘贴、扫描或输入完整的一键导入链接。这里的省略号仅示意格式，不可直接用于导入

在导入页核对带入的节点链接或订阅网址，点「继续」，核对预览并点「导入」，回到列表检查新增条目。链接可能包含节点凭据或订阅密钥，不要交给公开转换网站。没有对应入口或无法识别时，确认安装版本，或使用提供方给出的原始节点／订阅链接

[添加或导入失败时的检查步骤](/oixflow/proxies#import-troubleshooting)
