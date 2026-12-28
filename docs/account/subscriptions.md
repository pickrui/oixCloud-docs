---
description: 选择订阅格式、设置节点筛选、恢复默认并确认多设备的生效范围
---

# 订阅与筛选

收到[团队 Token](/account/team-member#sign-in)可直接登录支持的客户端，用网站账户加入的成员请[选择团队套餐](/account/team-member#switch)。第三方 App 请[导入团队订阅](/account/team-member#import)。以下地址和筛选用于自己的套餐

[复制订阅网址](/start/quick-start#import-subscription) · [新增独立地址](#add-url) · [找不到节点](/account/node-filters#missing-nodes) · [筛选与恢复默认](/account/node-filters) · [Fusion DNS](/account/fusion-dns)

## 先选择接入方式

oixFlow、FlClash for oixCloud、集成账户入口的 OpenClash、Merlin 或 OpenWrt 上的 oixClash 和 oixCloud Helper 可以登录账户获取托管配置

其他兼容客户端在[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)选中所用的客户端，复制「完整配置」（Shadowrocket 为「通用订阅」），再[导入客户端](/start/quick-start#import-subscription)

[订阅管理](https://oixcloud.com/user/sub_manage)用于管理各地址与筛选，列表中的「复制 Token」只复制订阅 Token

「节点列表」只有节点，要由客户端已有的配置引用，不能当作完整配置直接启动。Access Token 是登录凭据，也不是订阅网址

### 用独立 Access Token 给一台设备单独筛选节点 {#add-url}

适用于支持 Access Token 登录的客户端和个人套餐。**同款客户端用邮箱密码、Google 或旧版 Apple 登录时，即使设备分别登录，修改订阅绑定仍会一起生效**。只想改变一台设备时，请使用仅供这台设备使用的手动 Access Token

1. 打开[订阅管理 → 第三方客户端订阅](https://oixcloud.com/user/sub_manage#personal-subscriptions)，点「新增」。列表为空时显示「新增地址」。达到数量上限时不会显示入口
2. 在「备注」填便于识别的设备名，例如「书房电脑」，不超过 30 个字符，不用保留名 `main`。可选项参数先留空，点「确认」，核对新记录
3. 进入 [Access Token 管理](https://oixcloud.com/user/token)，[新增个人 Token](/account/access-tokens#manual-token)或选用仅这台设备使用的手动 Token，在「订阅配置」选择刚才的备注。保存完整 Token，在目标设备用它登录。不要修改「已登录的客户端」里的绑定
4. 在新地址上[预览并保存筛选](/account/node-filters#preview-client)，回到目标设备[刷新节点](/account/node-filters#apply-filter)，核对两台设备各自的列表

**「复制 Token」只复制订阅标识**，不能用来登录或直接当订阅网址。普通第三方 App 需要主订阅时，请从[用户中心](https://oixcloud.com/user#subscription-details)复制对应格式的完整网址。删除地址会让旧网址失效并移除筛选，先确认没有其他设备使用

### 格式变更或 Smart 策略组提示 {#format-warning}

- **地址或引用的节点列表格式已变更**：在「订阅地址」的提示中点「编辑主订阅」，或在[订阅管理](https://oixcloud.com/user/sub_manage)打开「主订阅 → 编辑」。检查「可选项参数」和「订阅加密」中的 Age 设置。只移除不再需要的参数。未标记的地址和 oix DNS 模块不受影响
- **完整配置要求支持 Smart 策略组**：若客户端不支持，在主订阅的「可选项参数」中移除 `mihomo` 参数（例如 `mihomo=true`）和对应的分隔符，保留其他设置。如果「节点列表」未标记格式变更，也可在自己的配置中引用它

### 修改第三方订阅的可选项参数 {#parameters}

1. 在「使用 → 订阅管理」找到客户端实际使用的第三方订阅，点「编辑」。专用客户端订阅不显示这个输入框
2. 展开「可选项参数说明」，按客户端选择需要的参数。多个参数用 `&` 连接，例如 `&tfo=true&emoji=false` 表示启用 TCP Fast Open 并隐藏节点名前的国旗。留空使用默认设置。线路、地区和名称请在「节点筛选」设置
3. 保存的同名参数会覆盖网址中的值，并影响共用此地址的设备。核对后点「确认」，在目标 App 更新订阅并检查结果

<figure class="guide-figure">
  <a href="/illustrations/account-parameters-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="编辑第三方订阅的可选项参数">
    <img src="/illustrations/account-parameters-zh.svg?v=20261213-2" alt="编辑第三方订阅的可选项参数" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 哪些设备会一起改变？

筛选跟着**订阅地址**走。用邮箱/密码、Google 或历史 Apple 登录的同款官方客户端共用该客户端的绑定地址。手动创建的 Access Token 使用自己的绑定。两台设备只要使用同一条地址，修改筛选后都会在下次刷新时看到变化

- 已绑定个人订阅地址时，保存或恢复默认都会改动那条地址
- 未绑定个人地址时，面板能识别的官方客户端首次保存会自动创建或复用客户端专用地址，主订阅的筛选保留
- 普通第三方工具或脚本使用未绑定的 Access Token 时，可以读取和预览。要保存或恢复默认，先到 [Access Token 管理](https://oixcloud.com/user/token)，把这个 Token 的「订阅配置」设为一条个人订阅地址

### 长期未绑定的订阅什么时候会删除？ {#unlinked-clients}

每日任务首次发现一条专用客户端订阅没有绑定任何客户端登录或有效的 Access Token 时开始计时。折叠和删除从同一天算起，下线时不会立即删除订阅

- **连续未绑定满 60 天**，订阅默认折叠。前往[订阅管理](https://oixcloud.com/user/sub_manage) →「专用客户端订阅」，展开「连续 60 天未绑定的订阅」，可查看节点筛选和最早清理日期
- **连续未绑定满 180 天**，每日任务会删除这条订阅和节点筛选，旧地址失效，筛选无法恢复。主订阅和手动创建的订阅不受影响

要保留订阅，请在最早清理日期前打开 [Access Token 管理](https://oixcloud.com/user/token)，在对应客户端登录或有效 Access Token 的「订阅配置」中选择这条订阅。重新绑定会清空计时，订阅回到展开的列表。**只使用订阅地址或只编辑筛选不会重置计时**

如果订阅已被清理，先核对「订阅配置」。使用「默认主订阅」时，在专用客户端保存筛选会创建或复用该客户端的专用订阅。**已绑定其他地址时，保存会改动那条地址的筛选**，共用它的设备也会受影响

手动「删除」同样会移除筛选并使原地址失效。绑定这条订阅的客户端下次同步时会改用主订阅

## 账号自定义规则 {#account-rules}

网站 [自定义规则](https://oixcloud.com/user/rule) 按账号共用，修改会影响实际使用这份规则的订阅或客户端；节点筛选则按订阅地址保存，可因客户端而不同

如果保存时提示策略组大小写有误，按提示的行号和组名修改。使用自有节点或特定模板的组名时，保存后还要检查目标订阅；生成 Clash 配置时，找不到对应目标的规则会跳过

oixClash 使用这份账号规则，支持的插件版本可直接读取和编辑；网站保存后，在插件点「更新节点」获取，操作步骤见 [oixClash 账号规则](/other/oixclash-rules)。oixFlow App 内添加的本地分流规则仍在 App 中单独管理

清空并保存会删除账号规则，先保留需要的内容。保存成功后，还需确认客户端配置更新成功，并用新连接核对实际命中结果
