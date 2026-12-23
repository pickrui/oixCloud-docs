# Android TV 安装与配置 {#android-tv}

本页适用于 Android 电视和电视盒子。使用 Apple TV 请看 [oixFlow](/oixflow/apple-tv) 或[第三方电视 App](/other/apple-tv)

## 安装电视端应用 {#install}

1. 检查系统版本和处理器架构。FlClash for oixCloud v0.9.5 需要 Android 7.0 或以上，使用[普通 Android APK](/flclash/connect#downloads)。64 位 ARM 系统选 `arm64-v8a`，32 位 ARM 系统选 `armeabi-v7a`，x86_64 选 `x86_64`
2. 从[软件中心](https://oixcloud.com/client)下载并核对安装包。可用 U 盘传到电视，用文件管理器打开 APK。若系统要求授权，仅允许当前安装工具，安装后撤销该权限
3. 打开应用。用 oixCloud 账户的用户按下方步骤登录，只有第三方链接时跳到[从手机发送](#send)

## 在电视登录 oixCloud {#sign-in}

用遥控器进入「oixCloud」，输入邮箱和密码或选择 Access Token。用账户加入团队时[选择团队套餐](/flclash/connect#team-plan)。使用团队 Token 登录后直接等待加载。到「配置」确认已选中 oixCloud，继续[启动 VPN](#vpn)

## 从手机发送第三方链接 {#send}

此入口会拒绝识别为 oixCloud 的地址。**仅在可信的局域网内操作**，接收页使用 HTTP。请勿发送密码、Access Token 或公开二维码

<figure class="guide-figure">
  <a href="/illustrations/start-android-tv-zh.svg" target="_blank" rel="noopener" aria-label="电视显示二维码，手机发送链接，电视确认导入">
    <img src="/illustrations/start-android-tv-zh.svg" alt="电视显示二维码，手机发送链接，电视确认导入" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 手机和电视连到同一局域网。在电视选「配置 → 添加配置 → 从手机发送」，按提示允许「附近的设备」，保持接收窗口打开
2. 用手机相机扫描电视二维码，在打开的本地页面粘贴兼容的第三方订阅网址或节点分享链接，点「发送」
3. 在电视核对来源，点「导入」并选中新配置。再次发送时重新打开接收窗口并扫码

找不到入口时，确认系统将设备识别为电视，也可用「添加配置 → 链接」手动输入。扫码后打不开时检查电视是否有局域网 IPv4 地址，避免访客网络或设备隔离。只有单节点时，另查[分流设置](/flclash/import-nodes#standalone-node)

## 启动 VPN 并验证 {#vpn}

1. 在「代理」选节点，打开「工具 → 进阶配置 → 网络 → VPN」
2. 在「仪表盘 → 状态」点播放，允许系统 VPN 请求，出站选「规则」。检查「工具 → 访问控制」是否包含目标应用
3. 在电视重新打开目标应用并播放内容，到「请求 → 连接」核对[新请求与实际出口](/start/verify-connection)。手机能访问接收页只说明局域网互通
