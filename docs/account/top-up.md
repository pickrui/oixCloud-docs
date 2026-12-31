# 账户充值与充值码 {#top-up}

充值用于增加账户余额，与购买套餐是两个步骤。若从套餐购买流程进入收银台，[请核对自动购买的处理结果](/account/plans#从套餐购买进入收银台)

<figure class="guide-figure">
  <a href="/illustrations/account-top-up-zh.svg?v=20261105-1" target="_blank" rel="noopener" aria-label="选择支付方式并核对充值金额">
    <img src="/illustrations/account-top-up-zh.svg?v=20261105-1" alt="选择支付方式并核对充值金额" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>界面示意 · 虚构渠道与金额</figcaption>
</figure>

使用链上转账时，见[虚拟货币充值与未到账反馈](/account/crypto-payments)

## 法币充值 {#fiat-top-up}

法币充值使用收银台当前显示的支付宝、微信等支付方式，具体可用方式和金额上下限以页面为准

1. 登录并打开 [收银台](https://oixcloud.com/user/v2/counter)，选择支付方式，输入充值金额
2. 核对输入框旁的 **CNY／USD**。CNY 是人民币订单金额；USD 仅用于参考换算，点击「核对金额」后确认人民币金额再下单。汇率不可用时使用 CNY
3. 提交订单，在手机上可点「打开支付宝付款」或「打开微信付款」，也可使用当次订单的二维码或支付链接，实际付款金额及费用以支付订单为准
4. 返回网站，在 [充值记录](https://oixcloud.com/user/code) 核对入账金额并刷新余额；若是套餐购买带来的补款，再检查套餐管理的实际购买结果

::: warning 先确认是否扣款
**已经扣款或暂时无法确认时，不要再付一次**。先查原订单和[充值记录](https://oixcloud.com/user/code)，再[确认套餐是否已开通](/account/payment-status)。仍未到账时保留订单号、付款时间、金额和凭证，提交[付款问题服务单](/help/support#payment)

确认未扣款后，如果已生成订单，还要等原订单失败或关闭才能重试。刷新收银台时系统会重新选择支付网关，支付方式名称可能不变
:::

### 提示超出支付限额或支付通道不可用 {#payment-limit}

先查付款 App 的账单。**已扣款或结果不明时不要换渠道重付**。确认未扣款且没有待处理订单后，再按提示操作

- **单笔最高或最低金额**　按收银台显示的范围选择金额或其他可用方式。若渠道允许分次普通充值，每笔到账后核对余额。充值不预留套餐库存，也不会单独开通团队套餐
- **支付通道暂时不可用**　刷新收银台、改用其他可用方式或稍后再试。仅凭这一提示无法判断是否超额

若从套餐商店进入收银台，先[查原订单的自动购买结果](/account/payment-status#no-credit)。仍在处理时请等待，避免另买一份

### 微信或支付宝扫码后提示「页面遇到一点问题」或 -1005 {#scan-error}

扫码报错时，先在付款 App 的账单里核对这笔交易。收银台能显示二维码，也可能尚未完成付款

- **已扣款或结果不明**：保留原订单，不要重新扫码。请提供付款方式、交易单号、时间和金额，隐藏付款码、二维码和验证码
- **未扣款且原订单已失败或关闭**：用手机浏览器登录官网，从原购买入口重新核对套餐周期和金额。如果收银台显示「打开支付宝付款」或「打开微信付款」，点对应按钮，按打开的支付页或 App 提示继续，不要再扫旧码

## 充值码与到账核对 {#top-up-records}

<figure class="guide-figure">
  <a href="/illustrations/account-top-up-records-zh.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="使用充值码并核对到账记录">
    <img src="/illustrations/account-top-up-records-zh.svg?v=20261213-2" alt="使用充值码并核对到账记录" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>界面示意 · 虚构渠道、金额与记录，示例充值码不可使用</figcaption>
</figure>

已有充值码时，打开 [充值码与充值记录](https://oixcloud.com/user/code)，在「充值码」中输入完整代码，点「兑换」，成功后核对记录和余额。要保存到账凭证，请[查看充值账单](/account/receipts)。充值码不是 Access Token、订阅地址或支付订单号

| 遇到的情况 | 处理方式 |
| --- | --- |
| 已扣款但未到账 | 先核对原订单和充值记录，保留订单号、金额、付款时间及支付凭证，勿重复付款；虚拟货币使用 [未到账反馈](/account/crypto-payments#crypto-payment-feedback)，其他方式提交 [服务单](/help/support) |
| 订单已过期 | 未付款的重新下单，勿再向旧订单转账；已经付款的先查原订单和记录，不要直接再付一笔 |
| 待支付订单过多 | 按页面提示处理旧订单；已付款但结果不明的先核对，不要为了继续下单删除原订单 |
| 到账后余额或流量不符合预期 | 核对欠款抵扣、套餐购买、自动续费或自动重置结果；单纯充值不会直接给普通套餐增加流量 |
