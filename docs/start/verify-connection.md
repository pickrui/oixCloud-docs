# 如何确认代理真的生效了？ {#verify}

VPN 图标表示隧道已启动。要知道某个网站是否经过代理，需要查看**这次访问**的连接记录

## 找到刚才的请求 {#request}

1. 保持规则模式，选一个按当前规则应走代理的网站。记下时间，关闭目标应用再打开，访问一个新页面，避免复用旧连接
2. 到下表对应位置，按域名和时间找新记录。网页可能加载多个域名，先看目标域名
3. 核对命中规则、策略组和实际出口。例如规则把网站交给「视频」组，该组当前选择「节点 A」，记录中的出口也应是节点 A。换节点后要重新建立连接

| 客户端 | 去哪里看 |
| --- | --- |
| [oixFlow](/oixflow/diagnostics) | 活动 → 请求 → 点域名 |
| [FlClash for oixCloud](/flclash/diagnostics#other-platforms-and-routing) | 请求 → 连接 → 全部。窄屏可从「工具 → 更多」进入 |
| [OpenClash](/other/openclash-connect#_4-用局域网设备验证) 或 oixClash | 在局域网设备上访问，打开控制面板的连接记录，核对来源设备。[OpenWrt](/other/oixclash-openwrt#status) · [梅林](/other/oixclash-merlin-connect#_5-用局域网设备验证) |
| [Surge Mac](/other/helper-surge#apply-helper) | 在 Surge 查看请求匹配的策略。使用 Helper 多端口时，继续核对[端口对应的节点](/other/helper-mapping) |

<figure class="guide-figure">
  <a href="/illustrations/start-verify-zh.svg" target="_blank" rel="noopener" aria-label="从目标域名追踪到策略组和实际出口">
    <img src="/illustrations/start-verify-zh.svg" alt="从目标域名追踪到策略组和实际出口" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

## 已连接打不开网页怎么办？ {#connected}

| 结果 | 下一步 |
| --- | --- |
| 没有新记录 | 清除列表筛选，再试一次。仍没有时检查[系统代理、VPN 或虚拟网卡](/clients/)，确认目标应用没有被排除 |
| 出口是 `DIRECT` | 这次走了直连。预期直连时属于正常结果，否则核对模式和命中规则 |
| 已走节点但请求失败 | 保持网络和网站不变，在同一组换一个节点再试。都失败时查[连接排障](/help/troubleshooting) |
| 访问成功且出口符合预期 | 该请求已经按规则转发。再打开一个应直连的网站对照，无需修改 DNS |

单个测速数值或 IP 查询页只能反映那次测试。排查其他应用时，请在该应用重新操作
