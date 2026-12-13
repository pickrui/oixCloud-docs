---
description: 邀请成员、领取团队席位、切换个人与团队套餐、管理连接权限并核对共享流量
---

# 团队套餐管理

每人使用自己的账户。**所有者**用购买套餐的账户连接，在网页管理席位；**受邀成员**先接受邀请，再在需要的设备上选择团队。不要共享主账户、Access Token 或订阅地址

- **所有者**：打开「使用 → [团队管理](https://oixcloud.com/user/team)」，查看可用席位并[邀请成员](#invite)
- **成员**：没有「团队管理」菜单时，打开「使用 → Access Token → [加入团队或查看团队订阅](https://oixcloud.com/user/team)」，无需创建 Token。已有邀请请[确认加入](#join)，已加入请[切换套餐](#switch)

## 邀请成员与分配席位 {#invite}

购买前看套餐商店标注的席位数，购买后以订单和「团队管理」页为准。**席位总数包含所有者**。例如，若 Team 显示 15 席，最多可邀请 14 人；若 Enterprise 显示 30 席，最多可邀请 29 人。已暂停的成员、未过期的待领取邀请和冷却中的席位都占名额

1. 双方先验证各自的账户邮箱。所有者可设置「团队名称」，方便成员区分多个团队。企业邮箱域名的 TXT 验证是可选项，不影响邀请和加入
2. 在团队页展开「邀请成员」，填写成员可见的备注。限速单位是 Mbps，填 `0` 沿用套餐速度，不能突破套餐上限。限速不等于每人可用的流量
3. 在「可用线路」至少勾选一项。若成员在 Android、电脑或路由器上使用第三方客户端，请保留「Edge / Home ISP」，不要只选 Fusion
4. 选择下列一种方式邀请。每份邀请预留一个席位，**7 天内只能领取一次**。成员领取且授权正常时，「待加入」变为「使用中」。若显示其他状态，请[检查团队权限](/help/troubleshooting#team-access)

<figure class="guide-figure">
  <a href="/illustrations/account-team-invite-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="邀请成员并设置可用线路">
    <img src="/illustrations/account-team-invite-zh.svg?v=20261213-2" alt="邀请成员并设置可用线路" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

| 方式 | 操作 |
| --- | --- |
| 私下发链接 | 「邀请邮箱」可留空或填一个邮箱。点「生成邀请链接」，离开前复制，链接只显示一次。未绑定邮箱时，请仅发给受邀人 |
| 发送邮件 | 每行一个邮箱，去重后最多 30 个，先确认席位足够。点「发送邮件邀请」并确认。同批共用线路和限速，批量邀请的备注会附上席位号 |

收不到邮件时先核对收件邮箱和垃圾邮件。**重新发送会使旧链接失效**，点「重新发送邮件」会向原邮箱发送新的 7 天链接。邮箱填错或手动链接丢失时，先「撤销邀请」再重新邀请，未领取的席位会立即释放

## 接受邀请，加入团队 {#join}

1. 使用自己的账户登录并验证邮箱。邮件邀请或指定了邮箱的链接只能由对应邮箱领取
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

加入不会替换个人订阅，也无需先购买个人套餐。所有者使用自己的套餐入口，受邀成员在每台设备上单独选择。**只想切回个人时不要退出团队**

| 使用方式 | 在哪里选择 |
| --- | --- |
| oixFlow | [iPhone / iPad](/oixflow/connect#team-plan) 或 [Apple TV](/oixflow/apple-tv#team-plan) 的「oixCloud → 连接套餐」 |
| FlClash for oixCloud | [oixCloud 账户页](/flclash/connect#team-plan)的套餐列表 |
| oixCloud Helper | [macOS 控制面板](/other/surge#team-plan)的「账户」或[Linux / NAS（Docker）](/other/helper-linux#team-plan) |
| 路由器 | [oixClash 的 OpenWrt 和梅林入口](/other/oixclash#team-plan)或[集成账户的 OpenClash](/other/openclash#team-plan) |

oixFlow 和 FlClash for oixCloud 请先断开再切换。选择后等节点刷新，核对当前套餐和实际启用的配置，再连接。只更改个人节点筛选不会改变团队授权。找不到选择入口时，先确认网页已显示有效席位，再检查所用版本是否支持团队套餐

### 第三方客户端导入团队订阅 {#import}

1. 在[团队管理](https://oixcloud.com/user/team)找到自己的「团队订阅」，不要从用户中心的个人订阅地址复制
2. 复制对应的 Clash、Surge、Loon、Quantumult X 或 Shadowrocket 地址，在 App 中新增远程订阅，粘贴团队地址，用团队名称单独保存
3. 更新并选用团队配置或节点。切回个人时选回原配置或节点，不用删除团队订阅

成员可用线路限于套餐和所有者授权的 Edge / Home ISP 与 Fusion 系列。第三方 App 仅在 iPhone、iPad 或 Apple TV 上支持相应入口时才能获取 Fusion。团队席位不含 CIA、IXP、GIA，也不继承所有者的独享 IP 或个人中转

## 暂停、恢复或移除成员 {#manage}

在「成员与邀请」按备注、席位号或记录号搜索，按编号搜索时只填数字。展开成员，调整备注、线路或限速后点「保存设置」，让成员更新节点

**重置或移除前先核对身份**：成员列表中的 `#4` 是席位号，成员在「团队订阅」看到的 `#42` 是记录号。若搜到多条结果，点「导出筛选结果 CSV」，对照记录号、席位号和备注，确认操作对象

<figure class="guide-figure">
  <a href="/illustrations/account-team-members-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="核对成员并管理连接权限">
    <img src="/illustrations/account-team-members-zh.svg?v=20261213-2" alt="核对成员并管理连接权限" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

| 需要做什么 | 影响与操作 |
| --- | --- |
| 暂时停用 | 「暂停」保留席位，之后可点「恢复」。批量暂停或恢复只处理本页勾选的可管理成员 |
| 团队订阅泄露 | **该成员的原订阅和连接凭据会失效**。点「重置连接凭据」后，让成员重新获取团队配置，第三方 App 需重新导入。暂停或重置要等节点更新，不保证立即断开已有连接 |
| 永久撤销或主动离开 | **旧订阅失效，已用流量不退，原席位进入冷却，重新加入需要新邀请**。所有者点「移除」，成员本人在「团队订阅」点「退出团队」。确认前核对冷却天数，之后在「冷却中的席位」查看可用时间（北京时间） |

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
  <a href="/illustrations/account-team-overview-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="查看团队席位与共享流量">
    <img src="/illustrations/account-team-overview-zh.svg?v=20261213-2" alt="查看团队席位与共享流量" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

- **所有者**：看「本期团队用量」和「本期成员用量前 5 名」。共享池包含所有者的用量，成员明细不会再次扣费，也不是个人配额。共享流量达到 80%、90%、100% 时提醒所有者，一次跨过多档只提醒最高档
- **成员**：在「团队订阅」查看自己在该团队的用量。今日、本月和近 7 天按北京时间收到用量上报的日期统计，「—」表示没有记录，不等于用量为零
- **核对差异**：「近 7 天共享池用量」是采样趋势，不是账单。所有者可点「导出筛选结果 CSV」导出所有匹配行，文件含成员备注和用量（字节），请妥善保管；近 90 天的成员变动可查「操作日志」

共享流量用尽时，先让所有者检查[重置或套餐接续](/account/renewal)。订阅不可用或已恢复授权但仍看不到节点时，按[团队连接排查](/help/troubleshooting#team-access)逐项检查
