# 🌌 LUNORA

🚀 **[LUNORA 门户网站入口 / Play Live Demo](https://Lunora-Gather.github.io)**

---

## 🛠️ 项目定位与功能实现 / Project Overview & Implementation

LUNORA 是一个用于聚合和展示独立网页游戏的导航门户网站。

### 1. 游戏目录 (Game Directory)

[月下漫游](https://lunora-gather.github.io/) 的首屏收录了 [借向而行](https://lunora-gather.github.io/Dirilend/) 等 14 款游戏。搜索框随顶栏固定，主页提供上次启动游戏的快捷入口。设置中可切换明暗主题，查看停留时长、启动次数与成就。

### 2. 响应式游戏入口 (Responsive Game Links)

点击条目的图标或名称即可启动游戏，爱心按钮单独收藏。目录根据屏宽显示一至三列，可按分类、名称、玩法或技术筛选。在设置中开启“显示游戏详情”可查看简介、难度和技术栈。

### 3. 简体中文、繁體中文与英文 (Trilingual Localization)
* **功能**：设置面板支持简体中文、繁體中文和英文切换，覆盖游戏目录、分类过滤、搜索、游戏标题与描述、空状态、设置及成就提示。
* **实现**：基于 React 状态与本地静态字典对象（`LOCALIZED_TEXTS` / `CATEGORIES_MAP`）实时替换文字，并将所选语言持久化存储于 `localStorage`，同时同步页面 `lang` 属性。

### 4. 开发者配置与数据统计 (Developer Utilities & Stats)
* **功能**：支持配置每个游戏在本地开发调试时的端口；实时统计页面驻留时长、启动游戏次数以及勋章成就。
* **实现**：
  * 在设置中开启开发者模式，进入「本地游戏地址」即可填写各游戏的完整地址或端口。自定义值保存在浏览器中，留空时使用默认地址。
  * 使用 `setInterval` 累加驻留秒数，并在触发特定节点时解锁成就（例如 novice / hardcore / collector 等 ID），数据持久化保存在 `localStorage` 中。

### 5. 收藏与最近游玩 (Favorites & Recent Games)
* **功能**：支持收藏常玩的游戏，并按最近启动顺序快速返回最多 6 款游戏。推荐游戏首次启动后移除新游戏标记。
* **实现**：使用独立的 `localStorage` 数据键持久化收藏与最近游玩 ID；筛选逻辑可与分类和全文搜索组合使用。当前浏览记录单独保存视图、搜索词、分类与滚动偏移，从游戏返回或刷新时恢复。

### 6. 游戏目录自检 (Catalog Validation)
* **功能**：在开发及构建阶段检查重复 ID、缺失标题、非法难度、颜色与链接。
* **实现**：Vite 启动和构建时均载入游戏目录，检查 ID、三语玩法提示、难度、颜色和 HTTP(S) 地址。检查失败会中断构建。
* **入口可用性**：使用 Node.js 24 执行 `npm run check:links`，检查可玩游戏的线上地址能否返回 HTML。目录更新时 GitHub Actions 单独执行此检查，外部站点短暂离线不会阻塞大厅部署。

### 7. 更新推荐游戏

在 [游戏目录](src/data/games.ts) 中维护三语文案、正式地址、开发地址、主题色与 `art`。旧插画使用 4 × 4 图集中的编号（0–15）。新增独立插画放入 `public/art/`，使用 `{ emblem, scene }` 指定徽章和场景的站内路径。

至多一款游戏设置 `featured: true`。桌面三列布局的最后一行有两项时，推荐卡片在首行占两列。搜索、分类、收藏、最近、详情和小屏布局保持常规尺寸。

---

## 🛠️ 技术栈 / Technology Stack

* **前端核心**：React 19, TypeScript
* **构建工具**：Vite 6
* **样式方案**：Vanilla CSS 3
* **图标资源**：Lucide React
* **部署发布**：GitHub Actions & GitHub Pages

---

## ⚙️ 本地快速开始 / Setup & Development

### 1. 安装依赖
```bash
npm install
```

### 2. 运行本地开发服务器
```bash
npm run dev
```
启动后可在浏览器中访问 `http://localhost:3000`。如需同时本地调试扫雷，可在扫雷项目中运行 `npm start -- --port 3002`，与门户的默认扫雷入口对应。

### 3. 构建生产包
```bash
npm run build
```
编译产物将输出至 `dist` 目录。

推送到 `main` 后，GitHub Actions 在远程 macOS 上构建站点，用原生 Safari 检查游戏入口、搜索、收藏和主题切换。检查通过后，同一份构建产物会发布到 GitHub Pages。
