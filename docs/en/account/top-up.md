# Add funds and redeem top-up codes {#top-up}

A top-up adds account balance; buying a plan is a separate step. If checkout was opened from a plan purchase, [check what happens to the plan purchase](/en/account/plans#checkout-opened-from-a-plan-purchase).

<figure class="guide-figure">
  <a href="/illustrations/account-top-up-en.svg?v=20261105-1" target="_blank" rel="noopener" aria-label="Choose a method and check the top-up amount">
    <img src="/illustrations/account-top-up-en.svg?v=20261105-1" alt="Choose a method and check the top-up amount" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation · Fictional channel and amount</figcaption>
</figure>

For an on-chain transfer, see [Crypto top-ups and missing payments](/en/account/crypto-payments).

## Fiat top-ups {#fiat-top-up}

Use the fiat methods currently shown in checkout, such as Alipay or WeChat Pay. Available methods and amount limits follow the page.

1. Sign in, open [Cashier](https://oixcloud.com/user/v2/counter), choose a payment method and enter the amount.
2. Check **CNY / USD** beside the field. CNY is the RMB order amount. USD is a reference conversion: review and confirm the CNY amount before placing the order. Use CNY if the exchange rate is unavailable.
3. On a phone, use the button to open Alipay or WeChat Pay when offered. You can also use the QR code or payment link for that order. Check the actual amount and fees on the payment order.
4. Return to [Top-up History](https://oixcloud.com/user/code), verify the credit and refresh your balance. For checkout associated with a plan, also verify the resulting purchase in Plan Management.

::: warning Check the payment first
**If you were charged or are unsure, do not pay again.** Check the original order and [Top-up History](https://oixcloud.com/user/code), then [verify your plan](/en/account/payment-status). If the credit is missing, keep the order number, time, amount and receipt for a [payment ticket](/en/help/support#payment).

Confirm there was no charge. If an order was created, wait until it fails or closes before retrying. Refresh checkout to let the system select the gateway again. The payment method may keep the same name.
:::

### Payment limit or unavailable payment channel {#payment-limit}

Check the transaction in your payment app first. **If you were charged or the result is unclear, don’t pay again through another channel.** Continue only after confirming there was no charge and no order is pending.

- **Per-transaction maximum or minimum.** Choose an amount within the displayed range or another available method. If the provider allows separate balance top-ups, check the credit after each one. Adding funds alone neither reserves stock nor activates a team plan.
- **Payment channel temporarily unavailable.** Refresh checkout, choose another available method or try later. This message alone doesn’t establish that you exceeded a limit.

If you opened checkout from the plan store, [check the original automatic purchase](/en/account/payment-status#no-credit). Wait if it’s still processing to avoid a duplicate purchase.

### WeChat Pay or Alipay shows a page error or -1005 after scanning {#scan-error}

Check the transaction in the payment app first. A QR code can appear before the payment is complete.

- **Charged or unsure** — Keep the original order and stop scanning. Provide the payment method, transaction ID, time and amount. Hide payment codes, QR codes and verification codes.
- **No charge and the original order has failed or closed** — Sign in on your phone’s browser and check the billing period and amount in the original purchase flow. Select the Alipay or WeChat Pay button if offered and follow the instructions on the payment page or in the app. Avoid reusing the old QR code.

## Top-up codes and credit verification {#top-up-records}

<figure class="guide-figure">
  <a href="/illustrations/account-top-up-records-en.svg?v=20261213-2" target="_blank" rel="noopener" aria-label="Redeem a code and verify credited funds">
    <img src="/illustrations/account-top-up-records-en.svg?v=20261213-2" alt="Redeem a code and verify credited funds" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Interface simulation · Fictional channel, amounts and records; example code cannot be redeemed</figcaption>
</figure>

If you have a top-up code, open [Top-up Code and Records](https://oixcloud.com/user/code), enter the complete code and select **Redeem**. Check the record and balance, then [view the top-up receipt](/en/account/receipts) if needed. A top-up code is not an Access Token, subscription URL or payment order number.

| Situation | What to do |
| --- | --- |
| Payment debited but not credited | Check the original order and top-up records first. Keep the order number, amount, payment time and receipt; do not pay again. Use [missing-payment feedback](/en/account/crypto-payments#crypto-payment-feedback) for cryptocurrency or a [support ticket](/en/help/support) for other methods. |
| Order expired | If unpaid, create a new order and do not transfer to the old one. If already paid, check the original order and records before taking further action. |
| Too many pending orders | Follow the prompt to handle old orders. Verify any payment with an uncertain result before deleting its order just to place another one. |
| Balance or traffic differs after crediting | Check debt deductions, plan purchases, automatic renewal and automatic traffic reset. Adding funds alone does not increase an ordinary plan's traffic allowance. |
