# 更新 OpenClash 的 oix 内核 {#kernel-update}

<figure class="guide-figure">
  <a href="/illustrations/openclash-version-zh.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="OpenClash · 在版本更新中升级或更换 oix 内核">
    <img src="/illustrations/openclash-version-zh.svg?v=20261223-4" alt="OpenClash · 在版本更新中升级或更换 oix 内核" width="1120" height="975" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>按维护版本绘制的界面示意 · 虚构数据</figcaption>
</figure>

oix 内核是支持 oixCloud 托管节点的 Mihomo 构建，不能用普通 Mihomo 包替代。维护版本登录账户后会优先使用它；插件更新、内核更新和订阅更新是三个不同操作

## 更新前保留可恢复的内核 {#save-core}

**小闪存模式的内核在临时目录，重启可能丢失。完整备份和仅内核备份都不能保证包含它**。先导出插件设置，再用文件传输工具从路由器将当前的 `/tmp/etc/openclash/core/clash_meta` 单独下载到电脑。普通模式则检查备份中是否有 `/etc/openclash/core/clash_meta`。记录当前版本和架构，核对文件非空、大小与源文件一致后再替换。回退时使用相同模式的实际目录，按下方手动替换步骤恢复并核对版本

把电脑上的旧内核单独保存为 `clash_meta.backup`，不要在备份目录解压新文件

<span id="online-core-update"></span>

## 在线更新内核

1. 打开「服务 → OpenClash → 插件设置 → 版本更新」，先按上方步骤备份设置和旧内核
2. 核对 CPU「编译版本」，例如 `linux-arm64`、`linux-amd64-v1` 或 `linux-armv7`
3. 在内核列点击版本号链接，等待日志确认下载、校验和替换成功；使用与编译版本匹配的专用内核包
4. 返回「运行状态」，如尚未运行则启动 OpenClash，确认版本包含 `oix`，再用局域网设备验证实际连接

安装路径通常是 `/etc/openclash/core/clash_meta`；启用小闪存模式时是 `/tmp/etc/openclash/core/clash_meta`。更新程序按实际模式选择路径并设置执行权限

## 通过配置管理上传内核 {#upload}

仅适用于提供对应上传类型、使用普通内核目录的版本。**替换前先[备份当前内核和设置](/other/openclash#restore)，确认架构与空间，安排好断网时间**

1. 有匹配的可信 `.tar.gz` 内核包时，停止 OpenClash，打开「配置管理 → 上传文件类型」，选「[Meta] 内核文件」
2. 选择原包，点「上传」，检查保存提示。此入口写入 `/etc/openclash/core`。小闪存模式请按实际路径使用下方 SSH 步骤
3. 启动后检查运行日志和内核版本是否含 oix，再验证托管配置。若下载的是单个 `.gz` 文件且网页只接受 `.tar.gz`，不要改后缀，按下方步骤解压并替换

<figure class="guide-figure">
  <a href="/illustrations/openclash-upload-zh.svg?v=20261223-3" target="_blank" rel="noopener" aria-label="区分内核文件和插件备份">
    <img src="/illustrations/openclash-upload-zh.svg?v=20261223-3" alt="区分内核文件和插件备份" width="1120" height="975" loading="lazy">
  </a>
  <figcaption>操作示意 · 虚构数据</figcaption>
</figure>

<span id="manual-core-replacement-via-ssh"></span>

## 手动上传与替换内核

在线更新失败时，可从 [mihomo-oix 的 Pre-Alpha 发行页](https://github.com/vernesong/mihomo-oix/releases/tag/Pre-Alpha) 下载与「编译版本」匹配的 `.gz` 文件。不要使用普通 Mihomo、其他 CPU 架构或桌面安装包

::: warning 替换前备份并确认空间
先确认已单独保存旧内核或备份中确实包含它，记录当前编译版本与安装路径。内核大小随架构和版本变化，以下载文件解压后的实际大小为准；用 `df -h` 检查临时目录及目标分区的可用空间。下面以普通模式、路由器地址 `192.168.1.1` 为例；按实际地址操作，小闪存模式须把目标路径改为 `/tmp/etc/openclash/core/clash_meta`
:::

1. 在电脑上解压，先将占位文件名替换为实际下载的文件名：
   ```sh
   gzip -dc 'mihomo-<arch>-<version>.gz' > clash_meta.new
   ```
   确认命令成功且 `clash_meta.new` 非空，再继续
2. 在 LuCI「运行状态」停止 OpenClash，再将新文件上传到临时位置。**确认传输成功后再继续，失败时不要使用临时目录里的旧文件**
   ```sh
   scp clash_meta.new root@192.168.1.1:/tmp/clash_meta.new
   ```
3. 登录路由器 SSH，核对新文件可以运行且版本包含 `oix`：
   ```sh
   chmod 755 /tmp/clash_meta.new
   /tmp/clash_meta.new -v
   ```
   如果不能运行，先检查架构、文件完整性和具体报错，不要继续替换
4. 核对目标路径后复制新文件，并按插件的方式设置权限：
   ```sh
   cp /tmp/clash_meta.new /etc/openclash/core/clash_meta
   chmod 4755 /etc/openclash/core/clash_meta
   /etc/openclash/core/clash_meta -v
   ```
5. 回到网页启动 OpenClash，检查日志和版本，用局域网设备测试

**启动失败时**，停止 OpenClash。在电脑上进入备份目录，确认 `clash_meta.backup` 是之前保存的非空旧文件，按实际地址上传：

```sh
scp clash_meta.backup root@192.168.1.1:/tmp/clash_meta.new
```

确认上传成功后重复第 3–5 步，核对临时文件显示的是原版本，再恢复到原目录并验证连接。上传或版本检查失败时不要复制

确认运行正常后，可以删除本次上传的 `/tmp/clash_meta.new`；保留电脑上的备份用于回退
