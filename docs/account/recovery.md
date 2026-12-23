# 找回账户与恢复登录

先在仍能使用的设备上核对账户邮箱、套餐和到期日。**先保留当前登录，确认能收取该邮箱的邮件**。注册新账户不会转移原套餐

## 选对密码操作 {#choose}

| 情况 | 操作及影响 |
| --- | --- |
| 用 Google 注册，第一次设置密码 | 在欢迎邮件中点「设置登录密码」，30 分钟内完成。重新登录网站即可，保留客户端登录、订阅及安全设置。链接过期仍可用 Google 登录 |
| 记得密码，想换一个 | [在账户设置修改](/account/security#change-password)。撤销所有客户端登录和 Access Token，清除 Passkey，更换主订阅地址并清空该地址的配置与筛选。保留两步验证 |
| 忘记密码或丢失验证器 | 邮件重置有上述改密影响，还会关闭两步验证。若能用已有 Passkey 登录，可先登录核对账户 |

**已验证邮箱的其他个人订阅地址通常不变**。若通过重置首次认领未验证邮箱，还会撤销全部个人订阅、更换节点连接凭据并解除 Telegram 和历史 Apple 关联

<figure class="guide-figure">
  <a href="/illustrations/account-recovery-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="从原账户邮箱申请重置链接">
    <img src="/illustrations/account-recovery-zh.svg?v=20261223-4" alt="从原账户邮箱申请重置链接" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 通过邮件重置 {#reset}

1. 先记录主订阅的筛选条件和需要重新登录的设备。打开[忘记密码](https://oixcloud.com/password/reset)，或在[登录密码](https://oixcloud.com/user/edit#settings-password)下点「当前密码已忘记？」
2. 输入原账户邮箱，点「发送重置邮件」，若弹出验证请按提示完成。检查收件箱和垃圾邮件，30 分钟内打开一次性链接。过期时点「重新发送重置邮件」
3. 输入两次新密码，确认能接受上表中的影响，再点「重置密码」。不要转发邮件或重置链接
4. 登录网站，核对原套餐，重新设置[两步验证和 Passkey](/account/security#passkey)。让客户端重新登录，为需要的设备或脚本[新增 Access Token](/account/access-tokens#manual-token)，替换主订阅地址并恢复筛选。更新后检查节点和出口

## 以前只用 Apple 登录 {#apple}

不要先卸载或退出旧 App。核对原账户邮箱，曾使用「隐藏邮件地址」时先检查中转地址的邮件转发。用原账户邮箱和密码登录，或在客户端使用该账户已有的有效 Access Token。无法收到邮件时先恢复邮箱访问权限。还能登录网站时，可通过[服务单](/help/support)提供非敏感信息申请核查
