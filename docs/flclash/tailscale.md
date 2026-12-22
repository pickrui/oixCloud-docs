---
description: "Tailscale、子网与出口节点的操作步骤、适用范围与常见问题"
---

# Tailscale、子网与出口节点

## 添加并登录

<figure class="guide-figure">
  <a href="/illustrations/flclash-tailscale-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 授权 Tailscale 网络">
    <img src="/illustrations/flclash-tailscale-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 授权 Tailscale 网络" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 进入「工具 → Tailscale → 添加网络」
2. 设置网络名和设备名，选择交互式登录或认证密钥
3. 点「保存并登录」，完成浏览器授权或等待密钥注册
4. 若需要设备审批，到 Tailnet 管理后台批准
5. 选择有效配置并启动代理，确认网络状态后访问设备

仅登录不会接管流量。提示「未生效」时，检查当前运行配置是否包含该网络，以及是否与配置节点重名

## 自动路由

启用自动路由后，已知设备地址、MagicDNS 名称和获批子网通过该网络访问。临时分流、分流模块、附加规则和个人规则等可能先匹配，自动路由在保留的原配置规则之前。见[完整顺序](/flclash/routing-tools#order)

当前局域网内的地址继续留在本地。访问与本地同网段的远程子网，或通过主机名访问子网设备时，可添加显式指向该 Tailscale 网络的规则

在「工具 → Tailscale」选中网络，打开设备详情，对照最近上报的路径、最近握手成功时间和子网路由。点「测试设备延迟」，没有应答时再核对访问策略和实际服务，单次超时不能证明离线。要指定路径，点「添加规则」并用新连接验证

## 出口节点

出口节点可留空、选择可用设备，或按界面填写 `auto`、名称或 IP。配置出口后，还要在选择组中选中该网络，或添加指向它的规则，相应互联网流量才会使用出口节点

## 备份与移除

网络设置随备份保存，认证密钥与设备身份只留在当前设备。恢复到另一设备后重新登录；节点密钥过期时再次执行「保存并登录」

移除网络会清除本机身份。离线移除后如仍有旧设备记录，到 Tailnet 管理后台检查

## 功能边界

**v0.9.5 正式版**只主动访问 Tailnet，不接受 Tailnet 入站，也不能将本机发布为子网路由器或出口节点。v0.9.6-pre.1 起的测试版另有[本次会话访问权限](/flclash/beta#tailscale)。权限、设备审批、子网与出口授权仍受控制端管理

远端子网与出口节点的部署和授权可参考 [Tailscale 子网路由](https://tailscale.com/docs/features/subnet-routers) 与 [出口节点](https://tailscale.com/docs/features/exit-nodes) 官方文档；官方应用中的全局接管选项与这里的策略路由不同
