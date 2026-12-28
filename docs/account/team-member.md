# 加入团队与使用团队套餐

需要分配席位？请看[所有者指南](/account/team)

**作为成员**，先按下表选择入口，无需购买个人套餐。团队邀请码只用于加入团队。受邀邮箱还没有账户时先[注册](/account/register)，收到团队 Token 或订阅网址时可跳过注册

| 成员收到的是 | 怎么使用 |
| --- | --- |
| 团队 Token | [按设备使用令牌登录](#sign-in)，无需注册网站账户或选择套餐 |
| 团队订阅地址 | 在[第三方客户端导入](#import)，不要粘贴到登录框 |
| 邀请链接或邀请码 | 用自己的网站账户[确认加入](#join)，再在每台设备上[选择团队](#switch)，无需购买个人套餐 |

## 使用团队 Token 登录 {#sign-in}

使用所有者发给你的完整团队 Token，无需创建个人令牌或切换套餐。按设备选择入口

- **[oixFlow](/oixflow/connect#team-plan) 和 [FlClash for oixCloud](/flclash/connect#team-plan)**　到 oixCloud 登录页，选「Access Token」并粘贴令牌
- **[Apple TV](/oixflow/apple-tv#team-plan)**　两端使用同一 Apple 账户。**同步会替换电视现有的节点、订阅和策略组**，关闭同步时可选择恢复原配置。先在 iPhone 或 iPad 用团队 Token 登录并开启「同步到 Apple TV」，再在电视上开启「iCloud 同步」
- **oixCloud Helper**　[macOS](/other/surge#team-plan) 在「概览 → 登录」粘贴令牌。[Linux / NAS](/other/helper-linux#team-plan) 在 `config.json` 填写 `accessToken`，不要设置成员记录号
- **路由器**　[oixClash OpenWrt](/other/oixclash-openwrt#team-plan) 点「用令牌登录」，[梅林](/other/oixclash-merlin-connect#team-plan) 填写「登录令牌」。[集成版 OpenClash](/other/openclash-connect#team-plan) 在「插件设置 → oixCloud」选择「Token 登录」

等节点加载后[验证连接](/start/verify-connection)。遗失 Token 时请所有者[重置](/account/team#manage)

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
| 路由器 | [oixClash OpenWrt](/other/oixclash-openwrt#team-plan) · [oixClash Merlin](/other/oixclash-merlin-connect#team-plan)或[集成账户的 OpenClash](/other/openclash-connect#team-plan) |

oixFlow 和 FlClash for oixCloud 请先断开再切换。选择后等节点刷新，核对当前套餐和实际启用的配置，再连接。只更改个人节点筛选不会改变团队授权。找不到选择入口时，先确认网页已显示有效席位，再检查所用版本是否支持团队套餐

## 第三方客户端导入团队订阅 {#import}

1. 免注册成员请向所有者索取对应的团队订阅地址。网站账户成员在[团队管理](https://oixcloud.com/user/team)找到自己的「团队订阅」，不要从用户中心的个人订阅地址复制
2. 使用对应的 Clash、Surge、Loon、Quantumult X 或 Shadowrocket 地址，在 App 中新增远程订阅，粘贴团队地址，用团队名称单独保存
3. 更新并选用团队配置或节点。切回个人时选回原配置或节点，不用删除团队订阅

成员可用线路限于套餐和所有者授权的 Edge / Home ISP 与 Fusion 系列。[Surge Mac 6.4.3 及以上版本](/other/surge-fusion#native-fusion)可直接更新团队的 Surge 配置，获取支持 AnyTLS 的 Fusion 节点。iPhone、iPad 或 Apple TV 上的兼容第三方 App 也可获取部分 Fusion 节点。团队席位不含 CIA、IXP、GIA，也不继承所有者的独享 IP 或个人中转

## 查看席位用量

**成员**：团队 Token 登录后，在支持的客户端区分共享池总用量与本席位用量，用量按席位统计，重置 Token 后保留。网站账户成员在「团队订阅」查看自己在该团队的用量。今日、本月和近 7 天按北京时间收到用量上报的日期统计，「—」表示没有记录，不等于用量为零

共享流量用尽时，先让所有者检查[重置或套餐接续](/account/renewal)。订阅不可用或已恢复授权但仍看不到节点时，按[团队连接排查](/help/troubleshooting#team-access)逐项检查
