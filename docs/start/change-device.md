# 换手机或电脑后如何继续使用？ {#change-device}

仍能操作旧设备时，**先保留旧应用和配置**。换设备通常可以继续使用原套餐。旧设备丢失或怀疑凭据泄露时，优先[撤销相关登录](/account/client-sign-in#device-approval)

## 先保存需要迁移的内容 {#back-up}

- **只用托管节点**：记下登录邮箱、套餐和节点筛选，确认能接收验证邮件并使用两步验证。网站不会再次显示完整 Access Token
- **oixFlow 有自定义设置**：旧设备打开「设置 → 配置历史 → 加密备份」，开启完整备份并[导出到应用之外](/oixflow/sync#configuration-history)，单独保管密码。备份不含登录状态和受管节点
- **FlClash for oixCloud 有本地配置**：打开「工具 → 备份与恢复」，创建[本地备份](/flclash/backup)，确认成功后私下传给新设备
- **第三方 App**：记下订阅来源，导出自定义规则。换用另一款 App 时重新获取匹配格式，避免跨应用导入备份

<figure class="guide-figure">
  <a href="/illustrations/start-migration-zh.svg" target="_blank" rel="noopener" aria-label="先备份旧设备，在新设备验证后再处理原登录">
    <img src="/illustrations/start-migration-zh.svg" alt="先备份旧设备，在新设备验证后再处理原登录" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 在新设备上连接 {#reconnect}

1. [选择并安装客户端](/start/choose-client)。已有本地设置先备份。恢复同款应用的备份时，oixFlow 先核对差异，FlClash for oixCloud 优先选择性恢复，确认替换或删除范围后再继续
2. 用原账户重新登录。网站账户加入的团队需要[重新选择团队](/account/team-member#switch)。团队 Token 直接登录，遗失时请所有者重置。第三方 App 请[重新导入订阅](/start/quick-start#import-subscription)
3. 核对当前配置、节点、规则和应用范围，按提示授权系统代理或 VPN，再[验证新请求](/start/verify-connection)

## 最后处理旧设备 {#old-device}

**共用同一次登录的设备会一起下线**。先在[已登录的客户端](/account/client-sign-in#signed-in-clients)核对设备，仅下线旧设备独立使用的记录。若共用个人 Access Token，先给新设备和仍在用的脚本换上独立凭据，再撤销旧 Token。新增 Token 不会停用旧 Token

**旧设备下线后还能连接？** 已下载的节点配置可能仍能使用。若还能操作旧设备，可在不重新登录的情况下尝试刷新节点。单凭一次连接成功无法判断旧登录是否仍有效

若旧设备持有个人订阅网址，先确认其他设备的使用情况，再更换对应地址。要同时停用已下载的配置，还需[重置账户连接凭据](/account/security#泄露后的对应处理)。**所有共用这套凭据的设备都要刷新配置**，只想换机时无需重置
