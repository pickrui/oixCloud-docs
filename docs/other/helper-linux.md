# Helper Linux 与运行诊断

Linux / NAS 使用公开容器镜像 `ghcr.io/pickrui/oixcloud-external-proxy-program:latest`，支持 `linux/amd64` 与 `linux/arm64`，需要 Docker Engine 与 Docker Compose。GitHub Release 中的 `-amd64`、`-arm64` 和 `-legacy` 文件均用于 macOS，不是 Linux 独立程序

## 已有容器先检查数据卷 {#migration}

**重建容器会中断连接，未持久化的设备身份和端口映射可能丢失**。新安装可跳到下一节。沿用默认用户 `10001:10001` 时保留原 `oixcloud-data` 卷，不要执行 `docker compose down -v`

1. 自定义过容器用户且旧镜像为 v0.1.7 或更早时，先按[数据卷检查步骤](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/docker.md#只读文件系统与数据卷)核对实际 UID、系统登记的主目录和挂载。即使 `HOME=/data`，旧数据也可能在其他主目录中
2. 若数据在卷外，执行 `docker compose stop helper` 并保留旧容器。私下备份原主目录的 Helper 数据，包含隐藏文件、设备身份和端口映射，再按原相对路径迁移到持久卷，避免覆盖已有数据
3. v0.1.8 起官方镜像默认将状态保存在 `/data`。确认挂载为可写，实际用户可读配置并读写状态子目录，核对文件属主后再启动或重建。用下方状态命令核对节点、映射并实际连接

## 先验证配置，再启动


<figure class="guide-figure">
  <a href="/illustrations/helper-linux-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="oixCloud Helper · Linux / Docker Helper 运行与状态检查">
    <img src="/illustrations/helper-linux-zh.svg?v=20261223-4" alt="oixCloud Helper · Linux / Docker Helper 运行与状态检查" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

按[公开 Docker 教程](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/docker.md)取得 `compose.yaml`、`config.example.json` 和自定义规则文件，将示例复制为 `config.json`。在 `accessToken` 填入网站[新增时显示的完整 Access Token](/account/access-tokens#manual-token)，也可用 `email` 和 `password` 登录。局域网鉴权另行设置。让实际容器用户（默认 `10001:10001`）可读，并限制其他用户访问

::: warning 启动前限制访问
默认 Compose 向宿主机所有接口发布端口。先设置 `lanAuth` 并限制防火墙，逐项检查固定 `listeners`。仅本机使用时把 `ports` 的宿主机地址限制为 `127.0.0.1`。这不会改变容器内的默认监听地址 `0.0.0.0:6172`
:::

官方示例发布 TCP `6172`、TCP `7200–7399` 和 UDP `10000–10099`。旧映射可能超出范围，先调整 `ports` 并[检查持久卷](#migration)。此时先不要启动，继续确认套餐和配置

免注册成员请先[配置团队 Token](#team-plan)，再按顺序执行下方命令。用网站账户加入团队时，先在 Compose 目录执行下方第一行拉取镜像，再[设置成员记录号](#team-plan)，最后从配置检查继续。使用个人套餐时依次执行：

```sh
docker compose pull
docker compose run --rm --no-deps helper --check-config --config /config/config.json
docker compose run --rm --no-deps helper --diagnose-config --map --listen 0.0.0.0:6172 --bind 0.0.0.0 --config /config/config.json
docker compose up -d
docker compose ps
```

逐条确认成功后再执行下一条。配置检查返回 `0` 表示通过、`2` 表示配置问题，不会登录账户。端口诊断只在临时容器内短暂绑定后释放，不会检查宿主机端口冲突，也不会验证上游网络或防火墙；启动后还需确认容器状态与实际连接

容器启动后直接获取托管节点，不需要批准设备；首次登录时账户会收到新设备登录提醒，见 [新设备登录与提醒](/account/client-sign-in#device-approval)

## 切换团队套餐 {#team-plan}

**[团队 Token](/account/team-member#sign-in)**：在 `config.json` 的 `accessToken` 填入团队 Token，不设 `teamMemberID` 或 `--team-member-id`，跳过团队查询。无需切换套餐，以下切换步骤仅适用于网站账户

要用[团队席位](/account/team-member#switch)，请在启动服务前单独列出当前登录账户的团队记录，不要把查询命令和服务启动参数一起使用：

```sh
docker compose run --rm --no-deps helper --config /config/config.json --teams
```

启动参数 `--team-member-id` 优先于配置文件，请先核对是否有覆盖。使用团队时，在 `config.json` 顶层将 `teamMemberID` 设为目标记录的数字编号，不是席位号。切回个人时删除该字段和对应启动参数。首次安装按上方步骤检查配置并启动即可

已有容器时，先重新检查配置。**重建会中断现有连接**，确认可以短暂断网后执行 `docker compose up -d --force-recreate helper`，再更新下游客户端的本地订阅

## 核对运行结果

在宿主机的 Compose 目录另开终端，先查 HTTP 服务，再通过容器内命令查看运行状态

```sh
curl --fail http://127.0.0.1:6172/health
docker compose exec helper oixcloud-external-proxy-program --action status
```

`/health` 返回 `ok` 仅表示 HTTP 服务存活。`--action status` 显示版本、模式、运行时长、最近刷新、节点与映射数量、就绪状态和绑定错误；`ready` 不代表所有节点都已测通，也不会触发订阅刷新

### 查看管理页 {#manage}

Linux 服务的 `/manage` 可查看流量、连接和端口映射。默认仅接受容器内回环访问，宿主机访问已映射端口也可能被视为远程。**管理页使用 HTTP，不要暴露到公网**

确需在可信局域网查看时，先配置 `lanAuth`，限制宿主机发布地址和防火墙来源。在 Compose 的 `command` 中加入 `--web-lan`，完成[数据检查](#migration)后重建。用浏览器访问 `http://路由器或主机的局域网地址:6172/manage`，替换为实际主机地址与端口。管理页只接受 IP 地址或 `localhost` 作为主机名。无需远程访问时移除该参数并重建

### 在哪里选择节点和设置规则 {#routing}

- **选择节点**：默认 Compose 使用多端口映射。在使用这些映射的客户端中，打开手动策略组，选择映射节点；只接入固定端口的应用使用该端口对应的节点。使用固定 `listeners` 时，按[监听项与节点的对应关系](/other/helper-mapping)核对端口
- **示例**：若[管理页](#manage)显示「节点 A → 7216」，Compose 将宿主机 `8216` 映射到容器 `7216`，应用应连接宿主机的 `8216`。按实际映射填写，`6172` 默认用于配置和状态
- **给网站指定出口**：导入 Helper 生成的 Surge 配置时，可在 Compose 挂载到 `/config/custom.conf` 的文件中[添加规则](/other/surge-routing#routing-rules)，保存后让客户端重新获取配置。只导入节点列表时，在接收客户端设置分流规则和策略组
- **多跳**：需要托管中继时，在网站[设置内部中继](/account/relay#内部中继)，回到接收客户端选入口节点。完成后重新访问目标，在接收客户端查看命中的规则和出口

### 验证使用代理的应用 {#capture-dns}

在使用代理的应用里填入宿主机地址和已发布的代理端口，打开一个网站验证。默认的 `6172` 提供配置和状态。要让整台设备走代理、切换规则模式或更改网站 DNS，在实际接管流量的客户端设置，例如 [FlClash for oixCloud](/flclash/capture) 或 [Surge Mac](/other/surge-routing#capture-mode)，在那里也能核对新请求和出口


## 使用容器时检查这些设置

| 项目 | 要求 |
| --- | --- |
| 配置 | 挂载到 `/config/config.json`，建议只读；实际运行用户必须可读 |
| 状态 | `/data` 持久化且对该用户可写 |
| 订阅 | 发布实际 HTTP 端口，默认 `6172` |
| 代理 | 发布固定监听的 TCP 端口，或实际自动映射范围；只发布 `6172` 无法代理流量 |
| UDP | 设置 `udpPortRange`，按相同端口号发布 UDP 范围 |
| NAT / bridge | `udpAdvertiseAddress` 填客户端可达的宿主机 IPv4；它只改变宣告地址，不代替监听和端口映射 |
| 健康检查 | 修改 HTTP 端口时同步 `OIXCLOUD_SERVE_PORT` |

先配置局域网鉴权，再开放非回环监听。订阅监听和代理监听是两个设置；命令行分别使用 `--listen` 与 `--bind`，同时检查固定监听的地址。限制宿主机发布地址和防火墙范围，使之符合实际局域网需求

通过 Docker 主机端口或局域网订阅 `/clash` 时，如果有节点却看不到用量和到期时间，检查是否已配置 `lanAuth`，并在订阅请求中提供对应的用户名和密码。未启用鉴权时，局域网客户端仍能获取节点列表，但不会收到这些账户信息

## 更新筛选与定位问题

1. 在网站[订阅管理](https://oixcloud.com/user/sub_manage)编辑容器实际使用的订阅地址，或在使用**同一条地址**的 macOS Helper 调整筛选。手动 Access Token 可在网站的[订阅配置](/account/subscriptions)核对绑定
2. 保存后点[管理页](#manage)的「更新节点」，或执行 `docker compose exec helper oixcloud-external-proxy-program --action refresh`。`accepted` 表示已受理。刷新进行中或距上次受理不足 10 秒时，命令返回 `busy`，网页请求返回 HTTP 429，稍后再试
3. 用 `--action status` 确认 `nodeRefreshResult` 为 `ok` 且 `lastSuccessAt` 已更新，核对 `nodeCount` 和 `mappingCount`，再让下游客户端重新获取配置并连接一个保留的节点。管理页的「暂停刷新」只暂停页面轮询，后台仍按计划更新节点

<figure class="guide-figure">
  <a href="/illustrations/helper-linux-refresh-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="请求刷新后再次查询节点和映射状态">
    <img src="/illustrations/helper-linux-refresh-zh.svg?v=20261223-4" alt="请求刷新后再次查询节点和映射状态" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

| 现象 | 核对 |
| --- | --- |
| 配置检查失败 | 字段格式、端口范围、路径；保留错误原文 |
| HTTP 正常但没有映射 | 账户与套餐、保留节点数、`listeners: []`、固定节点名称与端口冲突 |
| HTTP `/status` 返回 403 | 容器监听非回环地址且未配置 `lanAuth`，仅在宿主机绑定回环地址仍会被拒绝。可用上面的容器命令查看 |
| HTTP `/status` 返回 401 | 已配置 `lanAuth`，请求须提供正确的局域网用户名和密码 |
| TCP 可用但 UDP 失败 | UDP 端口发布、宣告地址、防火墙及客户端来源是否可达 |
| 节点域名解析或 TLS 失败 | 当前网络 DNS、系统时间、登录门户及完整错误，不要通过关闭证书校验绕过 |

反馈时说明版本、启动方式、接入模式、端口检查与状态摘要；不要粘贴带密码的配置文件
