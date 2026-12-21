<div align="center">
  <img src="assets/logo.svg" alt="暮屿 · 让灵感靠岸 Logo" width="112" height="112">
  <h1>暮屿 · 让灵感靠岸</h1>
  <p>一座用设计与代码搭起的交互作品集：听一阵海浪，收藏一抹晚霞，画出自己的星座。</p>
  <p>
    <a href="https://yuezehan49-dot.github.io/personal-website/">在线预览</a>
    ·
    <a href="docs/PRD.md">产品需求文档</a>
    ·
    <a href="CHANGELOG.md">版本日志</a>
  </p>
  <p>
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
    <img alt="Web Audio API" src="https://img.shields.io/badge/Web%20Audio-API-6C4AB6?style=for-the-badge">
    <img alt="Canvas 2D" src="https://img.shields.io/badge/Canvas-2D-FF6B35?style=for-the-badge">
    <img alt="Responsive" src="https://img.shields.io/badge/Responsive-Yes-0A7B83?style=for-the-badge">
    <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-Deployed-222222?style=for-the-badge&logo=githubpages&logoColor=white">
    <img alt="No build step" src="https://img.shields.io/badge/Build-Static%20Files-4C6A92?style=for-the-badge">
  </p>
</div>

暮屿是一个纯静态个人作品集站点。页面由 `index.html`、`style.css`、`script.js` 和本地插画资源组成，没有前端框架、没有打包步骤，也没有后端接口。访客从灯塔首页进入作品区，打开三件可交互作品，再阅读岛屿手记与关于页。

当前线上地址：[https://yuezehan49-dot.github.io/personal-website/](https://yuezehan49-dot.github.io/personal-website/)。GitHub Pages 从 `main` 分支根目录发布。

---

## 目录

- [项目截图](#项目截图)
- [安装与运行](#安装与运行)
- [功能排期](#功能排期)
- [生成结果示例](#生成结果示例)
- [核心流程](#核心流程)
- [技术栈](#技术栈)
- [项目结构](#项目结构)
- [接口方式](#接口方式)
- [测试方式](#测试方式)
- [产品需求文档](#产品需求文档)

---

## 项目截图

以下截图均来自本地真实页面：`python3 -m http.server 8080 --bind 127.0.0.1` 启动后，用无头 Chrome 按桌面 `1440×900`（2×）和移动 `390×844`（3×）截取。

### 桌面端首页

![暮屿桌面端首页：灯塔暮色、主导航与精选作品入口](assets/screenshot-desktop-home.png)

### 桌面端作品区

![暮屿桌面端精选作品：听潮、落日色卡、连星图](assets/screenshot-desktop-works.png)

### 落日色卡对话框

![落日色卡对话框：五枚可复制色块与保存色卡按钮](assets/screenshot-desktop-palette.png)

### 连星图对话框

![连星图对话框：在星空背景上点选并连线](assets/screenshot-desktop-constellation.png)

### 移动端首页与菜单

| 移动端首页 | 移动端展开菜单 |
| --- | --- |
| ![暮屿移动端首页](assets/screenshot-mobile-home.png) | ![暮屿移动端展开导航菜单](assets/screenshot-mobile-menu.png) |

桌面端手记与关于页、移动端作品列表见：

- [桌面端岛屿手记与关于暮屿](assets/screenshot-desktop-notes.png)
- [移动端精选作品](assets/screenshot-mobile-works.png)

---

## 安装与运行

### 环境要求

| 用途 | 要求 |
| --- | --- |
| 克隆仓库 | Git |
| 本地预览 | Python 3（推荐）或任意静态文件服务器 |
| 语法检查 | Node.js（仅用于 `node --check script.js`，站点运行不依赖 Node） |
| 浏览器 | 支持原生 `<dialog>`、CSS `backdrop-filter`、Web Audio API、Canvas 2D 的现代浏览器 |

本仓库没有 `package.json`，也没有 npm / bundler 构建步骤。所谓“生产构建”，就是把仓库中的静态文件原样交给托管服务。

### 本地安装与开发预览

```sh
git clone https://github.com/yuezehan49-dot/personal-website.git
cd personal-website
python3 -m http.server 8080 --bind 127.0.0.1
```

浏览器打开 [http://127.0.0.1:8080/](http://127.0.0.1:8080/)。停止服务时在终端按 `Ctrl+C`。

请通过本地 HTTP 服务预览。直接用 `file://` 打开时，部分浏览器会限制剪贴板写入，也可能禁止导出包含本地图片的画布；`script.js` 已为连星图准备了渐变背景回退，但完整体验仍以 HTTP 预览为准。

### 生产构建

无需编译、压缩或生成 `dist/`。发布内容就是仓库根目录中的这些文件：

```text
index.html
style.css
script.js
assets/muyu.svg
assets/muyu-serif.woff2
assets/hero.webp
assets/stars.webp
assets/tide.webp
assets/sunset.webp
```

`assets/logo.svg`、页面截图、`docs/`、`README.md` 与 `CHANGELOG.md` 服务于文档，不参与站点运行。

可用下面的命令核对生产文件是否齐全：

```sh
test -f index.html && test -f style.css && test -f script.js
test -f assets/hero.webp && test -f assets/muyu-serif.woff2
node --check script.js
```

### 部署到 GitHub Pages

本仓库已经按下面的方式上线：

1. 将静态文件放在仓库根目录，入口为 `index.html`。
2. 打开仓库 **Settings → Pages**。
3. Source 选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/`（root）。
5. 保存后等待 `pages-build-deployment` 完成。
6. 访问 [https://yuezehan49-dot.github.io/personal-website/](https://yuezehan49-dot.github.io/personal-website/)。

当前 Pages 配置为：`build_type=legacy`，`source.branch=main`，`source.path=/`，并已启用 HTTPS。

### 部署到其他静态托管

把上述生产文件上传到任意静态空间即可，例如 Nginx、对象存储静态网站、Netlify Drop、Cloudflare Pages 的静态目录。需要保证：

- 站点根路径能访问到 `index.html`
- `style.css`、`script.js`、`assets/` 使用相对路径，与当前代码一致
- 服务器按正确 MIME 类型返回 `.css`、`.js`、`.svg`、`.woff2`、`.webp`

---

## 功能排期

下表只对照当前仓库源码。已经写进 `index.html` / `style.css` / `script.js` 的能力记为 **Done**；代码里不存在的能力记为 **Todo**。

| 模块 | 状态 | 当前实现依据 |
| --- | --- | --- |
| 单页四段信息架构：首页 / 作品 / 手记 / 关于 | Done | `index.html` 中 `#home` `#projects` `#notes` `#about` |
| 固定导航、滚动高亮、回到顶部 | Done | `script.js` 的 `trackSection()`，页脚 `href="#home"` |
| 移动端汉堡菜单，支持点击外部、失焦、Esc 关闭 | Done | `.menu-toggle` 与 `setMenu()` |
| 首页三幅风景手动切换 | Done | `.previous` / `.next`，场景名：暮色灯塔、星河入海、晨帆初起 |
| 首页星点闪烁装饰 | Done | `script.js` 向 `.twinkles` 插入 12 个星点 |
| 导航栏「听海」与对话框共用海浪音源 | Done | 两处 `[data-audio]` 调用同一个 `toggleWaves()` |
| Web Audio 三层噪声合成潮汐 | Done | `createWaves()`：215 / 670 / 2550 Hz 低通与不同起伏周期 |
| 音量滑杆，默认 38 | Done | `#volume`，`min=0` `max=100` `value=38` |
| 作品网格 / 列表切换 | Done | `[data-view="grid\|list"]` 写入 `.works[data-layout]` |
| 三件作品以原生 `<dialog>` 打开 | Done | `data-project` 对应 `#ocean` `#palette` `#constellation` |
| 落日色卡：展示并复制 5 个 HEX | Done | `colors = ["#451728","#923443","#DE544A","#FF9556","#FFE2A2"]` |
| 保存落日色卡 PNG（1200×540） | Done | `#save-palette` 下载 `暮屿-落日色卡.png` |
| 连星图：点击落星、折线连接 | Done | `#constellation canvas`，内部坐标 1280×720 |
| 连星图键盘操作 | Done | 方向键移动光标，Enter / Space 落星 |
| 连星图撤回、清空、保存 | Done | `#undo` `#clear` `#save-stars`，无星时按钮禁用 |
| 保存连星图 PNG | Done | 下载 `暮屿-连星图.png` |
| 三则岛屿手记折叠阅读 | Done | `#notes` 内三个 `<details>` |
| 响应式布局 | Done | `style.css` 断点：1900 / 1100 / 900 / 720 / 370 px |
| `prefers-reduced-motion` 降动效 | Done | 关闭平滑滚动、动画与过渡 |
| 自定义衬线字体 | Done | `assets/muyu-serif.woff2`，`font-family: "Muyu Serif"` |
| GitHub Pages 静态托管 | Done | 线上站点已发布 |
| 作品筛选 / 搜索 | Todo | 作品区只有网格与列表，没有筛选控件 |
| 浅色主题或主题切换 | Todo | `:root { color-scheme: dark; }`，页面固定深色 |
| 首页风景自动轮播 | Todo | 注释写明“只在访客选择时切换风景” |
| 联系表单、评论、邮件订阅 | Todo | 页面没有 `<form>` |
| 后台内容管理、账号、云同步 | Todo | 无服务端、无登录、无远程存储 |
| 多语言切换 | Todo | `html lang="zh-CN"`，文案写死在 HTML 中 |
| npm 工程化、打包、自动化测试与 CI | Todo | 无 `package.json`，无自定义 GitHub Actions 工作流 |
| 开源许可证文件 | Todo | 仓库根目录目前没有 `LICENSE` |

---

## 生成结果示例

站点会在访客本地生成两类 PNG，不上传服务器。

### 页面渲染

桌面端打开站点后，首屏是灯塔暮色与标题「让灵感靠岸。」；向下滚动可见三张作品卡。作品卡点击后打开对应对话框，关闭后仍停留在作品区。

### 落日色卡

打开「落日色卡」后，页面渲染 5 个色块。点击第三块会尝试复制 `#DE544A`。点击「保存色卡」会按 `script.js` 中的画布逻辑导出 1200×540 PNG：上半为五列色带，下半为深色底与 HEX 标签。

![保存色卡得到的 暮屿-落日色卡.png](assets/result-palette.png)

对应的内容配置如下：

```js
const colors = ["#451728", "#923443", "#DE544A", "#FF9556", "#FFE2A2"];
```

导出文件名固定为 `暮屿-落日色卡.png`。剪贴板权限不足时，状态文字会改成当前色值，并选中该文本，方便手动复制。

### 连星图

打开「连星图」后，画布先铺上作品区第三张图 `assets/stars.webp`，再叠加半透明夜色。访客点选若干坐标后，页面按点选顺序画出折线与星点。下面是本地实际导出的 `暮屿-连星图.png`（1280×720）：

![保存星图得到的 暮屿-连星图.png](assets/result-constellation.png)

点集只存在当前页面内存中，结构为：

```js
points = [
  { x: 281.6, y: 446.4 },
  { x: 486.4, y: 244.8 }
]
```

刷新页面后星图清空。空白画布时「撤回一颗」「重新画」「保存星图」均为禁用。

### 听潮

「听潮」不导出文件。播放后，导航栏按钮文案变为「暂停」，对话框按钮变为「暂停海浪声」。关闭对话框后浪声继续，需再次点击播放键才会停止。

---

## 核心流程

### 访客浏览路径

```mermaid
flowchart TD
  A[打开首页 #home] --> B{选择动作}
  B --> C[切换三幅海岸风景]
  B --> D[点击听海播放或暂停潮声]
  B --> E[进入作品 #projects]
  E --> F[切换网格或列表]
  F --> G{打开作品对话框}
  G --> H[听潮: 播放 / 调音量]
  G --> I[落日色卡: 复制 HEX / 保存 PNG]
  G --> J[连星图: 落星 / 撤回 / 保存 PNG]
  H --> K[关闭对话框]
  I --> K
  J --> K
  K --> L[阅读手记 #notes]
  L --> M[阅读关于 #about]
  M --> N[回到顶部 #home]
```

分步说明：

1. 进入 `#home`，阅读标题与简介，可用左右按钮在「暮色灯塔 / 星河入海 / 晨帆初起」之间切换。
2. 需要背景声时，点击导航栏「听海」，或先打开「听潮」再播放。
3. 点击「探索作品」或导航「作品」，进入 `#projects`。
4. 用网格或列表浏览三张作品卡，点击标题打开对话框。
5. 在对话框内完成听潮、取色或连星；点关闭按钮、点遮罩空白处，或按浏览器原生方式关闭对话框。
6. 继续展开 `#notes` 中的三则手记，阅读 `#about`，最后用页脚「回到顶部」返回。

### 内容更新与发布流程

```mermaid
flowchart LR
  A[编辑 HTML / CSS / JS / 插画] --> B[本地静态服务器预览]
  B --> C[语法、资源与交互检查]
  C --> D[提交并推送到 GitHub]
  D --> E[合并到 main]
  E --> F[GitHub Pages 从 main 根目录发布]
  F --> G[线上地址可访问]
```

分步说明：

1. 改文案、作品说明或手记：编辑 `index.html`。
2. 改颜色、间距、断点或动效：编辑 `style.css`。
3. 改交互、色值、导出逻辑：编辑 `script.js`。若新增作品，按钮的 `data-project` 必须等于对话框 `id`。
4. 替换插画时保持现有文件名，或同步修改 HTML/CSS 中的引用。
5. 本地用 `python3 -m http.server` 预览，并执行下文测试步骤。
6. 推送到 GitHub。`main` 更新后，现有 Pages 配置会重新发布根目录静态文件。

---

## 技术栈

| 分层 | 实际采用的技术 | 说明 |
| --- | --- | --- |
| 页面结构 | HTML5 | 语义化 `header` / `nav` / `main` / `section` / `footer`，原生 `<dialog>`、`<details>` |
| 样式与布局 | CSS3 | 自定义属性、Grid、Flex、`clamp()`、媒体查询、`backdrop-filter` |
| 动效 | CSS animation / transition | 风景淡入、按钮悬停、对话框入场、声波与星点闪烁；减少动态效果时全部关闭 |
| 交互脚本 | 原生 JavaScript | 无框架、无模块打包，`defer` 加载 `script.js` |
| 声音 | Web Audio API | 立体声噪声缓冲、BiquadFilter、Oscillator 调制增益 |
| 图像输出 | Canvas 2D | 色卡与星图绘制后，通过 `toDataURL("image/png")` 触发本地下载 |
| 剪贴板 | Clipboard API | `navigator.clipboard.writeText()`，失败时回退为选中文本 |
| 字体 | 本地 WOFF2 + 系统字体 | 标题使用 `"Muyu Serif"`；正文使用系统无衬线字体栈 |
| 图标 | 内联 SVG `<symbol>` | 箭头、网格、列表、声波、色环、星芒、下载、关闭 |
| 站点标志 | `assets/muyu.svg` | 导航品牌图与 favicon |
| 文档标志 | `assets/logo.svg` | 深色圆角徽章，浅色 / 深色 README 背景均可辨认 |
| 插画 | WebP | `hero.webp` `stars.webp` `tide.webp` `sunset.webp` |
| 字体许可 | SIL Open Font License 1.1 | 见 `assets/OFL.txt` |
| 本地预览 | Python `http.server` 或同类静态服务器 | 无开发服务器依赖 |
| 托管 | GitHub Pages | `main` 分支根目录，HTTPS |

页面没有使用 React、Vue、Tailwind、Sass、TypeScript 或任何 UI 组件库。

---

## 项目结构

```text
personal-website/
├── index.html                 # 单页结构：导航、首页、作品、手记、关于、三个对话框、SVG 图标
├── style.css                  # 视觉变量、布局、响应式断点、对话框与作品视图样式
├── script.js                  # 导航、切景、视图切换、海浪合成、色卡与星图交互
├── README.md                  # 项目说明、截图、安装、排期、流程、接口与测试
├── CHANGELOG.md               # 版本与文档变更记录
├── .gitignore                 # 忽略 .DS_Store
├── assets/
│   ├── logo.svg               # README 用矢量 Logo，兼容 GitHub 浅色 / 深色模式
│   ├── muyu.svg               # 站点 favicon 与导航品牌标志
│   ├── muyu-serif.woff2       # 标题衬线字体
│   ├── OFL.txt                # 字体的 SIL Open Font License 1.1 文本
│   ├── hero.webp              # 首页风景 01：暮色灯塔
│   ├── stars.webp             # 首页风景 02、连星图封面与关于页背景
│   ├── tide.webp              # 首页风景 03、听潮封面与对话框配图
│   ├── sunset.webp            # 落日色卡封面与对话框配图
│   ├── screenshot-desktop-home.png
│   ├── screenshot-desktop-works.png
│   ├── screenshot-desktop-notes.png
│   ├── screenshot-desktop-palette.png
│   ├── screenshot-desktop-constellation.png
│   ├── screenshot-mobile-home.png
│   ├── screenshot-mobile-menu.png
│   ├── screenshot-mobile-works.png
│   ├── result-palette.png     # 按源码逻辑导出的落日色卡
│   └── result-constellation.png
└── docs/
    ├── PRD.md                 # 产品需求文档
    ├── island.png             # 早期文档配图
    └── result.png             # 早期色卡导出样例
```

核心职责：

- `index.html` 决定信息架构、文案、锚点和对话框 ID。
- `style.css` 决定深色海岛视觉、桌面三列作品、720 px 以下单列与汉堡菜单。
- `script.js` 决定所有运行时行为；页面没有第二份脚本。
- `assets/` 同时存放站点运行资源和 README 展示素材。

---

## 接口方式

本站没有 HTTP API、没有表单提交、没有 JSON 数据文件。所谓“接口”，是静态页面内部的锚点、DOM 约定、浏览器 API 与本地导出格式。

### 1. 路由与锚点

站点是单页，路径只有 `/` 或 `/index.html`。章节通过 hash 跳转：

| 锚点 | 页面位置 | 导航文案 |
| --- | --- | --- |
| `#home` | 首页 Hero | 首页 / 品牌 / 回到顶部 |
| `#projects` | 精选作品 | 作品 / 探索作品 |
| `#notes` | 岛屿手记 | 手记 |
| `#about` | 关于暮屿 | 关于 |

`scroll-padding-top` 使用 `--nav-h`，避免固定导航挡住标题。

### 2. 内容配置接口

文案、作品和手记直接写在 `index.html` 中。新增或修改内容时，按现有节点改即可。

作品按钮与对话框必须成对出现：

```html
<button data-project="ocean" aria-haspopup="dialog">听潮</button>
<dialog id="ocean" aria-labelledby="ocean-title">...</dialog>
```

当前三组对应关系：

| `data-project` / 对话框 `id` | 作品 | 封面 |
| --- | --- | --- |
| `ocean` | 听潮 | `assets/tide.webp` |
| `palette` | 落日色卡 | `assets/sunset.webp` |
| `constellation` | 连星图 | `assets/stars.webp` |

视图切换接口：

```html
<button data-view="grid" aria-pressed="true">...</button>
<button data-view="list" aria-pressed="false">...</button>
<div class="works" data-layout="grid">...</div>
```

声音开关接口：所有 `[data-audio]` 按钮共用同一播放状态。导航按钮使用短文案「听海 / 暂停」，对话框按钮使用「播放海浪声 / 暂停海浪声」。

### 3. 首页风景数据

`script.js` 中的场景顺序与 `index.html` 里三张 `.scene` 图片一一对应：

```js
const names = ["暮色灯塔", "星河入海", "晨帆初起"];
```

| 序号 | 图片 | 场景名 |
| --- | --- | --- |
| 01 | `assets/hero.webp` | 暮色灯塔 |
| 02 | `assets/stars.webp` | 星河入海 |
| 03 | `assets/tide.webp` | 晨帆初起 |

切换只响应 `.previous` / `.next` 点击，索引按 3 取模循环。

### 4. 落日色卡数据与导出格式

```js
const colors = ["#451728", "#923443", "#DE544A", "#FF9556", "#FFE2A2"];
```

| 字段 | 值 |
| --- | --- |
| 颜色数量 | 5 |
| 复制结果 | 单个 HEX 字符串，例如 `#DE544A` |
| 导出尺寸 | 1200 × 540 |
| 色带宽高 | 每列 240 × 445 |
| 背景 | `#080F1E` |
| 下载文件名 | `暮屿-落日色卡.png` |

状态节点是 `#copy-status`，默认文案为「把喜欢的颜色带走吧。」

### 5. 连星图数据与导出格式

| 字段 | 值 |
| --- | --- |
| 画布内部尺寸 | `width="1280"` `height="720"` |
| 点数据结构 | `{ x: number, y: number }`，坐标相对画布内部像素 |
| 背景 | 优先绘制作品区最后一张封面 `assets/stars.webp`；失败时使用 `#0B153D` → `#705898` 渐变 |
| 键盘 | 方向键每次移动 24 px，Enter / Space 落星 |
| 下载文件名 | `暮屿-连星图.png` |
| 持久化 | 无。刷新即清空 |

若画布因本地图片触发 `SecurityError`，脚本会克隆画布，改用渐变背景后再导出。

### 6. 外部链接与浏览器能力

- 页面内链全部是 hash 或本地相对路径。
- 当前 `index.html` 没有指向第三方站点的链接，也没有表单。
- 运行时依赖的浏览器接口：`AudioContext`、`CanvasRenderingContext2D`、`HTMLDialogElement.showModal()`、`navigator.clipboard`、`HTMLCanvasElement.toDataURL()`。
- 声音权限被拒绝时，`.notice` 显示「暂时无法播放，请检查浏览器的声音权限。」约 4 秒后隐藏。

### 7. 文档与设计资料

设计过程记录在独立仓库 [yuezehan49-dot/design-notes](https://github.com/yuezehan49-dot/design-notes)。产品范围、验收标准见 [docs/PRD.md](docs/PRD.md)。

---

## 测试方式

本仓库没有自动化测试框架。下面的命令和步骤都可以直接执行。本次文档整理时，已在本地实际跑过语法检查、资源可达性检查和浏览器交互冒烟，结果通过。

### 1. 构建与静态校验

在仓库根目录执行：

```sh
node --check script.js
python3 -m http.server 8080 --bind 127.0.0.1
```

另开一个终端，确认关键文件返回 200：

```sh
for f in / /index.html /style.css /script.js \
  /assets/muyu.svg /assets/muyu-serif.woff2 \
  /assets/hero.webp /assets/stars.webp /assets/tide.webp /assets/sunset.webp
do
  curl -s -o /dev/null -w "%{http_code} $f\n" "http://127.0.0.1:8080$f"
done
```

预期：`node --check` 无输出且退出码为 0；上述路径全部返回 `200`。

再核对作品按钮与对话框是否对齐：

```sh
python3 - <<'PY'
from html.parser import HTMLParser
from pathlib import Path

class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.projects, self.dialogs, self.refs = [], [], []
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "button" and "data-project" in d:
            self.projects.append(d["data-project"])
        if tag == "dialog" and "id" in d:
            self.dialogs.append(d["id"])
        for key in ("href", "src"):
            if key in d:
                self.refs.append(d[key])

parser = P()
parser.feed(Path("index.html").read_text())
missing = [ref for ref in parser.refs if not ref.startswith(("#", "http")) and not Path(ref).exists()]
assert parser.projects == parser.dialogs == ["ocean", "palette", "constellation"]
assert not missing, missing
print("html hooks and local assets ok")
PY
```

### 2. 链接与锚点检查

打开本地首页后确认：

1. 导航四个链接分别到达 `#home` `#projects` `#notes` `#about`。
2. 「探索作品」到达 `#projects`。
3. 页脚「回到顶部」回到 `#home`。
4. 浏览器标签标题为 `暮屿 · 让灵感靠岸`。
5. 页脚年份为当前年份，由 `#year` 写入。

线上回归可把主机换成：

```sh
curl -I https://yuezehan49-dot.github.io/personal-website/
curl -I https://yuezehan49-dot.github.io/personal-website/style.css
curl -I https://yuezehan49-dot.github.io/personal-website/script.js
```

### 3. 交互验收

1. 首页点击右箭头，计数从 `01` 变为 `02`，场景名变为「星河入海」。
2. 点击「听海」，按钮变为「暂停」；再次点击后恢复。打开「听潮」，把音量降到较低位置，再暂停。
3. 打开「落日色卡」，确认五色依次为 `#451728` `#923443` `#DE544A` `#FF9556` `#FFE2A2`。复制第三色，预期得到 `#DE544A`。
4. 点击「保存色卡」，下载文件应为 `暮屿-落日色卡.png`，尺寸 1200×540，画面可与 [assets/result-palette.png](assets/result-palette.png) 对照。
5. 打开「连星图」，空白时「保存星图」禁用。点击画布添加星星后按钮可用；「撤回一颗」直到清空后再次禁用。
6. 聚焦星图画布，用方向键移动光标，按 Enter 落星，确认键盘也能启用保存。
7. 保存星图，下载文件应为 `暮屿-连星图.png`，尺寸 1280×720。
8. 关闭对话框后，页面恢复滚动；若海浪仍在播放，导航栏保持「暂停」。

### 4. 响应式多端手工验收

| 视口 | 预期 |
| --- | --- |
| ≥ 1100 px 桌面 | 导航横排，作品三列，风景切换控件在首页右下 |
| 721–900 px | 作品仍为多列，字号与封面比例收紧 |
| ≤ 720 px 手机 | 出现汉堡菜单；作品改为单列；首页文案与灯塔上下分层 |
| ≤ 370 px | 章节英文副标题隐藏，避免挤出标题行 |

手机宽度下继续确认：

1. 打开菜单后可见「首页 / 作品 / 手记 / 关于」。
2. 点击菜单项后跳到对应锚点，菜单关闭。
3. 按 Esc 可关闭菜单，焦点回到菜单按钮。
4. 网格 / 列表切换仍然可用，列表模式隐藏分类胶囊。

### 5. 本次已执行的检查结果

| 检查项 | 结果 |
| --- | --- |
| `node --check script.js` | 通过 |
| 本地关键静态资源 HTTP 200 | 通过 |
| `data-project` 与对话框 ID 对齐 | 通过 |
| HTML 本地 `href` / `src` 无缺失文件 | 通过 |
| 无头浏览器 15 项交互冒烟 | 全部通过 |
| 线上 GitHub Pages 首页与主要静态资源 | 返回 200 |

---

## 产品需求文档

完整的定位、信息架构、视觉风格、功能排期与验收标准见 [docs/PRD.md](docs/PRD.md)。

## 相关链接

- 线上站点：<https://yuezehan49-dot.github.io/personal-website/>
- 设计笔记：<https://github.com/yuezehan49-dot/design-notes>
- 版本日志：[CHANGELOG.md](CHANGELOG.md)
