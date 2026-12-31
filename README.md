# 零号电台 · Radio Zero

[进入空间站](https://radiozero.space/) · [下载完整 ZIP](https://github.com/ionter222/radio-zero/archive/refs/heads/main.zip) · [本地部署](#本地部署) · [音乐与授权](#音乐与授权)

![零号站观测舱，窗外的环形行星和天线，桌上仍在工作的接收机](docs/station.jpg)

飞船出故障时，导航仪只收到一座信号站的应答。

着陆许可是自动签发的。气闸替你开了门，走廊里的灯一盏接一盏地亮起来。值班室空了很久，窗边那台接收机却还在工作。

台表上留着十个名字。八个能听，另外两个只剩雪花。你把手放在调谐旋钮上，窗外开始下雨。

**离下一次起飞还有点时间。在这里歇一会儿吧。**

## 第一次值班

- **想安静地听雨**，留在本站，拨动舷窗旁的天气摇杆。收音机可以一直关着。雨声能单独调，玻璃上的雾可以用手擦掉。
- **想找一处风景**，按「搜台」，等指针停下。喜欢就按心形键写入台表，再把面板往下收。有些信号只偶尔出现，今天没收到，过几天可以再试。
- **想听音乐**，打开曲库。从《绿袖子》《月光》到《在木星背面入睡》，这里有 5 组、28 首录音。可以单曲循环、只听环境音，或选自己设备上的音乐，文件留在本机。睡前可以设定时关闭。
- **只想放松**，遇到异常信号的内容警告就退出。那些频道含有惊悚画面和特殊音效，需要主动确认并输入口令才会打开。

| [高墙之外](https://radiozero.space/#ch=wall) | [暮鲸回游](https://radiozero.space/#ch=whales) | [雾潮灯塔](https://radiozero.space/#ch=lighthouse) |
| --- | --- | --- |
| ![高墙之外](public/12.webp) | ![暮鲸回游](public/13.webp) | ![雾潮灯塔](public/19.webp) |

## 过几天，再来搜一次

我们会不定期往 [radiozero.space](https://radiozero.space/) 里加新频道和音乐。也许下次在两段熟悉的频率之间，你会听到一段从没听过的声音。

**网页版**重新打开或刷新就能加载已发布的更新。**本地版**保留下载那一天的电台，断网也能听。想收到后来的频道，请下载新版，或在用 Git 克隆的目录里运行 `git pull --ff-only`，然后刷新。台表和偏好保存在当前浏览器中，网页版与本地版各自保存。

## 本地部署

1. 点击顶部「下载完整 ZIP」或 GitHub 的 **Code → Download ZIP**，完整解压。保留整个目录，网页需要旁边的音频和图层。
2. 安装 Python 3，在能看到 `listen.py` 的目录打开终端。无需安装第三方 Python 包。
3. Windows 运行 `py -3 listen.py`，macOS 或 Linux 运行 `python3 listen.py`。
4. 浏览器会打开 [本地电台](http://127.0.0.1:8765/)。第一次播放需要点击页面。保持终端开启，结束时按 Ctrl+C。

启动器只监听本机。如果端口已占用，可运行 `python3 -m http.server 8080 --bind 127.0.0.1 --directory public`，访问 [备用端口](http://127.0.0.1:8080/)。Windows 将 `python3` 换成 `py -3`。直接双击 HTML 时，部分浏览器会限制动态云层读取贴图。

已有静态服务器时，直接把 `public/` 的**内容**放进站点根目录即可。不需要数据库或常驻的 Python 后端。

## 用 Cloudflare Pages 自动发布

在 GitHub 上 Fork 仓库，按照 [Cloudflare Pages 的 Git 接入指南](https://developers.cloudflare.com/pages/get-started/git-integration/) 连接自己的副本。选择生产分支 `main`，框架选 None，根目录留空，构建命令填 `python3 build.py`，输出目录填 `public`。

部署后先用分配的预览网址测试画面、搜台和音乐。之后向生产分支推送更改即可触发新部署。使用自己的域名时，参考[自定义域名说明](https://developers.cloudflare.com/pages/configuration/custom-domains/)。

## 修改电台

- `src/app.js` 管理台表、搜台与声音，`src/desk.js` 管理观测舱交互。
- `src/cabin.js`、`src/weather.js`、`src/plains.js` 等把分层画面、程序动画和天气组合起来。部分频道使用循环视频。
- `src/records.js`、`src/earth.json` 和 `src/sources.json` 管理曲库与录音出处。
- `public/` 同时保存运行素材和生成好的网页。**不要清空这个目录**。修改源码后在仓库根目录运行 `python3 build.py`，连同生成的 `public/index.html` 一起提交，让 ZIP 用户也拿到更新。
- 可选测试需要 Node.js 20 或更高版本。在 `src` 下依次运行 `node test-library.cjs` 和 `node test-audio.cjs`。

## 音乐与授权

代码使用 [MIT 许可证](LICENSE)。项目内的原创音乐、图像、标志和第三方素材另见[使用说明](NOTICE.md)。20 份外部录音的演奏者、原始链接、许可和处理方式见[录音目录](docs/MUSIC.md)。便签使用 [Long Cang](docs/LongCang-OFL.txt) 字体。

灵感来自《Out There: Ω Edition》、[lofi.cafe](https://www.lofi.cafe/) 和《雨世界》。如果你在宇宙的某个角落听到了值得收录的声音，欢迎在 Issues 里留下它的名字、链接和使用许可。

## 增加频道和维护按需加载

频道清单在 `src/catalog.json`。构建时将文字和资源路径写入首页，独立生成 `public/scene-*.js`。运行时只为当前频道建立渲染实例，离台时清除图层引用。已加载的引擎代码可复用，浏览器自行管理文件缓存。台表只用小图，便签打开时才加载手写字体。

1. 在 `public/` 放入新素材。保留原有条目及顺序，新记录只追加到清单末尾。旧收听记录依赖数字编号，分享链接依赖 slug。
2. 普通频道复制一条普通记录，更新 `id`、`slug`、`info`、`seconds`、`poster`、`video`、`renderer` 和 `layers`。info 依次为频率、台名、来源、地点、配乐名、两路环境音名称、备注、根音、画面横向对齐百分比和节拍周期。普通新台默认进入 D 段，自动搜台可发现。纯循环视频可用 null 渲染器，配一张静帧供低功耗模式使用。可指定 thumb 缩略图，或安装 @napi-rs/canvas 后运行 `node src/thumbs.cjs`。
3. 磁带与异境档案追加在 `omega` 内，编号从 1 连续递增。每条包含 id、title、log、renderer、variant 和 hz。图片场景还需 poster。现有 omega 引擎使用 1280×720 图片，variant 0、1、2 对应原有三种动效。分享地址使用 `#ch=omega-4` 这样的形式。口令确认前不请求异常图片和渲染脚本。站内警告和口令只用来防止误入，公开文件不具备访问控制。
4. 新动效在 `src/renderers.json` 登记脚本名和返回的绘制函数。每次选台生成独立闭包，plates 为已解码图层，异常台第一张是 poster。绘制函数接收画布上下文、宽、高、普通台编号或异常变体、已过秒数和可选底图。用周期时间驱动画面，不在模块中自建定时器或全局事件。现有部分引擎按旧频道编号绘制，新增题材应为其写独立绘制函数。
5. 在根目录运行 `python3 build.py`，将清单、源码、素材、生成的网页和场景脚本一起提交。在 src 运行 `node test-loader.cjs` 可检查资源回收、快速换台、失败回退和异常链接。浏览器测试需另装 Playwright 和 Chromium，启动 listen.py 后运行 `node src/test-scenes.cjs`，可通过 CHROME 指定浏览器路径。

### VTR–00 磁带机

在台表中打开「⚠ 磁带机」。40 卷异常影像分装在四盒里，另有 19 项异境档案可直接接收。普通搜台不会进入录像。先阅读内容警告，机身底面有口令提示。解锁状态仅保存在当前页面内存里，刷新、离开页面或主动上锁后失效。口令只用于内容提醒。

- 点片名查看带盒附注。用上一卷、下一卷、左右键或「选带」切换。退带会返回原电台。
- [D01 对楼](https://radiozero.space/#ch=omega-50) 至 D10 空白带串起夜班员的十次梦境。原分享链接沿用档案编号，和磁带架编号分开。
- 新增的 29 卷用 Canvas 按需绘制，周期 24 秒。安装 @napi-rs/canvas 后，运行 `node src/test-tapes.cjs` 检查动画与循环端点。

### Ω 21–30 · 纯程序场景

这十路信号由 `src/depth.js` 在浏览器里绘制。新建频道时生成远景、结构、遮挡和颗粒层，播放时再计算独立的运动、照明和倒影。每次只保留当前台的画布，切走后引用随接收会话释放。构建会阻止给 depth 频道添加海报、图层或视频。图像时钟以 60 秒为周期，低动态模式只绘制一帧。

运行 `node src/test-loader.cjs` 检查频道路由和图像加载。安装可选的 `@napi-rs/canvas` 后，运行 `node src/test-depth.cjs` 检查首尾像素、临近帧亮度变化和动画状态。部署和收听无需 Node.js。
