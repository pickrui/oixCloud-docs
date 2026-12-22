# 混用托管节点与第三方节点 {#managed-mix}

独立节点、第三方订阅与 oixCloud 托管订阅可以同时保存在代理列表中，不需要把另一家的节点写进托管订阅。按[节点导入指南](/oixflow/import-nodes)添加第三方来源后，保留已有托管订阅，在主页节点选择器中按订阅名称查找订阅节点。独立节点在「其他节点」或所在文件夹中，分组折叠时先点开，再选择出口

规则模式下，主页的选择用于路由目标为「代理」的流量；明确指定节点、策略组、直连或拒绝的规则仍按各自目标处理。只把第三方节点加入列表，不会自动把所有网站都改走该节点

若使用内置「自动优选」，先检查「代理 → 策略 → 自动优选」中的「包含所有代理」和成员选择。开启包含所有时，第三方节点也可能成为候选；只希望托管节点承担日常流量时，关闭包含所有并只勾选所需托管成员，再安排下面的网站例外

## 只让指定网站走第三方出口 {#route-third-party}

<figure class="guide-figure">
  <a href="/illustrations/oixflow-rules-zh.svg?v=20261127-4" target="_blank" rel="noopener" aria-label="为 example.com 设置域名尾缀规则，选择仅含第三方节点的策略组">
    <img src="/illustrations/oixflow-rules-zh.svg?v=20261127-4" alt="为 example.com 设置域名尾缀规则，选择仅含第三方节点的策略组" width="1120" height="982" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

1. 在主页选择日常使用的托管节点或仅含托管成员的策略组，保持「规则」模式
2. 打开「代理 → 策略 → 路由规则 → ＋ → 添加规则」，选择「域名尾缀」，填写实际目标域名，例如 `example.com`
3. 将目标设为指定的第三方节点，或**只含第三方节点**的策略组，保存规则。混合组也可能选中托管节点
4. 新建目标请求，在「活动 → 请求」的详情中确认命中该规则、出口为第三方节点；再检查一个未设例外的目标仍按原有分流处理

不要把完整网页 URL 填入域名字段，也不必为简单的网站例外创建代理链。未命中例外的流量继续按其他规则和兜底路由处理；规则优先级和 [网络预设](/oixflow/networks) 也可能影响实际结果，排查见 [分流规则](/oixflow/routing)

<figure class="guide-figure">
  <a href="/illustrations/oixflow-requests-zh.svg?v=20261123-1" target="_blank" rel="noopener" aria-label="在请求详情核对域名、出口与命中规则">
    <img src="/illustrations/oixflow-requests-zh.svg?v=20261123-1" alt="在请求详情核对域名、出口与命中规则" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 把两种来源加入同一策略组 {#mixed-group}

希望在托管与第三方节点之间自动选择时，可创建自己的自动测速组：

1. 打开「代理 → 策略 → 添加策略组」，填写独立名称，例如「混合出口」，类型选择 `URL Test`（自动测速）
2. 点「添加成员」，按「订阅」分组展开 oixCloud 与第三方订阅，分别勾选需要的节点；独立节点可在对应列表或文件夹中选择
3. 点「完成」返回编辑页，核对成员和可访问的健康检查地址后「保存」
4. 在主页选择「混合出口」，或把指定网站的规则目标设为该组，用新请求确认实际选中的成员。需要固定使用某个出口时，也可直接在主页或规则中选具体节点

成员选择器的「全部」只勾选当前已有的节点，**不表示这份订阅今后新增的节点都会自动加入自建组**。订阅更新后应检查新增、移除或不可用成员；已有导入组若带动态代理集来源，则按其来源设置更新，不能据此推断手动勾选的组也有相同行为

把节点放在同一组供选择，不会让流量逐个经过它们。只有确实需要多跳转发时才配置 [代理链或底层代理](/oixflow/proxy-chains#underlying-proxy)

Hollow 节点由托管账户下发，不能通过第三方订阅或分享链接导入，也不能在本机编辑或导出。要改变收到哪些托管节点，在账户页调整节点筛选后刷新

还没有添加来源时，先[导入第三方节点或订阅](/oixflow/import-nodes)。遇到问题可按[现象排查](/oixflow/proxies#import-troubleshooting)
