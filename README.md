<div align="center">
<img src="assets/muyu.svg" alt="暮屿 · 让灵感靠岸 Logo" width="80">
<h1>暮屿 · 让灵感靠岸</h1>
<p>一个可以听海、收藏日落颜色、在夜空连星的交互作品集。</p>
<p><code>HTML5</code> · <code>CSS</code> · <code>Web Audio</code> · <code>Canvas 2D</code> · <code>WebP</code></p>
</div>

[查看版本与修改日志](CHANGELOG.md)

![暮屿首页与三件互动作品](docs/island.png)

## 核心流程

由灯塔首页进入作品区，选择网格或列表浏览。三张作品卡会打开独立对话框，关闭后可以继续阅读手记和关于页。

| 作品 | 交互 | 产出 |
| --- | --- | --- |
| 听潮 | 主动播放，拖动音量，暂停 | 用噪声、滤波和增益变化模拟潮汐 |
| 落日色卡 | 点击色块复制，或保存整张色卡 | 五组 HEX 值与一张 PNG |
| 连星图 | 在星空点选位置，清空重画或保存 | 带个人连线的暮屿-连星图.png |

## 生成结果示例

以下是从「保存色卡」实际下载的 [暮屿-落日色卡.png](docs/result.png)，尺寸 1200 × 540。可直接放到设计稿中取色。

![五色落日色卡](docs/result.png)

## 安装与运行

需要 Git 和 Python 3。克隆后在项目根目录启动本地静态服务器，无需 npm。

```sh
git clone https://github.com/yuezehan49-dot/personal-website.git
cd personal-website
python3 -m http.server 8080 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8080/)，按 Ctrl+C 停止服务。

## 技术栈与项目结构

- [index.html](index.html) 定义导航、作品、手记、对话框和图标。
- [style.css](style.css) 控制画面分层、响应式布局及网格与列表。
- [script.js](script.js) 负责切景、声音合成、色卡和星图绘制下载。
- [assets](assets/) 存放四幅 WebP 插画、标志与字体资源。设计过程见[设计笔记](https://github.com/yuezehan49-dot/design-notes)。

## 接口与数据

纯静态站点。导航使用 `#home`、`#projects`、`#notes`、`#about`。新增作品时，将按钮的 `data-project` 与对话框 ID 对齐。色值通过 Clipboard API 复制，权限不足时可手动复制显示的色号。作品通过 Canvas 输出到本地文件，无服务端上传。

## 功能排期

| 阶段 | 范围 |
| --- | --- |
| 已完成 | 首页轮播、移动菜单、三件交互作品、颜色复制、两种 PNG 导出 |
| 建议下一轮 | 增加作品筛选、键盘连星操作及多尺寸截图回归 |
| 暂未提供 | 后台内容管理、账号与作品云同步 |

## 测试方式

1. 运行 `node --check script.js` 做语法检查。再在 390 px 和桌面宽度切换导航，确认菜单可关闭、锚点正确。
2. 在听潮中调低音量再暂停。打开落日色卡，复制第三个颜色，预期得到 `#DE544A`。
3. 保存 PNG 并与上图比对。星图空白时保存应禁用，添加点后可保存，清空后恢复禁用。
