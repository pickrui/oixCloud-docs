# oixCloud Helper 接入 Surge 与日常使用

先[安装并登录 Helper](/other/surge#downloads)。接入前备份当前 Surge 配置，只想添加节点可用[本地节点列表](/other/surge-routing#keep-profile)

## 选择接入模式

在控制面板的「接入」页直接切换模式，默认是本地多端口映射。右键或按住 Control 点按菜单栏图标仍可打开原菜单

| 模式 | 节点在哪里选择 | 适合的使用方式 |
| --- | --- | --- |
| 本地多端口映射 | Surge 的策略组 | 每个节点对应一个本地端口，由 Surge 选择或测试 |
| 单端口 | Helper「节点」页或自动选择 | 所有使用该端口的连接跟随 Helper 当前选择 |

多端口模式下，在「节点」页搜索节点名称或端口，点有效映射可复制本机地址，不会切换出口。单端口模式下，可搜索、收藏或按延迟排序，再选择节点

<figure class="guide-figure">
  <a href="/illustrations/helper-surge-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="Helper · 从菜单栏接入 Surge">
    <img src="/illustrations/helper-surge-zh.svg?v=20261213-1" alt="Helper · 从菜单栏接入 Surge" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

<span id="apply-helper"></span>

## 接入 Surge 并验证

1. 确认 Surge Mac 已安装并可运行，记下当前配置名称并导出备份
2. 在 Helper 的「概览」或「接入」页点「接入 Surge」，确认 Surge 已切换到这份配置
3. 在 Surge 开启所需的系统代理或增强模式，首次使用先保留规则模式
4. 多端口模式在 Surge 策略组选择节点；单端口模式在 Helper 选择节点
5. 打开目标网站，在 Surge 的连接记录核对命中策略与出口

使用 Helper 生成的配置时，Helper 和 Surge 都需要保持运行。写入配置成功不一定表示 Surge 自动切换成功；遇到提示时在 Surge 手动选择刚写入的配置

**停用 Helper** 时先关闭自动接入，在 Surge 切回原配置，确认新请求已不依赖 Helper 的本地端口，再退出 Helper 并重新测试

## 筛选、端口与日常更新

升级应用请看[更新 Helper](/other/surge#update-helper)。下面的操作只更新节点和接入配置

团队线路由[所有者分配](/account/team#manage)，以下筛选步骤用于自己的套餐

1. 打开「节点 → 节点筛选」，按线路、地区或名称选择，等预览显示要保留的节点，再点「保存」。要恢复智能优选，点「恢复默认」并确认，再「保存」
2. 保存后 Helper 会获取节点并更新映射。在网站改了筛选时，点 Helper 控制面板底部的刷新箭头。其他设备是否一起变化取决于[所用的订阅地址](/account/subscriptions)
3. Surge 还显示旧节点时，点「接入 → 重新接入 Surge」。想自动更新，可在首次手动接入后开启「节点更新后自动接入 Surge」，此选项默认关闭

更改接入模式、本地端口或局域网鉴权后，按 Helper 提示重新接入 Surge。「精简规则」在「接入」页设置

需要供其他应用或设备使用时，见 [本地端口与局域网接入](/other/helper-mapping)；服务器运行见 [Linux 与运行诊断](/other/helper-linux)

### 区分节点更新与网络出口 {#egress}

- 「设置 → 节点自动更新」默认每 24 小时获取节点。点选新间隔后即保存并生效，也可以点「节点 → 更新节点」立即刷新。是否把新节点写入 Surge 由「节点更新后自动接入 Surge」单独控制
- 多网卡时，在「设置 → 网络出口」选择网卡，保存并重启 Helper。节点连接和节点 DNS 会使用该网卡，浏览器与系统代理设置不变。**网卡不可用时不会自动改走其他出口**。需要恢复时选「自动选择」，保存并重启，再测试节点

## 商店、已购和充值 {#store}

**商店由个人账户结算，即使已经选中团队席位**。仅使用团队 Token 登录时没有商店。右键菜单栏图标，选「打开管理窗口 → 商店」

1. 「套餐」中选择周期、支付方式，按需填优惠码。点「查看报价」核对金额，在报价阶段取消不会创建订单
2. 充值时切到「充值」，选金额和支付方式，点「确认金额」核对后再决定是否提交
3. **关闭窗口不会取消已创建的订单**。支付结果不明时，先查余额、「已购」及网页充值记录，避免重复付款。激活或更换操作以「已购」中该订单状态为准

<figure class="guide-figure">
  <a href="/illustrations/helper-store-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="区分查看报价、检查已购和充值">
    <img src="/illustrations/helper-store-zh.svg?v=20261223-3" alt="区分查看报价、检查已购和充值" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 查看流量与连接异常 {#activity}

- **概览**：查看运行状态和最近 60 秒的流量趋势。点连接数进入「活动」，也可以直接切换到「活动」页
- **活动**：在「连接」检查当前连接，「节点流量」显示本次会话的估算值，不代表套餐用量。连接失败时看「异常」中的原因、错误码和次数，同类异常可能合并显示
- **设置 → 菜单栏显示网速**：默认关闭。开启后上方显示上传、下方显示下载，空闲时隐藏

## 连接后的设置

- [在 Surge 设置 DNS、选择节点或添加分流规则](/other/surge-routing)

## 常见问题

| 提示或现象 | 处理 |
| --- | --- |
| 本机配置服务未就绪 | 等待登录与节点获取，检查端口占用及 Helper 的操作反馈 |
| 配置已写入但未自动切换 | 在 Surge 手动选择生成的配置，再检查接管设置 |
| 切换全局模式后旧版本失效 | 先回到规则模式并重新接入 Surge，再更新 Helper。v0.1.6 及更早版本须先按[旧版升级步骤](/other/surge#downloads)迁移；全局模式下增加普通 DIRECT 规则不能修复代理回环 |
| DNS、TLS、证书时间或登录门户报错 | 按具体提示检查解析、系统时间及当前网络，完成网络登录；不要跳过 HTTPS 证书校验 |
| Token 或套餐受限 | 核对账户状态、套餐和凭据，不要把所有失败都当成节点故障 |

在控制面板底部点「诊断」。单端口模式检测当前节点，多端口模式最多抽检 5 个映射。HTTP 204 表示测试请求成功，UDP 和其他节点需另测。只有某个节点异常时，右键点按该行，选「检测此节点」或「检测此端口」

记录发生时间和版本，保留报告中的 `managed_dns` 一行。日志位置取决于[启动方式](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#日志)。分享前遮盖凭据、订阅地址和私人节点信息
