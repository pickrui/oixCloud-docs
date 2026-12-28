---
description: "在 Apple TV 安装 oixFlow，选择本地配置或 iCloud 镜像并管理代理链"
---

# Apple TV 连接与同步

相关教程　[Surge iPhone / iPad](/other/surge-ios) · [第三方 Apple TV 配置](/other/apple-tv)

电视端侧重遥控器操作、节点选择和连接，不提供 iPhone / iPad 的全部编辑功能

## 安装与系统要求

Apple TV 需要 tvOS 18.0 或更高版本，用于发布账户与配置的 iPhone / iPad 也需运行 iOS / iPadOS 18.0 或更高版本

### 自签安装电视版 {#self-sign}

1. 从[软件中心](https://oixcloud.com/client#apple)下载 Apple TV 专用的 `oixFlow-TV.ipa`，导入支持 tvOS 的签名工具。续签前保留原 App，沿用原签名团队、两个包名和应用组
2. 选中自己的有效证书，打开 **tvOS 描述文件**详情。把主 App 的 Bundle ID 填入 oixFlow 的包名栏，保留 VPN 扩展，核对扩展自己的 Bundle ID 和描述文件。只有一个输入框时，填主 App 的包名，确认工具能为扩展单独匹配描述文件。[查看完整 App ID 与包名的对照示例](./connect#bundle-id)
3. 确认两份 tvOS 描述文件都允许 Packet Tunnel，且**主 App 和 VPN 扩展获准使用同一个 App Group（应用组）**。缺少任一权限时先更换匹配的描述文件
4. 点「签名」，再安装到 Apple TV。已有自签版时覆盖安装，若提示先卸载，请暂停并核对签名设置。首次连接时允许添加 VPN 配置

签名不支持 iCloud 时，直接[手动导入](#manual-import)，无法同步托管账户。没有合适签名时，也可使用[第三方电视 App](/other/apple-tv)，并核对[Fusion 节点的 DNS 设置](/account/fusion-dns#fusion-dns)

下文适用于已安装 oixFlow 的 Apple TV。要同步托管账户，两端还需支持 iCloud 同步

## 方式一：接收手机或平板配置


<figure class="guide-figure">
  <a href="/illustrations/apple-tv-sync-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="oixFlow · 在电视设置中打开同步">
    <img src="/illustrations/apple-tv-sync-zh.svg?v=20261213-2" alt="oixFlow · 在电视设置中打开同步" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

1. iPhone / iPad 与 Apple TV 使用同一 Apple 账户，并统一更新客户端版本
2. 手机或平板先完成登录与节点配置
3. 手机进入「设置 → iCloud 同步」，开启「同步到 Apple TV」
4. 电视已有本地节点、订阅或策略组时，开启同步会用手机或平板的配置替换它们。要接收这份配置，在电视「设置」开启「iCloud 同步」并确认
5. 等待节点出现，选择出口并连接，在电视上的目标应用验证

电视会保留原来的本地配置供关闭同步时恢复。电视的连接与路由设置可独立调整，模块由手机或平板管理

<span id="manual-import"></span>

## 账户与节点来源

- **同步个人配置**：在发布配置的 iPhone 或 iPad 登录 oixCloud，进入「oixCloud → 节点筛选」保存条件，或点「刷新节点」。第三方订阅在手机或平板的「代理 → 服务器」中更新。等电视「代理」出现新节点，再选择出口
- **单独使用电视**：保持电视「设置 → iCloud 同步」关闭，在「代理」点添加，输入节点分享链接或兼容订阅的完整网址，点「继续」。以后在该订阅标题旁点更新按钮即可。登录托管账户仍通过手机或平板同步

手动导入后在电视「代理」选择一个节点，[启动电视 VPN](#capture-dns)，重新打开目标应用，核对实际播放或加载结果和主页流量

Tailscale 账户授权是独立功能，不能用来登录 oixCloud 托管账户

## Apple TV 的登录 {#approval}

Apple TV 继续通过 iPhone / iPad 的「同步到 Apple TV」登录：手机或平板需要已登录并开启这个开关，电视收到登录状态后无需手机再次确认。团队选择和团队托管节点只保存在本机，请在[电视上单独选择或刷新团队](#team-plan)

手机或平板使用邮箱和密码、Google 或旧版的 Apple 登录时，电视使用这次登录后，会列在网站[已登录的客户端](/account/client-sign-in#signed-in-clients)对应记录下。点该记录的「下线」会让两端一起退出。使用手动 Access Token 时，在该 Token 下查看设备。要恢复，在手机或平板重新登录，再确认「同步到 Apple TV」仍开启

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team-member#sign-in)**：先在 iPhone 或 iPad 登录并开启「同步到 Apple TV」，在电视开启 iCloud 同步。收到登录状态后，可在「连接套餐」点「团队成员」刷新节点。无需切换套餐，以下切换步骤仅适用于网站账户

手机选中的[团队套餐](/account/team-member#switch)不会同步到电视。在支持团队的版本中，先断开连接，在电视的「oixCloud → 连接套餐」选择团队或「个人」。再次点已选席位可刷新，核对节点后再连接

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-team-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在电视选择或刷新团队">
    <img src="/illustrations/apple-tv-team-zh.svg?v=20261213-2" alt="在电视选择或刷新团队" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

<span id="routing"></span>

## 日常使用

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-routing-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="Apple TV 主页选择器中的自动优选、链式代理和订阅节点">
    <img src="/illustrations/apple-tv-routing-zh.svg?v=20261223-3" alt="Apple TV 主页选择器中的自动优选、链式代理和订阅节点" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 用遥控器点主页的当前节点卡片。展开选择器后，点独立节点、订阅中的节点、已有的链，或在有可用成员时点「自动优选」。点「全部测试」可以先比较列表中的节点和链
2. 要让某个服务走自建策略组，进「设置 → 模式」选「规则」，再进「设置 → 路由规则」。点已启用的规则集，选要使用的组、节点或链。停用的内置规则集第一次点按会启用，再点一次选择去向
3. 使用 iCloud 镜像时，在发布配置的 iPhone 或 iPad 上[创建策略组或代理链](/oixflow/proxy-chains#create-chain)、添加规则，等电视收到后选择。使用电视本地配置时，也可在「路由规则 → 添加规则」填写域名、选择去向并保存
4. 重新打开电视上的目标服务，核对新连接的出口

### 在电视管理代理链与测速 {#chains}

1. 在「代理 → 链式代理」点按链名即可选用，长按可测试延迟。若提示链无效，检查各跳引用的节点和策略组
2. 使用电视本地配置时，可添加链或长按选择编辑，按入口到出口的顺序添加至少两跳，保存后点按选用。使用 iCloud 镜像时，请在发布设备上编辑
3. 在「代理」的节点列表用「全部测试」前，先展开要测试的订阅。这里会跳过折叠的节点。需要测试链时进入链列表操作

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-chains-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="在电视选择或测试代理链">
    <img src="/illustrations/apple-tv-chains-zh.svg?v=20261223-3" alt="在电视选择或测试代理链" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

本地导入失败时，返回输入框检查原链接，修正后重试。成功后先展开订阅确认节点，避免重复导入

要修正本地 VLESS 节点，长按可编辑节点选「编辑」，根据原传输类型核对 gRPC「服务名称」或「XHTTP · 模式」。保存并重新打开确认，再测试连接。镜像节点要在发布设备修改

## 在电视切换模式和 DNS {#capture-dns}

<figure class="guide-figure">
  <a href="/illustrations/apple-tv-dns-zh.svg?v=20261127-5" target="_blank" rel="noopener" aria-label="Apple TV 的 DNS 同步与本机自定义 DNS">
    <img src="/illustrations/apple-tv-dns-zh.svg?v=20261127-5" alt="Apple TV 的 DNS 同步与本机自定义 DNS" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 用遥控器点主页电源按钮，按系统提示允许 VPN，等主页显示已连接。在「设置 → 模式」选「规则」「全局」或「直连」。返回该菜单，勾号表示当前选择
2. 打开「设置 → DNS」。已开启「DNS 同步」时，电视接收 iPhone 或 iPad 的 DNS 设置，在发布设备上修改，等两端 iCloud 同步后再核对电视显示的服务器
3. 只想改这台电视时，关闭「DNS 同步」，点「自定义 DNS」，填写可达服务器并确认。这项修改保存在电视上。以后重新开启 DNS 同步时，收到的设置会替换本机 DNS
4. 回到主页确认 VPN 已连接，在目标应用发起新连接，查看主页流量是否增加。要确认具体 DNS 上游，可用能查看查询记录的解析器，访问一个此前未查询过的域名，再检查该解析器是否收到了查询

## 同步或连接失败

先确认两端 Apple 账户、客户端版本和同步开关，再检查电视的网络与套餐状态。节点已出现但视频异常时，核对所选出口和平台地区，不要仅反复同步相同配置

## 在局域网浏览器查看与切换 {#local-control}

支持此功能的电视版本可在「设置 → 局域网控制台」临时开启访问，在同一网络的手机或电脑上查看状态并切换节点。电视提供地址与访问密钥的二维码，操作见 [局域网控制台](/oixflow/local-control#apple-tv)

控制台要求电视上的连接已运行，不能远程替尚未连接的电视启动连接，也不提供完整的配置编辑
