# oixClash 局域网代理与高级接管

先按[OpenWrt](/other/oixclash-openwrt)或[梅林](/other/oixclash-merlin-connect)教程连接并核对[插件与内核版本](/other/oixclash#updates)。以下按 [v0.0.66](https://github.com/pickrui/oixclash-merlin/releases/tag/v0.0.66) 说明。只想让路由器按设备策略自动处理流量时，无需给设备手填代理

## OpenWrt 手动代理 {#openwrt}

1. 在主网打开「服务 → oixClash」，展开「高级接管」。记下原设置，保存时连接可能短暂中断。同一栏的[大陆 IP 直连](/other/oixclash-bypass#mainland)单独控制透明接管，设置手动代理时无需改动
2. 打开默认关闭的「局域网代理」，填写独立的「代理用户名」和「代理密码」，只用英文、数字和半角符号，用户名不能含冒号，点「保存并应用」。不要使用网站密码。再次编辑时两项都留空可沿用原凭据，要更换请同时填写
3. 在主网设备的应用里填写首页显示的路由器主网 IPv4、端口 `7890` 和上述凭据，选择 HTTP 或 SOCKS5。只支持 TCP。新建连接并核对出口，失败时检查主网接口、固件防火墙和应用认证支持。不要向公网开放端口

<figure class="guide-figure">
  <a href="/illustrations/oixclash-openwrt-lan-zh.svg?v=20261228-1" target="_blank" rel="noopener" aria-label="展开高级接管并核对局域网代理">
    <img src="/illustrations/oixclash-openwrt-lan-zh.svg?v=20261228-1" alt="展开高级接管并核对局域网代理" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

**关闭局域网代理并保存会清除凭据，开关和凭据均不随备份迁移**。停用前先撤销设备上的手动代理

## 梅林的认证开关 {#merlin}

打开「软件中心 → oixClash → 高级设置 · 代理、DNS 与规则 → 局域网代理认证」

梅林设备手动连接路由器 IP 的 `7890` 端口时，可开启「局域网代理认证」。默认关闭。**启用后手动 SOCKS5 UDP 停用**，透明接管的 TCP、UDP 和 DNS 不受影响。填写独立的「代理用户名」和「代理密码」，只用英文、数字和半角符号，用户名不能含冒号，点「保存并应用」，再给 HTTP 或 SOCKS5 TCP 客户端填写相同凭据。凭据不随备份导出，关闭认证并保存会清除凭据

## 游戏、通话和网页使用哪些端口 {#ports}

OpenWrt 在「高级接管」调整，梅林在「高级设置」调整。新装默认开启下面两项。OpenWrt 升级保留已有设置，旧配置缺少的这两项保持关闭

- **仅代理常用端口**只接管常用目标端口，其他真实地址端口通常直连。Fake-IP 仍交给内核还原。游戏或通话需要非常用端口时，先关闭此项，再按[接管方式](/other/oixclash-network#tun)检查 UDP
- **屏蔽 QUIC** 拦截范围内的 UDP/443，无需开启 UDP 转发。支持回退的应用会尝试 TCP。OpenWrt 的直连设备、绕过目标不受此项限制，IPv6 仅在双栈 TUN 下受控

每次只改一项，保存后重新打开应用测试。若没有改善，恢复原值并重新连接
