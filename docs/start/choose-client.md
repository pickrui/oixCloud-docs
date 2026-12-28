# 我的设备应该使用哪个客户端？ {#choose-client}

先看[系统要求](/clients/#requirements)，再决定是否购买套餐。第三方 App 可能单独收费，购买套餐不含这些 App 的授权

## 先选设备 {#device}

| 设备 | 从这里开始 |
| --- | --- |
| iPhone / iPad | 能自行签名安装 IPA，选 [oixFlow](/oixflow/connect#self-sign)。没有签名条件，先看[第三方 App 导入订阅](/start/quick-start#import-subscription) |
| Windows、macOS、Linux 桌面、Android 手机 | 从[软件中心](https://oixcloud.com/client)下载 [FlClash for oixCloud](/flclash/connect#downloads)，确认应用里有 oixCloud 页 |
| 电视 | [Android TV](/flclash/android-tv) 可直接登录。[Apple TV 版 oixFlow](/oixflow/apple-tv) 通过 iPhone 或 iPad 同步账户，也可用[第三方电视 App](/other/apple-tv) |
| 路由器 | [梅林版 oixClash](/other/oixclash-merlin) 需要 KoolCenter 软件中心。OpenWrt 用户看[下方选择](#router) |

<figure class="guide-figure">
  <a href="/illustrations/start-devices-zh.svg" target="_blank" rel="noopener" aria-label="按设备和接入方式选择客户端">
    <img src="/illustrations/start-devices-zh.svg" alt="按设备和接入方式选择客户端" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 我手里的是哪种信息？ {#source}

- **账户或团队 Token**：优先选能登录的客户端。用网站账户加入团队后，在每台设备选择团队。团队 Token 登录后直接等待节点加载
- **订阅网址**：在兼容 App 里添加订阅。只有网址时无需寻找账户密码。先确认[线路兼容性](/account/nodes#fusion-access)，普通订阅无法获取全部托管线路
- **Mac 已装 Surge**：只需要兼容的 AnyTLS Fusion 时[直接导入](/other/surge-fusion#native-fusion)。需要托管 IXP 等专用线路时[使用 Helper](/other/surge#downloads)

## OpenWrt 选哪个？ {#router}

只想在一台电脑或手机上使用时，先装设备端客户端即可。需要让路由器统一管理多台设备时，再检查固件和可用空间

已有 [OpenClash](/other/openclash) 并能看到 oixCloud 标签，可沿用现有插件。新装且希望按设备控制时，先检查 [oixClash 的防火墙和依赖](/other/oixclash-openwrt#firewall)。切换前保留原设置和安装文件，同一时间只启用一个透明代理插件

选好后按[第一次使用](/start/quick-start)开通服务或直接连接
