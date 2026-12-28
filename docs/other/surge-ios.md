# Surge iPhone 与 iPad 安装和订阅

从[软件中心](https://oixcloud.com/client#apple)查看下载入口，在 App Store 安装 Surge。要使用提供 AnyTLS 入口的 Fusion 节点，需有相应套餐并使用 [Surge iOS 5.17.0 或以上版本](https://manual.nssurge.com/policies/anytls.html)。Mac 用户请看[桌面版教程](/other/surge)

## 导入并连接 {#import}

**切换配置会改变当前规则、DNS 和策略组**。先保留原配置，记下原来的选择，不要覆盖自己维护的文件

1. 个人套餐在 Safari 打开[用户中心 → 订阅地址](https://oixcloud.com/user#subscription-details)，选择「Surge」，在「完整配置」一行点「导入」，确认由 Surge 打开。若提示格式变化，先[核对订阅设置](/account/subscriptions#format-warning)
2. 手动导入时复制完整配置网址，打开 Surge 的配置列表，从 URL 下载并选用这份配置。团队成员改用[团队的 Surge 地址](/account/team-member#import)。两种导入方法选一种即可
3. 在 Surge 内更新配置，使用规则模式，在策略组中选择节点。启动并允许系统添加 VPN 配置，访问应走代理的网站，在请求记录中核对命中策略和节点

<figure class="guide-figure">
  <a href="/illustrations/account-surge-ios-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="选择 Surge 完整配置或为节点列表添加 DNS 模块">
    <img src="/illustrations/account-surge-ios-zh.svg?v=20261223-4" alt="选择 Surge 完整配置或为节点列表添加 DNS 模块" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 保留自己的规则 {#dns}

已有配置使用外部策略组时，在该组引用「节点列表」地址，更新后核对成员。若使用依赖专用 DNS 的 Fusion 节点，在网站「Surge → oix DNS 模块」点「导入」，到 Surge 的模块列表启用 `oixCloud DNS`，重连测试。默认完整配置已含所需 DNS。订阅、模块网址和二维码都请保密

## 更新后没有预期节点 {#check}

- 在目标设备的 Surge 内更新，避免用浏览器或转换服务代取。若只见 Fusion，按[筛选教程](/account/node-filters#preview-client)同时保留所需线路
- 原规则不再生效时，在配置列表切回之前保存的配置，重连并核对新请求。要在电视上使用，按[Surge tvOS 部署步骤](/other/apple-tv#surge)操作
