---
description: 生成团队 Token 免注册连接，或邀请网站账户加入团队，管理席位并核对共享流量
---

# 团队套餐管理

**作为成员**，先按下表选择入口，无需购买个人套餐。团队邀请码只用于加入团队。受邀邮箱还没有账户时先[注册](/account/register)，收到团队 Token 或订阅网址时可跳过注册

所有者用购买套餐的账户连接，打开「使用 → [团队管理](https://oixcloud.com/user/team)」分配席位。**不要把所有者的密码、个人 Access Token 或个人订阅地址发给成员**

| 成员收到的是 | 怎么使用 |
| --- | --- |
| 团队 Token | 在支持的客户端选 [Access Token 登录](#token)，无需注册网站账户或选择套餐 |
| 团队订阅地址 | 在[第三方客户端导入](#import)，不要粘贴到登录框 |
| 邀请链接或邀请码 | 用自己的网站账户[确认加入](#join)，再在每台设备上[选择团队](#switch)，无需购买个人套餐 |

## 添加成员与分配团队席位 {#invite}

购买前看套餐商店标注的席位数，购买后以当前订单和「团队管理」为准。**席位总数包含所有者**。看不到「添加成员」时先检查可用席位：已暂停的成员、未过期的邀请和冷却中的席位都占名额

### 生成团队 Token（默认） {#token}

1. 所有者先验证自己的账户邮箱，再在「成员与邀请 → 添加成员」填写便于识别的备注。限速单位是 Mbps，填 `0` 沿用套餐速度，不能突破套餐上限。限速不等于流量配额
2. 在「可用线路」至少勾选一项。如果成员还要在不支持 Fusion 的第三方客户端上使用团队订阅，请保留「Edge / Home ISP」，不要只选 Fusion
3. 点「生成团队 Token」。**完整 Token 和订阅地址仅在生成或重置时显示**。按成员需要复制 Token，或展开「第三方客户端订阅地址」复制对应地址，单独发给该成员。一个 Token 占一席，不要多人共用
4. 成员在支持的客户端选「Access Token」登录，等待节点加载。登录后直接使用该席位，只能连接和查询用量，不能管理所有者的账户或切换到其他套餐。遗失时请所有者[重置 Token](#manage)

<figure class="guide-figure">
  <a href="/illustrations/account-team-invite-zh.svg?v=20261214" target="_blank" rel="noopener" aria-label="添加成员并生成团队 Token">
    <img src="/illustrations/account-team-invite-zh.svg?v=20261214" alt="添加成员并生成团队 Token" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 邀请成员用网站账户加入团队 {#account-invite}

需要在个人和团队套餐之间切换时，双方先验证各自的账户邮箱。所有者在「添加成员」展开「改用网站账号邀请」，在该表单填写成员可见的备注、限速和可用线路，**不用先生成 Token**。团队名称便于区分多个团队，企业邮箱域名 TXT 验证可选

每份邀请预留一个席位，7 天内只能领取一次。领取且授权正常后，「待加入」变为「使用中」

| 方式 | 操作 |
| --- | --- |
| 私下发链接 | 「邀请邮箱」可留空或填一个邮箱。点「生成邀请链接」，离开前复制，链接只显示一次。未绑定邮箱时，请仅发给受邀人 |
| 发送邮件 | 每行一个邮箱，去重后不能超过可用席位数，每批最多 30 个。点「发送邮件邀请」并确认。同批共用线路和限速，批量邀请的备注会附上席位号 |

收不到邮件时先核对收件邮箱和垃圾邮件。**重新发送会使旧链接失效**，点「重新发送邮件」会向原邮箱发送新的 7 天链接。邮箱填错或手动链接丢失时，先「撤销邀请」再重新邀请，未领取的席位会立即释放

## 接受邀请，加入团队 {#join}

1. 使用自己的账户登录并验证邮箱。没有「团队管理」菜单时，可从「使用 → Access Token → 管理团队 Token、加入团队或查看团队订阅」进入，无需创建个人 Token。邮件邀请或指定了邮箱的链接只能由对应邮箱领取
2. 打开可信的邀请链接。若登录后未看到邀请，进入[团队管理](https://oixcloud.com/user/team)，展开「加入团队」，在「邀请链接或邀请码」粘贴完整链接或邀请码
3. 所有者可查看你在该团队的用量并管理连接权限，不能使用你的个人套餐或余额。确认来源后点「确认加入」
4. 在「团队订阅」核对团队名称、成员备注和 `#记录号`。记录号不是席位号。若提示邀请无效，先看是否已经加入，再检查邮箱、有效期和是否使用了最新链接

<figure class="guide-figure">
  <a href="/illustrations/account-team-join-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="接受邀请并找到团队订阅">
    <img src="/illustrations/account-team-join-zh.svg?v=20261213-2" alt="接受邀请并找到团队订阅" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>加入前后对照 · 链接已隐藏</figcaption>
</figure>

## 切换个人与团队套餐 {#switch}

以下切换步骤仅适用于网站账户。加入不会替换个人订阅，也无需先购买个人套餐。所有者使用自己的套餐入口，受邀成员在每台设备上单独选择。**只想切回个人时不要退出团队**

| 使用方式 | 在哪里选择 |
| --- | --- |
| oixFlow | [iPhone / iPad](/oixflow/connect#team-plan) 或 [Apple TV](/oixflow/apple-tv#team-plan) 的「oixCloud → 连接套餐」 |
| FlClash for oixCloud | [oixCloud 账户页](/flclash/connect#team-plan)的套餐列表 |
| oixCloud Helper | [macOS 控制面板](/other/surge#team-plan)的「账户」或[Linux / NAS（Docker）](/other/helper-linux#team-plan) |
| 路由器 | [oixClash OpenWrt](/other/oixclash-openwrt#team-plan) · [oixClash Merlin](/other/oixclash-merlin#team-plan)或[集成账户的 OpenClash](/other/openclash#team-plan) |

oixFlow 和 FlClash for oixCloud 请先断开再切换。选择后等节点刷新，核对当前套餐和实际启用的配置，再连接。只更改个人节点筛选不会改变团队授权。找不到选择入口时，先确认网页已显示有效席位，再检查所用版本是否支持团队套餐

### 第三方客户端导入团队订阅 {#import}

1. 免注册成员请向所有者索取对应的团队订阅地址。网站账户成员在[团队管理](https://oixcloud.com/user/team)找到自己的「团队订阅」，不要从用户中心的个人订阅地址复制
2. 使用对应的 Clash、Surge、Loon、Quantumult X 或 Shadowrocket 地址，在 App 中新增远程订阅，粘贴团队地址，用团队名称单独保存
3. 更新并选用团队配置或节点。切回个人时选回原配置或节点，不用删除团队订阅

成员可用线路限于套餐和所有者授权的 Edge / Home ISP 与 Fusion 系列。[Surge Mac 6.4.3 及以上版本](/other/surge#native-fusion)可直接更新团队的 Surge 配置，获取支持 AnyTLS 的 Fusion 节点。iPhone、iPad 或 Apple TV 上的兼容第三方 App 也可获取部分 Fusion 节点。团队席位不含 CIA、IXP、GIA，也不继承所有者的独享 IP 或个人中转

## 暂停、恢复或移除成员 {#manage}

在「成员与邀请」按备注、席位号或记录号搜索，按编号搜索时只填数字。展开成员，调整备注、线路或限速后点「保存设置」，让成员更新节点

**重置或移除前先核对身份**：成员列表中的 `#4` 是席位号，成员在「团队订阅」看到的 `#42` 是记录号。展开成员即可核对记录号，免注册席位另标「团队 Token」

<figure class="guide-figure">
  <a href="/illustrations/account-team-members-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="核对成员并管理连接权限">
    <img src="/illustrations/account-team-members-zh.svg?v=20261213-2" alt="核对成员并管理连接权限" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

| 需要做什么 | 影响与操作 |
| --- | --- |
| 暂时停用 | 「暂停」保留席位，之后可点「恢复」。批量暂停或恢复只处理本页勾选的可管理成员 |
| 团队 Token 或对应地址遗失、泄露 | **旧 Token 和订阅地址都会失效，已用流量保留**。核对备注和席位号后点「重置 Token」，私下发送新凭据，让成员重新登录或重新导入。节点更新后旧连接凭据失效 |
| 网站账户成员的团队订阅泄露 | **该成员的原订阅和连接凭据会失效**。点「重置连接凭据」后，让成员重新获取团队配置，第三方 App 需重新导入。暂停或重置要等节点更新，不保证立即断开已有连接 |
| 永久撤销或主动离开 | **旧 Token 和订阅失效，已用流量不退，原席位进入冷却，重新加入需重新分配席位**。所有者点「移除」，网站账户成员也可在「团队订阅」点「退出团队」。确认前核对冷却天数，之后在「冷却中的席位」查看可用时间（北京时间） |

套餐到期、结束或切换到个人套餐可能使团队暂时不可用，不等于成员已被移除。降档后显示「超出当前席位」时，请所有者核对有效套餐和席位范围，不要反复退出再加入

### 调整席位而不移除成员 {#seats}

**减少席位前先核对编号，不只看人数**。例如从 30 席换到 15 席，即使只占了 12 席，仍在 16 号席位的成员也会失去授权。请在原套餐有效时核对成员和待领取邀请

<figure class="guide-figure">
  <a href="/illustrations/account-team-seats-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="在切换套餐前调整席位">
    <img src="/illustrations/account-team-seats-zh.svg?v=20261213-2" alt="在切换套餐前调整席位" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 若页面提供「调整席位」，展开后在「选择成员」选需要保留的成员，在「目标席位」选新套餐范围内的编号
2. **目标已有成员时，两人会互换席位**。确认双方调整后的编号，再点「调整席位」并确认。换座不会更换订阅地址、清空用量或恢复已暂停的成员
3. 刷新[套餐管理](https://oixcloud.com/user/bought)，再次核对下一份套餐及受影响席位，再决定是否[切换](/account/plan-changes#manual-activation)。收到授权即将失效的提醒时，也要核对待激活顺序、续费目标和余额

已经超出范围的成员只能移入可用空位，不能替换其他成员、待领取邀请或冷却中的席位。没有空位时先检查不再需要的邀请，移除已加入的成员不会立即腾出席位

## 查看共享流量与操作日志 {#usage}

<figure class="guide-figure">
  <a href="/illustrations/account-team-overview-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="查看团队席位与共享流量">
    <img src="/illustrations/account-team-overview-zh.svg?v=20261223-4" alt="查看团队席位与共享流量" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

- **所有者**：看「本期团队用量」和「在席成员本期用量前 5 名」。排行只列在席成员，成员合计还含已离席成员。主账号用量由共享池总量减去成员用量估算，成员注销后可能偏高，「—」表示无法估算。成员明细不会重复扣费。共享流量达到 80%、90%、100% 时提醒所有者，一次跨过多档只提醒最高档
- **成员**：团队 Token 登录后，在支持的客户端区分共享池总用量与本席位用量，用量按席位统计，重置 Token 后保留。网站账户成员在「团队订阅」查看自己在该团队的用量。今日、本月和近 7 天按北京时间收到用量上报的日期统计，「—」表示没有记录，不等于用量为零
- **核对差异**：「近 7 天共享池用量」是采样趋势，不是账单。所有者可点「导出筛选结果 CSV」导出所有匹配行，文件含成员备注和用量（字节），请妥善保管；近 90 天的成员变动可查「操作日志」

共享流量用尽时，先让所有者检查[重置或套餐接续](/account/renewal)。订阅不可用或已恢复授权但仍看不到节点时，按[团队连接排查](/help/troubleshooting#team-access)逐项检查
