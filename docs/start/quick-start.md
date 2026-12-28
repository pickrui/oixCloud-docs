---
description: "按设备安装客户端，选择账户登录或导入订阅并验证首次连接"
---

# 第一次使用

- **首次使用**：[选客户端](/start/choose-client) → [注册](/account/register) → [购买套餐](/account/plans#purchase)
- **已购买**：[确认套餐生效](/account/payment-status) → [选择设备](#device) → [登录](#login)
- **收到团队邀请、Token 或地址**：[按收到的内容连接团队](/account/team-member)，无需另购个人套餐
- **已连接但打不开网页**：[检查这次访问是否经过代理](/start/verify-connection#connected)

已有订阅网址？直接[导入订阅](#import-subscription)。换手机或电脑请先看[换机步骤](/start/change-device)

<span id="device"></span>

## 选择你的设备

| 设备 | 教程 |
| --- | --- |
| <span class="platform gi-apple">iPhone / iPad</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>oixFlow 首次连接](/oixflow/connect) |
| <span class="platform gi-apple">Apple TV</span> | [<span class="gi gi-oixflow" aria-hidden="true"></span>Apple TV 连接与同步](/oixflow/apple-tv) · [第三方电视 App](/other/apple-tv) |
| <span class="platform gi-android">Android TV</span> | [FlClash for oixCloud 安装与配置](/flclash/android-tv) |
| <span class="platform gi-windows">Windows</span> <span class="platform gi-apple">macOS</span> <span class="platform gi-android">Android</span> <span class="platform gi-linux">Linux</span> | [<span class="gi gi-flclash" aria-hidden="true"></span>FlClash for oixCloud 首次连接](/flclash/connect) |
| <span class="platform gi-openwrt">OpenWrt 路由器</span> | [<span class="gi gi-openclash" aria-hidden="true"></span>OpenClash](/other/openclash) · [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/other/oixclash-openwrt) · [如何选？](/start/choose-client#router) |
| <span class="platform gi-router">Merlin 路由器</span> | [<span class="gi gi-oixclash" aria-hidden="true"></span>oixClash](/other/oixclash-merlin) |
| <span class="platform gi-apple">使用 Surge 的 Mac</span> | [直接导入 AnyTLS Fusion](/other/surge-fusion#native-fusion) · [<span class="gi gi-helper" aria-hidden="true"></span>oixCloud Helper](/other/surge#downloads) |

## 连接前确认

收到[团队 Token](/account/team-member#sign-in)或[团队订阅地址](/account/team-member#import)？直接登录支持的客户端或导入订阅，跳过以下注册和购买步骤

1. 还没有账户时，先[注册并验证邮箱](/account/register)。已有账户请登录[用户中心](https://oixcloud.com/user)。首次用邮箱注册时，昵称可留空，邀请码和邮箱验证码按注册页提示填写
2. **收到团队邀请**：用受邀邮箱[确认加入团队](/account/team-member#join)，然后在每台设备[选择团队套餐](/account/team-member#switch)或[导入团队订阅](/account/team-member#import)。无需另购个人套餐，可跳过下面两步
3. **使用自己的套餐**：打开[套餐管理](https://oixcloud.com/user/bought)。有「使用中」的套餐就可以继续。只有「待激活」时，按[激活说明](/account/plan-changes#manual-activation)核对能否启用
4. 首次开通或只做过单独充值时，到[套餐商店](https://oixcloud.com/user/shop)选择套餐和周期，确认购买。如果已在套餐购买流程中付款，系统会尝试完成原购买，先[查充值记录和套餐结果](/account/payment-status)，避免重复下单

<figure class="guide-figure">
  <a href="/illustrations/start-first-zh.svg" target="_blank" rel="noopener" aria-label="注册、购买套餐并完成首次连接">
    <img src="/illustrations/start-first-zh.svg" alt="注册、购买套餐并完成首次连接" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

<span id="login"></span>

## 首次登录定制客户端

先核对[系统要求](/clients/#requirements)，从[软件中心](https://oixcloud.com/client)下载适合设备的版本。iPhone / iPad 可查看 [oixFlow 自签安装](/oixflow/connect#self-sign)，不方便自签时也可以[在第三方 App 导入订阅](#import-subscription)

按客户端提供的入口使用邮箱和账户密码、Access Token 或 Google 登录。客户端的 Google 登录仅适用于已有账户。能用邮箱和密码时，无需创建个人 Token。曾用 Apple 登录的用户请先查看[旧版 oixFlow 登录说明](/account/client-sign-in#apple-client-login)。Apple TV 从已登录的 iPhone 或 iPad [同步账户](/oixflow/apple-tv#approval)

- 个人账户使用 Access Token 时，在 [Access Token 管理](https://oixcloud.com/user/token)点「新增 Token」，核对有效期（默认 30 天，到期会掉线），保存只显示一次的完整值。登录后选择套餐，等节点加载完成再连接
- 已收到[团队 Token](/account/team-member#sign-in)时，直接在支持的客户端用它登录，等节点加载即可。无需新增个人 Token 或选择套餐，详见[客户端登录说明](/account/client-sign-in#first-client-login)

## 其他客户端导入订阅 {#import-subscription}

按应用查看步骤　[Surge](/other/surge-ios) · [Shadowrocket](/other/shadowrocket) · [Loon](/other/loon) · [Stash](/other/stash) · [Quantumult X](/other/quantumult-x)

受邀成员请按[团队订阅导入步骤](/account/team-member#import)操作。下方步骤用于自己的套餐

1. 有生效套餐后，在[用户中心](https://oixcloud.com/user#subscription-details)展开「订阅地址」，选中你的客户端，例如「Clash / Stash」
2. 点「完整配置」一行的「复制」（Shadowrocket 为「通用订阅」），在客户端添加远程订阅并粘贴。有「导入」按钮时也可以直接打开客户端。「节点列表」只供已有配置引用。若提示地址或节点列表格式已变更，或不支持 Smart 策略组，先按[格式提示说明](/account/subscriptions#format-warning)处理
3. 在目标设备的 App 内更新并选中配置。普通订阅支持有权限且格式兼容的 Edge、Home ISP 和独享 IP。CIA、托管 IXP 和 GIA 请用专用客户端登录

**想用 Fusion？** [Surge Mac](/other/surge-fusion#native-fusion) 和 iPhone、iPad、Apple TV 上的兼容第三方 App 可获取[部分 Fusion 节点](/account/nodes#fusion-access)。使用 Shadowrocket 的「通用订阅」或只导入「节点列表」时，按[对应 App 的 DNS 说明](/account/fusion-dns#fusion-dns)操作。更新后只看到 Fusion，想同时保留 Edge 或家宽时，先[预览并调整筛选](/account/node-filters#preview-client)

仅在 **Shadowrocket** 中启用 **oix DNS 模块** 后，才需要[将延迟测试方法从 ICMP 改为 CONNECT](/account/fusion-dns#shadowrocket-connect)

<figure class="guide-figure">
  <a href="/illustrations/account-dashboard-subscription-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="在用户中心选中 Clash / Stash，复制完整配置">
    <img src="/illustrations/account-dashboard-subscription-zh.svg?v=20261213-1" alt="在用户中心选中 Clash / Stash，复制完整配置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>以 Clash / Stash 为例，图中已隐藏订阅地址</figcaption>
</figure>

## 怎么确认已经可用

<figure class="guide-figure">
  <a href="/illustrations/flclash-connect-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 仪表盘启动与接管">
    <img src="/illustrations/flclash-connect-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 仪表盘启动与接管" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>FlClash for oixCloud 桌面界面示例 · 其他客户端按对应教程操作</figcaption>
</figure>

先暂停其他 VPN，保持默认配置，选一个可用节点并连接。打开平时需要代理的网站，再检查客户端是否出现流量或连接记录。仅看到 VPN 图标或连接开关开启，还不能证明目标网站可用

失败时先看 [连接排查](/help/troubleshooting)，不要一次修改节点、DNS、模式和订阅全部选项

不知道记录怎么看？按[连接示例](/start/verify-connection#request)区分没有记录、直连和节点连接失败
