# Helper 本地端口与局域网接入

先完成 [安装与登录](/other/surge)。默认只监听本机回环地址，适合同一台 Mac 上的 Surge 或其他代理应用

<figure class="guide-figure">
  <a href="/illustrations/helper-lan-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="Helper · 本地端口与局域网访问">
    <img src="/illustrations/helper-lan-zh.svg?v=20261213-1" alt="Helper · 本地端口与局域网访问" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>右键点按 oixCloud 菜单栏图标后的菜单示意 · 虚构数据</figcaption>
</figure>

## 分清配置端口与代理端口

| 默认端口 | 用途 |
| --- | --- |
| `6172` | HTTP 配置与节点列表服务，不是普通 HTTP 代理 |
| `7100` | 菜单栏单端口模式的混合代理 |
| 从 `7200` 开始 | 多端口模式为节点分配的代理监听 |

右键点菜单栏 oixCloud 图标，「设置 → 本地端口…」只修改单端口模式的混合代理端口。配置服务端口以「接入」复制的网址为准，多端口模式在「节点」核对每个实际映射。改动后同步更新客户端并重新接入 Surge

默认配置服务是 `http://127.0.0.1:6172`，不同路径的用途如下：

| 路径 | 内容 |
| --- | --- |
| `/` | 当前模式的 Surge 配置 |
| `/list` | Surge `policy-path` 节点列表 |
| `/clash` | Clash YAML Provider，需由完整配置引用 |
| `/opensurge` | OpenSurge 导入配置 |
| `/map` | 菜单栏模式的多端口映射配置 |
| `/health` | 免鉴权的 HTTP 存活检查，返回 `ok` 后仍需测试代理连接 |
| `/status` | 运行版本、就绪状态及映射数量。监听非回环地址时必须配置 `lanAuth` 并通过鉴权 |

在控制面板打开「接入」，按用途选择：

- 「复制本机节点列表 URL」复制的是 Surge 的 `/list`，不是 Clash 的 `/clash`。启用鉴权时地址可能包含凭据，只粘贴到可信的兼容本机应用，不要分享
- 非 Homebrew 安装的 Helper 导出时会启用开机启动。需要接入 OpenSurge 时，点「导出 OpenSurge 配置」，再到 OpenSurge 的「来源」页导入 Finder 中选中的 YAML 文件

## 让可信局域网设备使用

**开启或关闭局域网访问都会清除固定监听单独指定的绑定地址，包括已停用的项目**。切换前先记录绑定地址并限制防火墙允许的来源

1. 在「设置 → 局域网访问鉴权…」设置专用用户名和密码
2. 开启「允许局域网访问」，检查系统防火墙是否允许来自可信局域网的访问
3. 在另一台设备填写 Helper 所在电脑的局域网 IP，而不是 `127.0.0.1`；根据用途使用配置服务端口或代理端口
4. 配置获取需要时使用 HTTP Basic 鉴权，代理按所用 HTTP / SOCKS5 协议填写鉴权信息
5. 更新目标客户端配置，建立新连接验证；Mac 的 IP、端口或鉴权变化后同步修改客户端

**重启后核对监听状态。** 本地端口、局域网访问和鉴权变更在 Helper 重启后生效。看到「重启后关闭」时，旧的局域网监听仍可能开放。请先完成登录、保存或支付，再按[原启动方式重启](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/troubleshooting.md#重启菜单栏程序)。确认「设置」中不再显示待重启提示，核对各监听地址和鉴权，再重新接入 Surge

只允许自己需要的网络范围，不要通过路由器转发把这些端口直接公开到互联网。局域网鉴权与 oixCloud 登录凭据是两套信息

## 固定映射与节点变化

### 在 Mac 管理固定端口 {#fixed-ports}

**应用启用的固定端口会替换自动映射。「仅固定端口」没有启用项时，全部映射会停用**。先记下其他应用正在使用的端口

1. 右键菜单栏图标，选「打开管理窗口 → 固定端口」。点「新增」，选节点，设置不重复的名称、协议和空闲端口。避开本地代理及配置服务端口
2. 核对「仅固定端口」下所有需要保留的项目均已启用，点「保存并应用」。只修改停用项时，点「保存」不会中断现有映射
3. 核对状态并从下游应用测试连接。必要时刷新本地订阅或重新接入 Surge。要恢复原模式，切到「自动映射」并应用，固定项会停用并保留

<figure class="guide-figure">
  <a href="/illustrations/helper-ports-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="保存前检查模式和启用的固定端口">
    <img src="/illustrations/helper-ports-zh.svg?v=20261223-3" alt="保存前检查模式和启用的固定端口" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

### 命令行与容器

命令行配置的 `listeners` 省略时按节点自动映射，空数组 `[]` 表示不创建映射监听，非空数组则只创建声明的端口。固定节点名称必须与实际列表完全一致；筛选移除该节点后，对应监听不会创建。更改[节点名称语言](/account/subscriptions#node-language)后，也要重新核对固定映射的名称

自动映射数量会随节点列表改变，不应在其他应用里假定某个自动端口永久对应同一个节点。需要固定端口的服务使用固定映射，并检查节点是否仍有权限

## UDP 与可达性

SOCKS5 的 UDP 转发另用 UDP 关联端口，仅开放 TCP 代理端口不够。使用容器或 NAT 时还要设置 UDP 范围和客户端可达的宣告地址，见 [Linux 与运行诊断](/other/helper-linux)

局域网访问失败时依次检查：监听地址、电脑 IP、防火墙、鉴权、节点是否保留、端口是否占用；配置页能打开并不表示代理节点可用
