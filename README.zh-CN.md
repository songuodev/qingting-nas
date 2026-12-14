# 轻听家庭音乐 NAS 服务

[English](README.md) · 简体中文

**搭建自己的私人音乐库，让家里的音乐随时可听。**

轻听是一款轻量家庭音乐 NAS 系统，为私人曲库提供统一接入、元数据整理、歌词读取与显示、家庭账号和播放服务。它连接 NAS、电脑目录、云盘和受支持的音乐服务，把自己收藏的音乐整理成家庭专属曲库，供家人通过浏览器、兼容音乐 App 或家庭局域网设备收听。轻听可运行在兼容的常开主机上，音乐文件继续保存在原来的 NAS 或存储位置。

> 本仓库提供产品介绍与帮助文档。客户端安装包请前往[官方软件下载页](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/downloads)，本仓库不存放安装包。

[打开中英双语产品页](index.html) · [轻听官网](https://qingting.motoagent.net/) · [官方使用帮助](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/help)

## 轻听如何连接家庭音乐

这张结构图概览了音乐来源如何汇入轻听家庭曲库，以及家人可使用哪些播放器和设备收听。它用于说明整体关系，具体来源和协议支持以当前客户端为准。

<p align="center">
  <a href="assets/diagrams/music-library-flow.webp"><img src="assets/diagrams/music-library-flow.webp" width="100%" alt="轻听家庭音乐结构示意：本地目录、云盘、WebDAV、Navidrome、Subsonic、SFTP、SMB 和 S3 等来源汇入轻听曲库，再通过网页播放器、只读 WebDAV、兼容音乐服务和局域网 DLNA/UPnP 收听"></a>
</p>

## 自带播放器，也能连接第三方 App 和播放设备

轻听内置网页播放器，家人登录后即可搜索、播放、管理歌单与播放队列，并查看歌曲文件中已有的歌词。轻听也能通过接口把获准访问的曲库提供给第三方播放器、软件和家庭设备。

- **局域网自动发现与播放：**轻听内置 DLNA/UPnP 服务。电视、音箱及其他兼容设备在可互通的家庭网络中可自动发现轻听，浏览并播放曲库里的歌曲。访客 Wi-Fi、网络隔离或防火墙设置可能影响发现。
- **第三方音乐 App：**轻听提供常用 Subsonic / OpenSubsonic 功能及 Navidrome 兼容接口。轻听官方帮助列有箭头音乐、静听、棉花音频播放器和音流等连接示例；开源客户端可尝试 Android 上的 [Tempo](https://github.com/CappielloAntonio/tempo) 和 [Ultrasonic](https://github.com/ultrasonic/ultrasonic)，以及桌面端的 [Feishin](https://github.com/jeffvli/feishin) 和 [Supersonic](https://github.com/dweymouth/supersonic)。
- **向其他软件提供曲库：**兼容 Subsonic / OpenSubsonic / Navidrome 的音乐服务接口、只读 WebDAV，以及需登录并按账号授权的 JSON 播放器 API。WebDAV 仅供浏览和读取，不支持上传、修改或删除。

协议兼容不代表每个 App 的全部功能都可用。轻听实现的是常用功能子集；请在播放器中选择相应服务类型，并用轻听账号页生成的连接信息测试播放。具体功能也取决于 App 版本和账号权限。更多连接步骤见[官方帮助](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/help)。

## 用轻听搭建自己的家庭音乐 NAS 服务

从 NAS 接入自己的音乐，建立家庭专属曲库，再让家人在手机、电脑和家庭音响上收听。轻听负责音乐库整理、账号和播放服务，NAS 继续保存原有音乐文件。

| 家庭音乐常见困扰 | 轻听能做什么 |
| --- | --- |
| 音乐分散在 NAS、电脑和云盘，不好统一搜索 | 连接多个受支持的来源，集中浏览和播放；远程来源按需读取，不必整库搬迁 |
| 老歌信息缺失或写错，歌名和封面难找 | 后台匹配歌名、演唱者、专辑、年份和封面；不确定的结果由管理员复核，原信息可恢复 |
| 全家共用一个账号，收藏和权限容易混在一起 | 为每位家人创建账号，按账号授权，并分别保存收藏、歌单和播放记录 |
| 手机、电脑、音箱使用不同播放器 | 使用轻听内置播放器，或连接兼容第三方 App；电视和音箱可通过局域网 DLNA/UPnP 发现曲库 |
| 出门后无法访问家里的音乐 | 管理员启用外网播放并分享家庭入口，成员在外登录收听；家中主机和音乐来源需保持在线 |

## 家庭里怎样使用轻听

### 1. 浏览和播放家庭曲库

在手机上搜索曲库、浏览收藏并开始播放。音乐文件仍保存在原来的位置。

<p align="center">
  <a href="assets/screenshots/family-playlist.jpg"><img src="assets/screenshots/family-playlist.jpg" width="230" alt="轻听手机端曲库与收藏列表"></a>
</p>

### 2. 专注享受正在播放的歌曲

使用轻听内置播放器查看当前歌曲、控制播放、管理播放队列和歌单。播放器会优先读取音乐文件中已有的歌词；歌曲没有歌词时仍可正常播放。

<p align="center">
  <a href="assets/screenshots/immersive-player.jpg"><img src="assets/screenshots/immersive-player.jpg" width="230" alt="轻听手机端沉浸式播放界面"></a>
</p>

### 3. 家人各用自己的账号

管理员管理家庭成员和访问权限。家人分别登录，并保留个人收藏、歌单和播放记录；也可用有效期链接或二维码分享歌单，并随时撤销。分享歌单不会代替曲目访问权限。截图里的账号名、UUID 和登录时间已模糊。

<p align="center">
  <a href="assets/screenshots/family-members.png"><img src="assets/screenshots/family-members.png" width="820" alt="轻听家庭成员管理界面，个人标识已模糊"></a>
</p>

### 4. 让不断增长的曲库更容易查找

按歌曲、歌手或专辑搜索。轻听可在后台为歌曲匹配歌名、演唱者、专辑、年份和封面等元数据；可靠结果自动整理，有歧义的候选交由管理员确认或跳过。管理员可查看处理进度、调整范围或暂停任务，应用前的曲目信息支持恢复。

<p align="center">
  <a href="assets/screenshots/library-metadata.png"><img src="assets/screenshots/library-metadata.png" width="820" alt="轻听曲库元数据管理界面"></a>
</p>

### 5. 离开家后继续收听

管理员启用外网播放并确认入口就绪后，家人可通过手机浏览器从蜂窝网络或其他 Wi-Fi 打开当前收听入口。家中的主机需要保持开机联网。截图中的私人入口令牌已模糊；连接状态保留截图时的原始状态。

<p align="center">
  <a href="assets/screenshots/remote-access.png"><img src="assets/screenshots/remote-access.png" width="900" alt="轻听外网播放设置界面，私人收听令牌已模糊"></a>
</p>

*以上是轻听真实界面截图。仅模糊了私人账号标识、登录时间和收听令牌，其余界面内容保持原样。*

## 接入音乐来源

轻听可连接电脑本地目录、SMB/Samba NAS 共享、WebDAV、SFTP/SSH、Navidrome、Subsonic/OpenSubsonic、受支持的云盘和授权分享，以及 Amazon S3、阿里云 OSS、Cloudflare R2 等 S3 兼容存储。具体支持范围以当前客户端为准。

远程来源按需读取，不会一次性搬迁整套曲库。NAS 共享请在可信的家庭网络或 VPN 中使用 SMB，不要将 SMB 直接暴露到公网。

## 用熟悉的设备收听

| 播放方式 | 适用场景 | 说明 |
| --- | --- | --- |
| 轻听网页播放器 | 手机、电脑、平板 | 外出收听需管理员启用入口 |
| Subsonic / OpenSubsonic / Navidrome 接口 | 第三方音乐 App 和音乐软件 | 轻听提供常用功能子集；可尝试 Tempo、Ultrasonic、Feishin、Supersonic 等，实际兼容性因 App 和版本而异 |
| 只读 WebDAV | WebDAV 客户端 | 可浏览和读取，不支持上传、修改或删除 |
| DLNA / UPnP 自动发现 | 电视、音箱和兼容播放设备 | 在可互通的家庭局域网发现并播放 |
| 登录后的 JSON 播放器 API | 自有程序与集成 | 按账号权限提供曲目、歌词、封面和音频流，不提供匿名访问 |

## 从安装到家人收听

1. **准备家庭音乐主机：**选择可持续开机联网的电脑或兼容设备，从[官方下载页](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/downloads)下载对应系统的客户端。
2. **创建管理员：**安装并启动轻听，打开管理中心，按提示创建家庭管理员账号。
3. **添加曲库来源：**进入“音乐来源”，添加 NAS 共享、电脑目录或其他来源；测试连接，选定音乐目录后同步。SMB/NAS 建议仅在家庭局域网或 VPN 中使用。
4. **整理并检查曲库：**进入“曲库”确认歌曲可见并试播。查看元数据整理进度，复核不确定的匹配结果；歌词显示取决于曲目文件中已有的歌词信息。
5. **邀请家人：**在“家庭成员”中为每位家人创建独立账号。家人打开轻听内置网页播放器并登录，即可搜索、收藏和创建歌单；需要分享时，可生成有期限的链接或二维码，并在“我的分享”中撤销。
6. **连接第三方 App：**在轻听播放器的账号菜单中打开“连接外部音乐 App”，生成连接密钥；在兼容 App 中选择 Subsonic、OpenSubsonic 或 Navidrome，填写页面提供的服务器地址、用户名和密钥并测试。密钥仅对个人账号使用，不要发到公开群聊。
7. **使用电视或音箱：**将播放设备接入可互通的家庭网络，在设备的媒体服务器列表中搜索轻听并播放。访客网络或设备隔离可能阻止自动发现。
8. **设置外出收听（可选）：**管理员在“设置 → 外网播放”启用服务并等到状态就绪，再复制当前地址或创建家庭固定入口分享给家人。成员在外用浏览器打开并登录；家中主机和音乐来源需要保持在线。

轻听可安装的系统和架构以[官方下载页](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/downloads)为准；NAS 设备能否直接安装取决于其系统和处理器架构。

## 常见问题

### 轻听适合搭建什么样的家庭音乐 NAS？

轻听提供轻量的私人音乐 NAS 服务，连接现有 NAS 或其他音乐来源，集中管理自己的曲库、家庭成员账号和播放。常见方式是在持续开机的家用电脑或兼容主机上运行轻听，让家人通过各自设备收听私人音乐。

### 轻听会复制整套 NAS 曲库吗？

添加来源不会一次性复制整个远程曲库。SMB、WebDAV、SFTP/SSH 和 S3 等来源按需读取。

### 手机在外面可以听家里的音乐吗？

可以。管理员启用外网播放并确认入口就绪后，家人登录自己的账号即可收听。家中的主机需要保持开机联网。

### 可以继续用已有音乐 App 吗？

可尝试轻听官方帮助列出的箭头音乐、静听、棉花音频播放器、音流，以及开源客户端 Tempo、Ultrasonic、Feishin、Supersonic。它们通过 Subsonic、OpenSubsonic 或 Navidrome 兼容接口连接；轻听提供常用功能子集，具体兼容性请按官方连接说明实测。

### 分享歌单后，家人就能听到里面所有歌曲吗？

歌单链接分享的是歌曲列表，不会更改成员权限或音乐来源访问权限。家人仍需登录自己的账号，并拥有相应曲目的收听权限。

### WebDAV 可以修改或删除文件吗？

不可以。轻听对外提供的 WebDAV 播放接口为只读。

### 电视或音箱可以通过 DLNA 播放吗？

兼容 DLNA/UPnP 的设备可在可互通的家庭局域网中发现轻听；DLNA 不通过公网发现设备。

## 官方网站与联系支持

- 官网：[qingting.motoagent.net](https://qingting.motoagent.net/)
- 下载：[当前安装包与校验值](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/downloads)
- 帮助：[轻听官方使用帮助](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/help)
- 官方 QQ 群：**338118391**
- 联系邮箱：[info@motoagent.net](mailto:info@motoagent.net)

联系客服时请说明轻听版本、设备、所在页面、操作步骤和错误提示。不要发送密码、连接密钥、私人收听链接或音乐文件。
