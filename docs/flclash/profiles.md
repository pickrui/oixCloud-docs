---
description: "添加单个第三方节点、导入其他订阅、与 oixCloud 托管节点混用及更新配置的操作步骤"
---

# 配置、订阅与更新

FlClash for oixCloud 可以使用兼容的第三方节点和订阅，普通导入不要求先登录 oixCloud 账户。以下按当前维护版本的入口说明；没有对应选项时，先核对 [安装版本](/flclash/connect#downloads)

| 我想要 | 使用方法 |
| --- | --- |
| 在现有配置中加入一个节点 | [添加自定义节点](/flclash/import-nodes#single-node) |
| 单独使用另一家的订阅 | [导入并切换配置](/flclash/import-nodes#other-subscription) |
| 同时使用第三方与托管节点 | [保留托管配置，追加节点或代理提供者](/flclash/mixed-nodes) |

## 托管配置与普通配置

| 配置来源 | 导入入口 | 更新方式 |
| --- | --- | --- |
| oixCloud 托管配置 | 登录 oixCloud 后自动导入 | 在「oixCloud」页点「刷新节点」 |
| 第三方订阅 URL | 「配置 → 添加配置 → 链接」，填写完整 URL | 从远程订阅同步 |
| 本地文件 | 「配置 → 添加配置 → 文件」，选择文件 | 没有远程 URL 可供刷新 |

客户端一次应用一份配置。选择配置并启动后，确认代理列表已经变为这份配置的内容；列表中保存了多份配置，不代表它们的节点和规则已自动合并

## 添加或导入失败时 {#import-troubleshooting}

| 现象 | 检查方法 |
| --- | --- |
| 分享链接无法识别或保存 | 检查是否完整、有无空格或换行及协议是否受支持；手动填写时核对认证、TLS、SNI 和传输参数，按编辑器报错修正 |
| 订阅下载失败或返回网页 | 检查原始 URL、有效期、提供方权限和网络；选择正确的 Clash / mihomo 格式，不要使用登录页地址 |
| 保存了节点，却在代理页找不到 | 确认编辑的是当前配置、节点开关已开启且配置已应用；检查手动选择组，个人策略组需显式添加成员 |
| 代理提供者已保存，组内仍没有节点 | 保存只登记来源；检查实际下载与解析结果、`proxies:` 内容、来源名称及组内筛选条件，在「提供者」更新后复查 |
| 添加后流量仍走原出口 | 检查规则模式、规则优先级、策略组选择和新连接的命中结果；导入成功本身不会切换出口 |

订阅地址和节点分享链接可能携带访问凭据，不要提交到公开 Issue 或不可信转换网站。回退前先移除个人规则、策略组和代理链对该节点或代理提供者的引用，再停用或删除新增项；不要通过删除托管配置来清理一个第三方节点

## 刷新账户资料、同步托管配置与更新订阅 {#update}

<span id="手动与自动更新"></span>

<figure class="guide-figure">
  <a href="/illustrations/flclash-profiles-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 更新与管理配置">
    <img src="/illustrations/flclash-profiles-zh.svg?v=20261223-4" alt="FlClash for oixCloud · 更新与管理配置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

要更新普通网址订阅，在「配置」打开那一项的操作菜单，点「同步」。等下载成功后确认当前选中的配置，再到「代理」查看节点

要继续使用普通订阅，从该订阅的菜单更新即可。点「oixCloud → 刷新节点」会先刷新账户，成功同步后会选中并应用 oixCloud 托管配置。旧版分开显示「刷新」和「同步」时，选「同步」。完成后回到「代理」搜索节点名称

## 托管订阅选项

<figure class="guide-figure">
  <a href="/illustrations/flclash-filter-zh.svg?v=20261213-1" target="_blank" rel="noopener" aria-label="FlClash for oixCloud · 可视化节点筛选">
    <img src="/illustrations/flclash-filter-zh.svg?v=20261213-1" alt="FlClash for oixCloud · 可视化节点筛选" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 打开「oixCloud → 节点筛选」，设置线路、地区或名称，等预览显示要保留的节点。要回到智能优选，点底部「恢复默认」并确认
2. 点右上角的勾保存。客户端会刷新账户，同步成功后切换到托管配置。若同步失败，处理页面提示后点「刷新节点」重试
3. 在「代理」核对节点。使用同一条订阅地址的设备会在下次刷新时看到相同筛选，手动 Access Token 以它绑定的地址为准。[订阅与筛选](/account/subscriptions)

配置编辑页仍可调整「最小化配置」（精简规则）、TCP Fast Open 等支持项，没明确需求时保持默认。筛选不会提升套餐权限，自定义条件至少要保留一个节点

## 修改配置前

普通配置可预览或编辑内容，但订阅更新可能覆盖直接修改。希望长期保留个人规则和策略组时，使用 [覆写与附加规则](/flclash/rules)

托管配置保留专用管理方式，不能假定与普通 YAML 文件具有同样的导出或编辑入口

## 比较配置历史与回退 {#history}

1. 在「配置 → 对应配置菜单 → 更多 → 配置历史」选择旧版本。支持归档的普通配置每份在本机最多保留 5 版，每版不超过 8 MiB。托管和自定义配置不提供这项历史
2. 用「对比至」切换比较对象。**回退将替换当前源文件，保留已有覆写**。先备份要保留的内容，把「对比至」切回「当前文件」，核对差异后才点「回退到此版本」
3. 校验通过后检查节点与规则。下次更新可能再次覆盖源文件。普通 URL 订阅在测试版还有[信任设置](/flclash/beta#trust)

<figure class="guide-figure">
  <a href="/illustrations/flclash-history-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="与当前文件比较后回退配置">
    <img src="/illustrations/flclash-history-zh.svg?v=20261223-3" alt="与当前文件比较后回退配置" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

若源文件正确而生效结果不同，到「更多 → 运行时配置 → 覆写过程」，依次对比原配置、脚本输出和运行时配置，找到目标字段首次变化的位置，再调整脚本或覆写并重新应用

## 更新后核对四件事

1. 同步结果是否成功，而不是只看按钮已结束转动
2. 当前选中的配置是否就是刚更新的配置
3. 代理页是否出现筛选后应保留的节点，原来的节点选择是否还有效
4. 新连接是否使用预期规则与出口；旧连接可能仍沿用原先的路径

URL 配置依赖订阅服务可达，本地文件配置没有远程地址可供刷新。下载失败时先保留错误和旧配置，检查订阅有效期、账户权限及网络；反复新建同一个配置会增加排查难度
