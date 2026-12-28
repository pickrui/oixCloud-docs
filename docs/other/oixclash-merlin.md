# oixClash 梅林安装与配置 {#merlin}

[oixClash 梅林登录、启动与节点筛选](/other/oixclash-merlin-connect) · [oixClash 梅林备份、更新与排查](/other/oixclash-merlin-update)

启用前先关闭其他透明代理插件。使用 LuCI 请看 [OpenWrt 版](/other/oixclash-openwrt)

适用于带 KoolCenter 软件中心的梅林改版或官改固件。路由器须使用路由模式，不能是 AP 或中继模式。到[软件中心](https://oixcloud.com/client#router)或[最新正式版](https://github.com/pickrui/oixclash-merlin/releases/latest)优先下载 **`oixclash_merlin.tar.gz`**，不用选 CPU，直接按[离线安装步骤](#_2-离线安装)上传。找不到通用包、软件中心较旧或空间不够时，按下面的平台选包

## 选择安装包 {#_1-选择安装包}

<span id="_1-choose-the-package"></span>

在路由器管理页进入「软件中心」，确认识别的平台后，点击下表中的安装包直接下载，无需打开 GitHub：

<div class="oixclash-downloads">

| 平台 | 安装包 | 常见机型 |
| --- | --- | --- |
| HND 32 位（armv7） | [下载](https://dl.dler.io/oixclash_hnd_armv7.tar.gz) | RT-AX58U、TUF-AX5400 |
| HND 64 位（arm64） | [下载](https://dl.dler.io/oixclash_hnd_arm64.tar.gz) | RT-AX86U、RT-AX88U、GT-AX6000、GT-AX11000 |
| mtk | [下载](https://dl.dler.io/oixclash_mtk.tar.gz) | TUF-AX4200Q、TX-AX6000、RT-AX57 Go 等 |
| qca | [下载](https://dl.dler.io/oixclash_qca.tar.gz) | RT-AX89X |
| ipq32 | [下载](https://dl.dler.io/oixclash_ipq32.tar.gz) | ZenWiFi BD4 |
| ipq64 | [下载](https://dl.dler.io/oixclash_ipq64.tar.gz) | 型号代码 TUF_6500 |

</div>

下载地址会跟随最新正式版本更新，也可下载 [SHA256 校验文件](https://dl.dler.io/oixclash-SHA256SUMS) 核对文件完整性；直链不可用时，使用 [最新 GitHub 发行页](https://github.com/pickrui/oixclash-merlin/releases/latest) 中相同平台的文件

插件内更新会自动选择架构，旧版用户也可直接点「检查更新」。只有 HND 分包需要核对位数。在路由器 SSH 中运行 `uname -m`，显示 `armv7l` 或 `armv8l` 选 32 位，显示 `aarch64` 选 64 位。两种分架构包都已包含内核。旧的 `oixclash_hnd.tar.gz` 链接仍可用，路由器需要联网才能用它取得对应的分架构包

在线更新优先使用轻量包，复用兼容内核；缺少内核或不兼容时会改用完整包。使用轻量包后，请在[内核更新](/other/oixclash-merlin-update#update-merlin)里核对内核是否满足[新版功能要求](/other/oixclash#updates)

若提示空间不足，旧版本和设置会保留，释放日志提示的空间后再重试。512MB 及以上内存的机型可按默认设置运行；256MB 等小内存机型可使用 0.0.3 起提供的[内存优化](/other/oixclash-merlin-connect#low-memory)。普通模式下，内核解压到内存的文件、代理进程、GeoIP 数据和控制面板都会占用内存，具体用量随构建和架构变化

## 离线安装 {#_2-离线安装}

<span id="_2-install-offline"></span>

1. 打开「软件中心 → 离线安装」，选择下载的安装包上传
2. 不要修改文件名；浏览器重复下载时加上的「(1)」要删掉，否则软件中心会拒绝安装
3. 看到安装完成后返回软件中心，打开 oixClash

平台不符时软件中心会直接提示并停止安装，换成对应平台的安装包即可

安装完成后，继续[oixClash 梅林登录、启动与节点筛选](/other/oixclash-merlin-connect)
