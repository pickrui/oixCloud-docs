---
description: "按登录、套餐、节点、DNS 和速度逐项定位连接故障"
---

# 连接与速度排查

先选择最接近的现象，再按对应章节逐项检查。每次只改变一个条件，保留前后的结果

| 现象 | 优先检查 |
| --- | --- |
| [无法登录或没有节点](#无法登录-或节点列表为空) | 官网与账户状态、登录凭据、套餐有效期 |
| [网站有节点，订阅里找不到](#missing-subscription) | 接入方式、当前订阅、筛选预览与刷新结果 |
| [团队席位或订阅不可用](#team-access) | 登录账户、所选套餐、席位状态和授权线路 |
| [流量用光或到期后没续上](#plan-continuation) | 待激活套餐、流量重置或续费队列 |
| [已连接但网页打不开](#显示已连接-但网页打不开) | 本机网络、流量接管、模式与实际节点 |
| [系统报告代理未开启](/flclash/diagnostics#system-proxy) | 核对本地代理自检和当前网络的代理设置 |
| [退出或卸载后无法上网](/flclash/capture#offline-after-exit) | 检查是否仍指向已停用的本机代理 |
| [速度慢或延迟高](#能用-但速度慢或延迟高) | 剩余高速流量、限速状态、同条件节点对照 |
| [有流量但仍被限速](#limits) | 积分、活动请求、Working nodes 与账户通知 |
| [流媒体地区不对](#节点可用-但流媒体地区不对) | 实际出口、解锁设置与第三方平台条件 |
| [DNS 测试出现本地解析器](#dns-测试出现本地解析器) | 预期直连、路由解析与客户端接管范围 |

## 无法登录，或节点列表为空

只有团队 Token 或团队订阅地址时，无需登录网站或新增个人 Token，直接[排查团队席位](#team-access)。注册时[收不到验证码](/account/register#email-code)请先检查邮箱

先在 [用户中心](https://oixcloud.com/user) 确认能否登录，再按看到的情况操作

| 你看到的情况 | 下一步 |
| --- | --- |
| 网站密码登录失败或验证器丢失 | 先尝试已有 Passkey。需要邮件重置时，先了解[重置影响和恢复顺序](/account/recovery#reset)，再操作 |
| 网站能登录，客户端提示凭据错误 | 在相应的登录框填账户密码或完整 Access Token。若已禁止客户端邮箱/密码登录，改用 Access Token 或客户端支持的 Google 登录。[核对登录方式](/account/client-sign-in#first-client-login) |
| 邮箱/密码、Google 或历史 Apple 登录的设备突然下线 | 在[已登录的客户端](https://oixcloud.com/user/token#devices)核对记录。共用一次登录的设备会一起下线，连续 60 天未使用的登录也会被清理。重新登录仍要用的设备，Apple TV 可从已重新登录的 iPhone 或 iPad [再次同步](/oixflow/apple-tv#approval) |
| 找不到专用客户端订阅 | 连续 60 天未绑定时，先查看[折叠的订阅](/account/subscriptions#unlinked-clients)。连续 180 天未绑定后，订阅和节点筛选会被删除。若已清理，先核对「订阅配置」，避免覆盖其他地址的筛选 |
| 用 Access Token 的设备突然下线 | 检查 Token 是否已到期、删除或重新生成。已重新生成时使用新值，到期或已删除时[新增 Token](/account/access-tokens#manual-token)，并更新使用它的设备或脚本。修改账户密码也会撤销所有客户端登录和 Access Token |
| 客户端提示设备登记已失效 | 退出客户端再登录，成功后即可获取节点，无需另行批准 |
| 客户端提示设备时间与服务器相差过大 | 打开系统自动校时，路由器开启 NTP 后重试 |
| 已付款，仍提示没有有效套餐 | 按[付款与激活排查](/help/support#payment)核对充值记录和套餐管理里的「使用中」记录 |

收到陌生设备提醒时，核对提醒中的登录记录，再按[新设备登录与提醒](/account/client-sign-in#device-approval)撤销相应凭据

<figure class="guide-figure">
  <a href="/illustrations/account-tokens-zh.svg?v=mobile-1" target="_blank" rel="noopener" aria-label="已登录的客户端中共用登录的设备与自行创建的 Access Token 分开显示">
    <img src="/illustrations/account-tokens-zh.svg?v=mobile-1" alt="已登录的客户端中共用登录的设备与自行创建的 Access Token 分开显示" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>示例中 iPhone 和 Apple TV 共用一次登录，路由器使用单独的 Access Token</figcaption>
</figure>

### 团队席位或订阅不可用 {#team-access}

**用[团队 Token](/account/team-member#sign-in)登录**：没有套餐切换列表是正常的。提示暂停或不可用时，请所有者检查席位和套餐状态。Token 遗失或泄露请所有者[重置](/account/team#manage)；已重置请改用新 Token 或新订阅地址，已移除则需重新分配席位

**用网站账户加入**：打开[团队管理](https://oixcloud.com/user/team)。没有个人套餐不代表团队失效，不要为了刷新而退出团队

| 看到的情况 | 下一步 |
| --- | --- |
| 没有团队订阅 | 核对登录邮箱和[邀请领取结果](/account/team-member#join)。网页有、客户端没有时，刷新账户，确认版本支持团队并在这台设备上[选择团队](/account/team-member#switch) |
| 已暂停或超出当前席位 | 请所有者核对成员记录。已暂停需要手动恢复；超出范围请检查新套餐席位数和[可用空位](/account/team#seats) |
| 共享流量已用尽 | 请所有者检查[流量重置与套餐接续](/account/renewal)。用尽不等于被移除，能否继续使用以当前授权为准 |
| 套餐已结束、当前不可用或没有可用线路 | 核对双方账户状态和团队有效期，请所有者检查分配的线路与设备是否兼容。修改个人筛选不会增加团队线路 |
| 权限恢复后仍无节点 | 重新选择或刷新对应团队；第三方 App 更新[团队订阅](/account/team-member#import)。如果凭据已重置，需改用新地址 |

### 网站有节点，订阅里找不到 {#missing-subscription}

1. 在网站[节点列表](https://oixcloud.com/user/node)搜索同一名称。网站也没有时，核对「使用中」的套餐和线路权限
2. 网站有该节点时，核对[接入方式](/account/nodes#fusion-access)。套餐含 Fusion 时，专用客户端的智能优选可能不显示 IXP；[Surge Mac](/other/surge-fusion#native-fusion) 和 iPhone、iPad、Apple TV 上的兼容第三方 App 如果能获取 Fusion 节点，默认不显示 Edge 等其他线路
3. 找到**这台设备实际使用的订阅**，按[客户端类型预览](/account/node-filters#preview-client)。第三方预览是多个 App 的汇总。把需要的线路都设为「仅保留」，再核对地区、节点原名和预计保留数量
4. 保存后[更新客户端](/account/node-filters#apply-filter)。若第三方订阅提示「筛选后没有适用于此客户端的节点」或 HTTP 422，放宽筛选后重新保存并更新。节点已出现但连不上时，检查[对应 App 的 DNS 设置](/account/fusion-dns#fusion-dns)

个人订阅首次导入提示地址无效时，按[复制完整订阅地址](/start/quick-start#import-subscription)重试。「更换地址」后，使用旧地址的设备要换上新地址；如果还重置了账户连接凭据，所有客户端都要刷新订阅或托管配置。发现地址泄露时，按[泄露后的对应处理](/account/security#泄露后的对应处理)操作

## 显示已连接，但网页打不开

1. 暂停其他 VPN 或代理，先确认当前网络能打开平时可直连的网站
2. 连接客户端，打开一次出错的网站，再查看连接记录。iPhone / iPad 用 [oixFlow 的网络检测与请求记录](/oixflow/diagnostics#network-check)；FlClash for oixCloud 在 Windows / macOS 可运行 [工具 → 网络自检](/flclash/diagnostics)，系统 DNS 正常但其他解析超时时请[分开检查内核 DNS 和 oix DNS](/flclash/diagnostics#dns-checks)。Android / Linux 查看连接与日志
3. 找不到这次请求时，检查应用是否使用系统代理，或是否被 VPN / TUN 排除。能找到请求时，查看它命中的规则和实际出口，再用同一网站对比另一个可用节点

在中国大陆直连 Edge 或 Home ISP 遇到问题时，可在同一网络和客户端上换用套餐内的 CIA、Fusion、GIA 或[托管 IXP 节点](/account/ixp#ixp-access)，再访问同一个网站。若是从云主机连接面板给出的 IXP 地址，按 [IXP 分段排查](/account/ixp#ixp-troubleshooting) 检查本机到前置机、前置机到 IXP 的连接

## 能用，但速度慢或延迟高

先核对剩余高速额度、按量设置和公平使用限制。**需要保持出口 IP 稳定时，请保留当前节点**。如果能接受出口变化，可在同一网络与时间段对比少量节点，分别观察延迟、带宽和实际播放表现

提交已有测速结果时，写明测试时间和时区、所在地区、运营商、节点、测速服务器及单连接或多连接。套餐标注的 Mbps 数值是速率上限，不同测试服务器的结果无法单独定位拥塞点，无需反复消耗流量测速

### 流量用光或到期后没续上 {#plan-continuation}

打开[套餐管理](https://oixcloud.com/user/bought)，核对到期时间和待激活队列。账户可正常接续时，已购买且符合条件的下一份套餐优先启用

| 页面状态 | 没有可接续套餐时怎么查 |
| --- | --- |
| 普通套餐流量用光，还没到期 | 看当前记录是否已开启[自动重置流量](/account/renewal#traffic-reset)，以及余额与佣金是否够付重置价。未重置会在有效期内进入[低速模式](/account/low-speed) |
| 套餐已到期 | 看[续费队列](/account/renewal#auto-renew)第一份符合资格的记录和续费价。资金不足，系统不会改扣更便宜的备选 |

## 流量还有剩余，为什么仍被限速？ {#limits}

剩余流量、积分和套餐速率分别生效，先按 [限速类型对照表](/account/low-speed#limits) 判断原因，再检查 [账户信息](https://oixcloud.com/user/profile) 的活动请求与 Working nodes。长连接数量少不代表一分钟内建立的新请求少，重复测速也会增加用量

若收到积分限速通知，按 [公平使用算法与恢复条件](/account/fair-use#recovery) 减少异常活动并观察后续积分；完全断开后没有活动记录，不保证积分上涨。不要通过反复更换节点、重装客户端或购买套餐来猜测解决办法

平台已启用自动异常检测系统。若页面显示暂停或封禁，停止异常使用并按 [服务单说明](/help/support#restrictions) 联系支持；不要把它当作等待积分恢复就能解除的临时限速

## 节点可用，但流媒体地区不对

核对流媒体对应策略组实际使用的节点、出口地区与解锁设置，重新连接后重开应用。账号地区、平台缓存及平台自身限制也会影响结果；提交服务单时注明具体平台、节点与出错时间

## DNS 测试出现本地解析器

先区分预期直连、路由判断产生的解析与绕过客户端的查询。DNS 加密、DNS 经代理以及 VPN / TUN 接管是不同环节，全局模式也不是零泄漏保证

按客户端查看操作步骤与验证方法：[oixFlow DNS 与 IPv6](/oixflow/dns#dns-泄漏-哪些设置有帮助)、[FlClash for oixCloud DNS 与接管](/flclash/dns-leaks)

## 客户端专用诊断


<figure class="guide-figure">
  <a href="/illustrations/flclash-diagnostics-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 运行网络自检">
    <img src="/illustrations/flclash-diagnostics-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 运行网络自检" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>FlClash for oixCloud 桌面界面示例 · 其他客户端按对应教程操作</figcaption>
</figure>

- [oixFlow 请求、DNS 与网络事件](/oixflow/diagnostics)
- [FlClash for oixCloud 网络自检与连接记录](/flclash/diagnostics)
