# 2026-08-18 博客改版工作记录

> 记录今天对个人静态博客（`E:\Coding\Myblog-main`）所做的全部改动。

## 一、项目卡片列表页（`project.html` + `style.css`）

- 卡片布局由横向改回**竖向**（`.project-card` 使用 `flex-direction: column`）。
- 卡片变窄，一行放下 **3 张**（`.projects-grid` 改为 `repeat(auto-fill, minmax(230px, 1fr))`）。
- 卡片标题、简介字体缩小；标签缩小并调整内边距与圆角。
- 封面图片比例调整为 **3:2**（占比略增）。

## 二、项目详情页（`project-detail.html` + `style.css` + `scripts/projectLoader.js`）

- 详情页大标题字体缩小（`font-size: clamp(1.5rem, 3.5vw, 1.8rem)`）。
- 简介改为**左对齐 + 首行缩进两字符**（`text-align: left; text-indent: 2em`）。
- 标签稍微放大（`font-size: 0.8rem`）。
- **只有一个视频时**缩小并居中显示（`.video-item:only-child` 最大宽 `480px`）。

## 三、封面图片修复

- 修复 `stm32-hw4` 封面引用错误（原 HTML 引用 `.jpg`，实际文件为 `.png`）。
- 将 PNG 压缩并转换为 JPG（约 1000×570，77KB）。

## 四、关于页（`about.html`）

- 头像更换为新增照片 `assets/about-pic.jpg`。

## 五、光标样式（`style.css`）

- 全站文字取消编辑光标（`body { cursor: default; }`）。
- 链接仍保留手型光标（`a { cursor: pointer; }`）。

## 六、视频迁移与空间清理

- 将 38 个视频（约 67MB）从 `stm32/`、`51MCU/` 迁移到自包含目录 `assets/videos/`（统一 ASCII 命名）。
- 重写 `scripts/projectLoader.js` 中所有视频路径。
- 删除原 `stm32/`（约 2.5GB）、`51MCU/`（约 54MB）工程目录。

## 七、新增视频与项目

- **红外寻迹小车**：视频 `51-car-01.mp4` 加入已有 `51-car` 卡片。
- **OLED 汉字显示**（新增，`id=oled-display`）：卡片 + 详情数据 + 封面 `oled-display.jpg` + 视频。
- **PID 算法控制帆板**（新增，`id=pid-sailboard`）：卡片 + 详情数据 + 封面 `pid-sailboard.jpg` + 视频。

## 涉及文件

| 文件 | 改动 |
|---|---|
| `style.css` | 卡片/详情页/光标/单视频等样式 |
| `project.html` | 卡片布局、新增两个项目卡片 |
| `about.html` | 头像 |
| `scripts/projectLoader.js` | 视频路径迁移、新增项目数据 |
| `assets/` | 封面图片、视频 |

## 维护提示

- 项目**详情内容**（标题、简介、标签、视频、重点知识）都在 `scripts/projectLoader.js` 的 `projectData` 对象中编辑。
- 项目**列表卡片**（封面图、卡片标题/简介/标签）在 `project.html` 中编辑。
