# 实用浏览器脚本

> 💡 第一次安装用户脚本？先看[**首次使用指南**](#setup)。已配置好 Tampermonkey 的用户可以直接点击 **安装**，或点击脚本名称查看用法。

<a name="scripts"></a>

| 脚本 | 功能 | 操作 |
| --- | --- | --- |
| [知乎复制与 AI 分析](#zhihu-copy-ai) | 复制图文、导出图片、用 AI 分析回答 | [**安装**](https://raw.githubusercontent.com/sansan0/useful-userscripts/master/zhihu/zhihu-copy-ai.user.js)&nbsp;·&nbsp;[源码](zhihu/zhihu-copy-ai.user.js) |
| [B 站 UP 主过滤器](#bilibili-up-filter) | 隐藏指定 UP 主的视频卡片 | [**安装**](https://raw.githubusercontent.com/sansan0/useful-userscripts/master/bilibili/bilibili-up-filter.user.js)&nbsp;·&nbsp;[源码](bilibili/bilibili-up-filter.user.js) |
| [网站时长统计](#website-time-tracker) | 查看当前网站的今日时长和历史记录 | [**安装**](https://raw.githubusercontent.com/sansan0/useful-userscripts/master/website-time-tracker.user.js)&nbsp;·&nbsp;[源码](website-time-tracker.user.js) |
| [视频音量与倍速](#video-volume-speed-controller) | 用快捷键放大音量、微调播放速度 | [**安装**](https://raw.githubusercontent.com/sansan0/useful-userscripts/master/video-volume-speed-controller.user.js)&nbsp;·&nbsp;[源码](video-volume-speed-controller.user.js) |

## 📖 使用说明

<details id="zhihu-copy-ai">
<summary>👉 点击展开：<strong>知乎复制与 AI 分析</strong>（复制图文、导出 PNG、配置 AI 模型）</summary>
<br>

打开知乎问题页，找到回答旁的「复制」「导出」和「AI分析」。**复制和导出可以直接使用，无需配置 AI。**

| 想做什么 | 如何操作 |
| --- | --- |
| 复制正文 | 点击「复制」，再粘贴到笔记或文档中。默认只复制文字。 |
| 连同图片一起复制 | 点击页面左侧的 ⚙，勾选「包含图片」，再点击「复制」。粘贴目标需支持富文本。 |
| 导出整张图片 | 点击「导出」，等待成功提示后粘贴到聊天窗口或文档中。PNG 图片会写入剪贴板。 |

**用 AI 分析回答（可选）**

1. 点击页面左侧的 ⚙ →「AI 设置」→「模型」→「添加新模型」。
2. 填写名称，选择 API 协议，输入服务商提供的 API Key 和模型 ID。使用自定义接口时，填写 API Base URL，核对「请求 URL 预览」后点击「添加」。
3. 点击回答旁的「AI分析」，选择模型和提示词，点击「开始分析」。可以随时停止，也可以在左侧 ⚙ →「历史记录」中回看结果。

将鼠标移到「AI分析」上，直接选择提示词即可在后台启动分析。可以同时分析多条回答，点击右下角的通知气泡查看进度。

> 💡 启动分析会将回答正文和提示词发送到你配置的模型服务，可能产生 API 费用。模型配置和分析历史保存在 Tampermonkey 中。

脚本在 `www.zhihu.com` 和 `zhuanlan.zhihu.com` 上运行，也会拦截部分统计、错误上报和广告请求。

### 🧩 搭配 SanFrame，把知乎文章存到本地

SanFrame 是作者开发的剪贴板工具。<br>
在知乎复制的正文、导出的长图，都会[**自动保存到本地**](https://ocr.sandev.cc/zh/)。

<a href="https://ocr.sandev.cc/zh/"><img src="https://raw.githubusercontent.com/sansan0/TrendRadar/master/_image/banner-sanframe.webp" alt="访问 SanFrame 官网，了解剪贴板与资料管理工作台" width="100%"></a>

**拖一拖，零碎内容就能成组。** 截图、复制的文字和文件随手收在本机，直接拖进笔记、画板或计划。随时回看关联原图，用完一键归档。还可按需接入 AI、跨设备互传。

**[了解并下载 SanFrame →](https://ocr.sandev.cc/zh/)** · Windows / macOS · 全部功能免费 · 无需账号 · [零遥测](https://ocr.sandev.cc/zh/privacy/)

> 💡 在 SanFrame 里，把想留着的文章拖进「收藏」，也可以把几条回答拖进同一篇笔记，方便对照阅读。

</details>

<details id="bilibili-up-filter">
<summary>👉 点击展开：<strong>B 站 UP 主过滤器</strong>（管理屏蔽列表、查看最近关注）</summary>
<br>

在 B 站首页，将鼠标移到视频卡片的 UP 主昵称上，勾选「屏蔽该UP主」。播放页的 UP 主头像旁也有这个选项。

**页面右侧的快捷入口**

| 将鼠标移到 | 可以做什么 |
| --- | --- |
| **手动屏蔽ID** | 输入 UP 主的数字 UID，按 <kbd>Enter</kbd> 确认屏蔽。 |
| **已屏蔽** | 点击昵称旁的「移除」取消屏蔽，刷新页面即可重新加载视频卡片。 |
| **关注者** | 登录后可查看最近关注的 UP 主和关注日期，点击昵称可打开个人空间。 |

> 💡 脚本仅在 `www.bilibili.com` 上运行。屏蔽列表保存在当前浏览器中，清除该站点的数据会删除列表。

![B 站 UP 主过滤器的侧边栏和屏蔽列表](_image/bilibili-up-filter.png)

</details>

<details id="website-time-tracker">
<summary>👉 点击展开：<strong>网站时长统计</strong>（调整计时浮窗、查看历史记录）</summary>
<br>

打开 HTTP 或 HTTPS 网页后，浮窗中的「今日在线」会显示当前网站当天的累计时长。

- **拖动浮窗** 可调整位置，**双击浮窗** 可收起或展开。
- 点击 **「查看统计」** 可查看当前网站每天的在线时长。点击弹窗外的区域即可关闭。

> 💡 计时数据保存在 Tampermonkey 中。脚本按域名的最后两段合并统计，例如 `www.bilibili.com` 和 `space.bilibili.com` 共用一个计时器。

![网站时长统计的今日在线计时器](_image/website-time-tracker.png)

</details>

<details id="video-volume-speed-controller">
<summary>👉 点击展开：<strong>视频音量与倍速</strong>（快捷键速查、恢复默认值）</summary>
<br>

在 HTTPS 网页上使用以下快捷键。每次按键都会调整当前页面的所有视频，屏幕中央会短暂显示新的倍数。

| 调整项 | 减小 | 增大 | 每次调整 |
| --- | --- | --- | --- |
| 音量 | <kbd>Ctrl</kbd> + <kbd>-</kbd> | <kbd>Ctrl</kbd> + <kbd>=</kbd> | 0.1 倍 |
| 播放速度 | <kbd>Ctrl</kbd> + <kbd>[</kbd> | <kbd>Ctrl</kbd> + <kbd>]</kbd> | 0.1 倍 |

> 💡 音量可以放大到 100% 以上。浏览器会按站点记住设置，将音量和播放速度都调回 `1` 倍即可恢复默认值。

</details>

<a name="setup"></a>

## 🚀 首次使用

Tampermonkey（篡改猴）是一个浏览器扩展，负责安装和运行用户脚本。前两步只需在常用浏览器里做一次，之后每个脚本都可以单独安装。

### 1. 安装 Tampermonkey

以下步骤适用于电脑版 Chrome 和 Edge。选择你平时使用的浏览器，打开对应的商店安装扩展。

| 浏览器 | 安装入口 | 依次点击 |
| --- | --- | --- |
| Chrome | [Chrome 网上应用店](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) | 「添加至 Chrome」→「添加扩展程序」 |
| Edge | [Microsoft Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) | 「获取」→「添加扩展」 |

### 2. 允许 Tampermonkey 运行脚本

1. 新建一个标签页，把对应的地址粘贴到浏览器地址栏，按 <kbd>Enter</kbd> 打开扩展管理页。
   - Chrome 用 `chrome://extensions/`
   - Edge 用 `edge://extensions/`
2. 找到 **Tampermonkey**，确认扩展已启用，点击「详情」或「详细信息」。
3. 开启 **「允许用户脚本」**。如果没有这个开关，返回扩展管理页，开启 **「开发者模式」**。两者开启一个即可。[查看官方图解](https://www.tampermonkey.net/faq.php?locale=zh&q=Q209)

### 3. 安装你需要的脚本

1. 回到本页的[脚本列表](#scripts)，点击对应行的 **安装**。「源码」链接用于阅读代码。
2. Tampermonkey 会打开安装确认页。对照下表核对英文脚本名，查看脚本适用的网站，确认无误后点击 **「安装」**。
3. 打开脚本适用的网页。如果网页已经打开，刷新一次即可。以后访问这些网页时，脚本会自动运行。

### 4. 确认脚本已生效

| 脚本及安装页名称 | 如何确认已生效 |
| --- | --- |
| 知乎复制与 AI 分析<br>`zhihu-copy-ai` | 打开知乎问题页，点击回答旁的「复制」，将正文粘贴到记事本中即可验证。 |
| B 站 UP 主过滤器<br>`bilibili-up-filter` | 打开 [B 站首页](https://www.bilibili.com/)，页面右侧会出现「手动屏蔽ID」和「已屏蔽」。 |
| 网站时长统计<br>`website-time-tracker` | 打开一个普通网页，找到「今日在线」浮窗，等几秒看看计时是否增加。 |
| 视频音量与倍速<br>`video-volume-speed-controller` | 在 HTTPS 网页上播放视频，按 <kbd>Ctrl</kbd> + <kbd>]</kbd>，屏幕中央会显示新倍速。再按 <kbd>Ctrl</kbd> + <kbd>[</kbd> 调回原速。 |

<details>
<summary>👉 点击展开：<strong>安装遇到问题？</strong>（只看到代码、找不到扩展、脚本没生效）</summary>
<br>

- **点击安装后只看到代码或下载了文件**　确认当前浏览器已启用 Tampermonkey，再回到脚本列表点击「安装」。如果仍未出现确认页，可参考[官方安装方法](https://www.tampermonkey.net/faq.php?locale=zh&q=Q102)。
- **工具栏里找不到 Tampermonkey**　点击地址栏旁的拼图图标，在扩展列表中找到 Tampermonkey。
- **安装后网页没有变化**　点击 Tampermonkey 图标，打开「管理面板」，在「已安装脚本」中确认对应脚本已启用。再检查第 2 步的运行权限和扩展对当前网站的访问权限，然后刷新网页。

</details>

## 💬 问题反馈

请在 [GitHub Issues](https://github.com/sansan0/useful-userscripts/issues) 中注明脚本名称、浏览器版本、出问题的页面地址和复现步骤。

[GPL-3.0 许可证](LICENSE)
