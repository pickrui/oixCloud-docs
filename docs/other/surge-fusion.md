# Surge Mac 直接导入 Fusion

先记下当前配置名称，导出并确认可以恢复。使用托管 IXP 等专用线路请改用 [oixCloud Helper](/other/surge#downloads)

## 在 Surge Mac 直接使用 AnyTLS Fusion {#native-fusion}

套餐包含 Fusion 时，[Surge Mac 6.4.3 及以上版本](https://manual.nssurge.com/policies/anytls.html)可以直接使用提供 AnyTLS 入口的 Fusion 节点，**无需安装 Helper**

1. 按套餐选择订阅地址：
   - **个人套餐**：打开[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)，选「Surge → 完整配置」，点「导入」或复制地址到 Surge 添加远程配置。若提示[格式已变更](/account/subscriptions#format-warning)，先检查主订阅设置
   - **团队席位**：在 Surge 中添加[团队的 Surge 订阅地址](/account/team-member#import)，不要使用个人地址
2. 在 Surge Mac 中更新并选中这份配置。用浏览器、订阅转换工具或其他 Mac 客户端获取订阅，可能看不到 Fusion 节点
3. 点菜单栏的 Surge 图标，在「Proxy」策略组中选择 Fusion 节点。[开启系统代理或增强模式](/other/surge-routing#capture-mode)后，访问一个使用该组的网站，在请求列表核对实际使用的节点

**完整配置无需额外安装 oix DNS 模块**。如果自己的配置只引用「节点列表」，请在「订阅地址 → Surge → oix DNS 模块」点「导入」，再到 Surge 启用[该模块](/account/fusion-dns#fusion-dns)，以便解析 Fusion 托管域名

**只看到 Fusion？** 个人订阅默认只显示兼容的 Fusion 节点，没有可用节点时才回退到其他线路。想同时使用 Edge 或 Home ISP，请在[节点筛选](/account/node-filters#preview-client)中将所需的 Fusion 档位和其他线路逐项设为「仅保留」，确认后回到 Surge 更新
