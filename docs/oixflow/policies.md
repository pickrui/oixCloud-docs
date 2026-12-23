---
description: "手动选择出口、配置自动优选并管理策略组成员"
---

# 策略组、自动选择与代理链

适用于 iPhone / iPad，配置可按同步范围发送到 Apple TV

<span id="choose-outbound"></span>

## 选择策略组

<figure class="guide-figure">
  <a href="/illustrations/oixflow-policies-zh.svg?v=20261127-4" target="_blank" rel="noopener" aria-label="oixFlow · 创建策略组">
    <img src="/illustrations/oixflow-policies-zh.svg?v=20261127-4" alt="oixFlow · 创建策略组" width="1120" height="982" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>中文模拟界面 · 虚构数据</figcaption>
</figure>

1. 在 iPhone 或 iPad 的「主页」点当前节点卡片，展开订阅或文件夹可选单个节点。要切换整组，直接点组名或「自动优选」。卡片会显示新的选择
2. 要新建组，打开「代理 → 策略 → 添加策略组」，填写名称。除下方的[网络条件组](#network-conditions)外，选好类型后点「添加成员」，勾选所需节点并保存。回到主页点新组，或把某条[路由规则](/oixflow/routing#website-rule)指向它
3. 在规则模式下，目标为「代理」的请求跟随主页选择。若网站已有指定出口的规则，去那条规则更换目标。若当前网络预设指定了出口，先在[网络预设](/oixflow/networks)中调整，再用新连接验证

| 类型 | 适合的需求 |
| --- | --- |
| 手动 | 使用此设备已选的成员，尚无有效选择时使用首个可用成员 |
| 自动测速 | 依据配置的连接测试选择成员 |
| 故障转移 | 优先使用前面的成员，不可用时切换 |
| 负载均衡 | 将不同连接分配给可用成员 |
| 智能 | 根据实际连接表现学习路线，在建立连接失败时尝试其他成员 |
| 网络条件 | 按当前网络选择出口，未命中时使用默认目标 |

要固定使用某个组员，可直接在主页的订阅或文件夹中选该节点；只给一个网站使用时，在它的规则中选该节点

主页的「自动优选」是内置自动组；你创建的策略组会作为独立出口供选择。没有可用成员时，先检查成员来源、筛选条件与测试结果

自建组的「全部」只选中当前列表，后续新增的节点不会自动加入。见[混合策略组](/oixflow/mixed-nodes#mixed-group)

在「代理 → 策略 → 自动优选」检查「包含所有订阅代理」。默认纳入订阅中的代理，包括第三方订阅，跳过明确排除的成员和订阅中的 DIRECT。独立节点需要手动选择。只想使用托管节点时，关闭此项并只勾选所需成员

## 按网络条件选择组内出口 {#network-conditions}

1. 在「代理 → 策略 → 添加策略组」新建组，类型选「网络条件」。先为「默认」选择没有条件匹配时的出口
2. 第一行已留空，直接填 `SSID:Office-*` 并选择「目标」，例如办公节点。需要更多匹配项才点「添加条件」，删除多余空行后保存
3. 在主页选中该组，分别在名称以 `Office-` 开头的 Wi-Fi 和其他网络发起新连接，检查是否使用对应出口。此类型不使用「添加成员」或「动态成员」
4. 还要切换模式、DNS 或整套规则时，另设[网络预设条件](/oixflow/networks#conditions)

<figure class="guide-figure">
  <a href="/illustrations/oixflow-conditions-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="设置网络条件组的默认出口与 Wi-Fi 目标">
    <img src="/illustrations/oixflow-conditions-zh.svg?v=20261223-3" alt="设置网络条件组的默认出口与 Wi-Fi 目标" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 让策略组跟随订阅更新 {#dynamic-members}

1. 在「代理 → 策略」新建或编辑自建组，打开「动态成员」，开启要跟随的订阅
2. 可在「名称过滤」填正则表达式，例如 `^HK-` 只取名称以 `HK-` 开头的节点。核对「生效成员」，没有匹配时先清空过滤条件再查来源。固定成员和代理集不受这项过滤影响
3. 点「应用」并保存策略组。下次更新订阅后，再看组内是否出现符合条件的新节点

<figure class="guide-figure">
  <a href="/illustrations/oixflow-dynamic-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="选择订阅并预览按名称过滤后的生效成员">
    <img src="/illustrations/oixflow-dynamic-zh.svg?v=20261223-3" alt="选择订阅并预览按名称过滤后的生效成员" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 调整测速与优先级

使用当前网络能访问的测试地址，先保留默认间隔。智能策略的优先级数值越小越优先，1.0 为中性；不要仅因为一次高延迟就把大量成员排除

自动切换通常影响新建连接，正在进行的下载或视频不应被当作切换验证依据。关闭目标应用的旧连接后再复测

### 自动优选的延迟为什么没有刷新 {#retesting}

当前维护版本的内置「自动优选」在后台进行定时检查时，如果上次检查后没有代理流量，会跳过本次重测。设置了间隔不等于空闲时仍不断测速；切网、连接失败或相关配置变化仍可触发检查。不能把此行为直接套用到所有自建策略组或其他客户端

在「代理 → 服务器」展开要测的订阅或文件夹，轻点工具栏测速按钮。**当前列表**包括未归类的独立节点和展开的内容，折叠的订阅不参与。长按按钮可查看数量、选择「重测失败项」或用「全部测试」覆盖整个分页。切到「链式代理」测的是链。单测一个节点时，长按它选「测试延迟」，点延迟数值查看详情

<figure class="guide-figure">
  <a href="/illustrations/oixflow-tests-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="轻点测试当前列表，长按选择其他测试范围">
    <img src="/illustrations/oixflow-tests-zh.svg?v=20261223-3" alt="轻点测试当前列表，长按选择其他测试范围" width="1120" height="982" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

在「设置 → 刷新与探测」查看前台刷新和自动测速的实际间隔，展开「策略组」核对各组。自动模式跟随系统低电量模式，「快速响应」保持常规频率，「节能」降低频率。空闲、后台和失败重试的间隔可能不同

确认测试完成后，再在主页核对自动优选当前选择，并新建一次目标请求检查出口。手动测得的低延迟不等于一定成为自动优选结果，也不证明目标服务可用；不要把未刷新的数字直接视为连接故障

需要指定入口和最终出口时，按[代理链设置步骤](/oixflow/proxy-chains)配置
