# OpenClash 更新、筛选与排查

先[检查当前运行的配置](/other/openclash-connect)，再选择对应的更新方式。升级插件或内核前先[备份](/other/openclash#restore)

## 更新与节点筛选 {#_5-更新与节点筛选}

<figure class="guide-figure">
  <a href="/illustrations/openclash-filter-zh.svg?v=20261127-3" target="_blank" rel="noopener" aria-label="OpenClash 账户页的「节点筛选」和「更新配置」按钮">
    <img src="/illustrations/openclash-filter-zh.svg?v=20261127-3" alt="OpenClash 账户页的「节点筛选」和「更新配置」按钮" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

- **更新托管配置**：在「插件设置 → oixCloud」点「更新配置」。如果正在运行 `oixCloud.yaml`，插件会重启并加载新配置；如果正在用其他配置或已停止，只保存文件，需要时再切换启动
- **筛选托管节点**：团队线路由[所有者分配](/account/team#manage)。使用自己的套餐时，在同一标签点「节点筛选」，在打开的网站预览并保存，然后回插件点「更新配置」。使用同一条订阅地址的设备在各自刷新后生效。[订阅与筛选](/account/node-filters#apply-filter)
- **更新普通订阅**：在「配置订阅」更新对应的地址，也可为该项设置自动更新时间
- 升级插件或内核：先备份，在版本更新中分别选择对应下载入口，不要把插件升级和订阅更新混为一件事

## 连接后的设置

- [切换 TUN 或配置路由器 DNS](/other/openclash-network)
- [选择节点、添加规则或串联代理](/other/openclash-routing)
- [在线更新或手动替换 oix 内核](/other/openclash-core)

## 已登录，但订阅更新失败 {#validation}

「已保留原配置」表示这次更新没有覆盖原文件。先到「运行状态」确认实际运行的配置，保留可用文件和登录状态，无需恢复出厂设置

| 提示 | 下一步 |
| --- | --- |
| 订阅下载超时 | 检查路由器时间和网络，在「插件设置 → oixCloud」点「更新配置」重试 |
| 无法运行订阅校验 | 检查固件是否已安装 `ruby` 和 `ruby-yaml`，再核对[其他依赖](/other/openclash) |
| 订阅未通过内核配置校验 | 先[备份](/other/openclash#restore)，在「插件设置 → 版本更新」检查 LuCI 插件更新，另行核对 [oix 内核版本与架构](/other/openclash-core)。更新后重试，确认 `oixCloud.yaml` 加载成功 |

## 常见问题

| 现象 | 下一步 |
| --- | --- |
| 没有 oixCloud 标签 | 确认维护版本包含账户集成；上游通用安装包不保证有此入口，只有内核更新也无法增加标签 |
| 内核下载或启动失败 | 看当次日志，再查 CPU 架构、时间、空间和依赖；专用内核有独立下载来源，不能只凭 GitHub 是否可访问判断 |
| 登录成功却没有配置 | 先核对套餐或团队席位，再点「更新配置」。验证中断时重新发起登录，超时时先查路由器时间与网络。若提示席位暂停，联系管理员。最后核对 `oixCloud.yaml` |
| 路由器已运行，设备仍异常 | 核对设备网关、DNS、访问控制和 IPv6。解析到 `198.18.x.x` 时，先看 [Fake-IP 与连接记录](/other/openclash-network#fake-ip) |

反馈时注明固件、LuCI 插件和内核完整版本、设备型号、运行模式及复现时间。从「运行日志」摘录当时的错误，遮住账户、令牌、订阅地址和节点凭据，不要上传配置或备份文件。参考 [维护中的 OpenClash 集成](https://github.com/pickrui/OpenClash/tree/dev) 与 [OpenClash 上游安装说明](https://github.com/vernesong/OpenClash#快速开始)
