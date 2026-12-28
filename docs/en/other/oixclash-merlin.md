# oixClash on Merlin {#merlin}

[oixClash on Merlin: sign in, start and filter nodes](/en/other/oixclash-merlin-connect) · [oixClash on Merlin: backup, updates and troubleshooting](/en/other/oixclash-merlin-update)

Disable other transparent proxies first. For LuCI, see [OpenWrt](/en/other/oixclash-openwrt).

Use router mode, not AP or repeater mode. You need Merlin or modified stock firmware with the KoolCenter software center. Visit the [download center](https://oixcloud.com/client#router) or [latest stable release](https://github.com/pickrui/oixclash-merlin/releases/latest). Choose **`oixclash_merlin.tar.gz`** if available. No CPU selection is needed: go straight to [offline installation](#_2-install-offline). If the archive is missing, the software center is older or storage is limited, use the platform packages below.

## Choose the package {#_1-choose-the-package}

<span id="_1-选择安装包"></span>

Open **软件中心** (Software Center) in the router admin page, check the platform it reports, then click the matching package below to download it directly. You do not need to open GitHub:

<div class="oixclash-downloads">

| Platform | Package | Common models |
| --- | --- | --- |
| HND 32-bit (armv7) | [Download](https://dl.dler.io/oixclash_hnd_armv7.tar.gz) | RT-AX58U, TUF-AX5400 |
| HND 64-bit (arm64) | [Download](https://dl.dler.io/oixclash_hnd_arm64.tar.gz) | RT-AX86U, RT-AX88U, GT-AX6000, GT-AX11000 |
| mtk | [Download](https://dl.dler.io/oixclash_mtk.tar.gz) | TUF-AX4200Q, TX-AX6000, RT-AX57 Go and similar |
| qca | [Download](https://dl.dler.io/oixclash_qca.tar.gz) | RT-AX89X |
| ipq32 | [Download](https://dl.dler.io/oixclash_ipq32.tar.gz) | ZenWiFi BD4 |
| ipq64 | [Download](https://dl.dler.io/oixclash_ipq64.tar.gz) | Model code TUF_6500 |

</div>

These links follow the latest stable release. You can also download the [SHA256 checksums](https://dl.dler.io/oixclash-SHA256SUMS) to verify file integrity. If a direct link is unavailable, use the matching platform file from the [latest GitHub release](https://github.com/pickrui/oixclash-merlin/releases/latest).

In-plugin updates choose the architecture automatically, including the first update from an older version. Only HND platform packages require you to check the architecture. For those packages, run `uname -m` over SSH on the router. Choose the 32-bit package for `armv7l` or `armv8l` and the 64-bit package for `aarch64`. Both packages include the core. The original `oixclash_hnd.tar.gz` link also works and requires the router to be online to fetch the matching package.

Online updates prefer a lightweight package that reuses a compatible core. If the core is missing or incompatible, the updater switches to the full package. After a lightweight update, open [Core updates](/en/other/oixclash-merlin-update#update-merlin) to check the [required core version](/en/other/oixclash#updates).

If the installer reports insufficient space, it preserves the previous version and settings. Free the amount of space shown in the log and try again. Models with 512 MB of RAM or more can use the defaults; smaller models, including 256 MB routers, can use [memory optimization](/en/other/oixclash-merlin-connect#low-memory), available from 0.0.3. In normal mode, extracting the core into RAM consumes memory in addition to the running proxy, GeoIP data and dashboard. The amount depends on the build and architecture.

## Install offline {#_2-install-offline}

<span id="_2-离线安装"></span>

1. Open **软件中心 → 离线安装** (Software Center → Offline Install) and upload the downloaded package.
2. Keep the file name. Remove any `(1)` a browser adds to repeated downloads, or the software center refuses the package.
3. When the installation finishes, return to the software center and open oixClash.

If the platform does not match, the software center says so and stops; install the package for your platform instead.

After installation, continue with [oixClash on Merlin: sign in, start and filter nodes](/en/other/oixclash-merlin-connect).
