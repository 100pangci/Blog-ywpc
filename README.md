# Ywpc's Blog

<a name="project-top"></a>

<p align="center"><img src=".github/readme-banner.svg" width="100%" alt="Journal / VitePress — Notes from the workbench"></p>

<p align="center"><a href="#guide-1">本地开发</a> &nbsp; · &nbsp; <a href="#guide-2">发布文章</a> &nbsp; · &nbsp; <a href="#guide-3">构建</a></p>

基于 [VitePress](https://vitepress.dev) 构建的个人博客，部署在 GitHub Pages。

<a name="guide-1"></a>

## 本地开发

使用 Node.js 24 和 Git，在仓库根目录安装锁文件中的依赖。构建会读取 Git 历史来生成更新时间。

```bash
npm ci
npm run docs:dev
```

浏览器打开 http://localhost:5173/Blog-ywpc/ 查看效果。

<a name="guide-2"></a>

## 发布文章

### 技术博客

在 `docs/zh/posts/` 下新建 `.md` 文件（英文用 `docs/en/posts/`，日文用 `docs/ja/posts/`，slug 保持一致），按以下格式编写：

```md
---
blogPost: true        # 显式开启文章布局
title: 文章标题        # 页面标题和列表显示（必须）
date: 2026-07-09      # 发布日期，用于排序
author: 100pangci     # 作者名（可写 GitHub 用户名）
tags: [Vue, VitePress]  # 标签，列表页可筛选
description: 文章摘要   # 可选，不填则自动截取正文首段
cover: /images/xxx.png # 可选，封面图
---

你的 Markdown 内容...
```

> **注意**：标题由 frontmatter 的 `title` 自动渲染为 `<h1>`，正文中**不要重复写 `# 标题`**，否则会出现两个标题。

**文章自动获得：**
- 面包屑导航（技术博客 / 文章标题）
- 作者、发布日期、阅读时间（自动计算）
- 标签胶囊
- 上下篇导航（按日期排序）
- Giscus 评论（可关闭）

### 生活随笔

在 `docs/zh/life/` 下新建 `.md` 文件（英/日同理）：

```md
---
blogPost: true
title: 随笔标题
description: 简要描述
date: 2026-07-09
author: 100pangci
tags: [生活, 旅行]
---

你的内容...
```

> 生活随笔不会出现在 `/posts/` 技术博客列表中，仅在 `/life/` 下展示。

### Frontmatter 字段说明

| 字段 | 适用 | 说明 |
|------|------|------|
| `blogPost` | 博客和随笔 | 设置为 `true` 可显示文章头部和上下篇导航。非空的 `tags` 也会开启这两项 |
| `title` | 全部 | 页面标题，同时也作为列表显示的标题 |
| `date` | 全部 | `YYYY-MM-DD` 格式，按此降序排列 |
| `tags` | 全部 | 数组 `[标签1, 标签2]`，列表页可筛选 |
| `author` | 博客和随笔 | 文章头部显示的作者名（纯文本） |
| `description` | 全部 | 列表页显示的摘要，不填则自动截取正文 |
| `cover` | 博客和随笔 | 封面图 URL 或 `/images/xxx.png` |
| `comment` | 全部 | `false` 时关闭该页 Giscus 评论 |
| `aside` | 全部 | `false` 时隐藏右侧大纲栏 |
| `published` | 博客和随笔 | `false` 时从博客和随笔列表中排除，页面仍可通过 URL 访问 |

### Markdown 功能

该博客支持标准 Markdown 语法及以下扩展：

**任务列表：**
```md
- [x] 已完成的事项
- [ ] 待办的事项
```

**代码块（语法高亮）：**
````md
```js
console.log('Hello World')
```
````

**表格：**
```md
| 名称 | 说明 |
|------|------|
| Foo  | Bar  |
```

**提示框：**
```md
::: tip 提示
这是一条提示信息
:::

::: warning 注意
这是一条警告
:::

::: danger 危险
这是危险提醒
:::
```

**图片引用：**

将图片放入 `docs/public/images/`，在文章中引用：

```md
![描述](/images/your-image.png)
```

### 关闭评论

在 frontmatter 中添加 `comment: false` 即可关闭单篇文章的 Giscus 评论：

```md
---
title: 某篇文章
comment: false
---
```

### 预览文章

```bash
npm run docs:dev
```

浏览器打开 `http://localhost:5173/Blog-ywpc/`，修改 Markdown 后页面会自动热更新。

<a name="guide-3"></a>

## 构建

```bash
npm run docs:build
node --test tests/projects.test.mjs
npm run docs:preview
```

作品集测试直接读取 `docs/.vitepress/dist`，请在改动后重新构建再运行。Pages 工作流执行安装、构建和部署，作品集测试需单独运行。

## 部署

### 1. GitHub Pages 设置

在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。

推送代码到 `main` 分支后，CI 会自动构建并部署。

### 2. 配置 Giscus 评论

1. 访问 [giscus.app](https://giscus.app) 获取配置
2. 修改 `docs/.vitepress/theme/components/GiscusComment.vue` 中的默认值：
   - `repo`：已配置为 `100pangci/Blog-ywpc`
   - `repoId`：已配置
   - `categoryId`：已配置
3. 主题颜色配置见 `docs/.vitepress/theme/config/giscusTheme.ts`
4. 单篇文章关闭评论：在 frontmatter 中设置 `comment: false`

### 3. 配置自部署页面计数器

页面计数器默认回退到公共不蒜子服务；想改用自部署的 Cloudflare Worker：

1. 安装 [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)（`npm i -g wrangler`）
2. 登录 Cloudflare：`wrangler login`
3. 创建 KV Namespace：`wrangler kv namespace create "BLOG_COUNTER"`
4. 把输出的 namespace ID 填进 `docs/wrangler.toml`（模板已就位，替换 `REPLACE_WITH_YOUR_KV_NAMESPACE_ID`）
5. 部署：`cd docs && wrangler deploy`
6. 把 worker 地址填进 `docs/.vitepress/config.mts` 的 `themeConfig.counterEndpoint`，例如：

```ts
themeConfig: {
  counterEndpoint: 'https://blog-counter.xxx.workers.dev/counter',
  // ...
}
```

> Worker 返回 JSON，也兼容 `?jsonpCallback=`；请求失败时会自动回退到不蒜子，无有效数据时隐藏统计，避免展示零值占位。

## 维护作品集

[projects.ts](docs/.vitepress/theme/projects.ts) 保存经确认的公开仓库清单，首页精选取前三项。作品页和站内搜索共用仓库名、分类、技术栈和中英日简介。作品页可以按来源、Fork、归档状态和关键词组合筛选。新增公开仓库时手动加入，构建和浏览时都不会自动拉取账号下的新仓库。

关于页保留手写项目履历。三语 `about.md` 的 GitHub 项目部分已经直接链接的仓库，在清单中设置 `inBiography: true`。其余项目由 `<ProjectLinks />` 按类别补入可展开的附录。过去的项目即使没有公开链接，也可以在履历中保留文字记录。

截图是可选的。把原图放在 `docs/public/images/projects/`，填写文件名和三语图注。竖屏截图设置 `portrait: true`。图片随站点构建，访客无需访问 GitHub 图片服务就能查看项目截图。

构建完成后，使用 Node.js 24 运行 `node --test tests/projects.test.mjs`，核对三语项目链接、关于页履历、锚点、精选项目与图片资源。清单或仓库状态变更后，同步更新测试中的预期数量。

当前截图来自 [Chromorph](https://github.com/100pangci/Chromorph/blob/b2fad77ac4450f6a67e5fee8c15a785b431601c8/artifacts/g7-extensions-overflow-menu.png)、[TeleVault](https://github.com/100pangci/TeleVault/blob/4a139a9502969162da733a555187ce4bf1142cb1/docs/webui/daily-overview-light.webp)、[Noxfold-Sync](https://github.com/100pangci/Noxfold-Sync/blob/598cfa77f0aac8e3e6cb4afff5f3f07cda065508/docs/screenshots/noxfold-showcase-status.jpg)、[PaperVaultQR](https://github.com/100pangci/PaperVaultQR/blob/5944949756f03bf0b73bca66b0cfee552bfdd049/Picture/PaperVaultQR_zh_cn.png) 的公开仓库。TeleVault 截图使用演示数据。

## 主题架构

在 VitePress 默认主题上扩展布局插槽和组件：

```
docs/.vitepress/
├── config.mts               # 唯一配置（locales / SEO-OG / sitemap / vite 插件）
├── plugins/
│   └── blog-meta.mts        # 构建期解析文章元数据（virtual:blog-meta）
├── types/                   # 虚拟模块 / themeConfig 的类型声明
└── theme/
    ├── index.ts             # 入口，注册 doc-before / doc-after 插槽
    ├── projects.ts          # 三语作品集和截图元数据
    ├── style/
    │   ├── index.css            # 桶文件，导入以下所有 CSS
    │   ├── light.css            # 浅色主题 CSS 变量
    │   ├── dark.css             # 深色主题 CSS 变量
    │   ├── variables.css        # 全局 :root 自定义属性
    │   ├── base.css             # 基础/重置/滚动条/毛玻璃/内容区
    │   ├── nav-screen.css       # 移动端导航屏 + 语言选择器
    │   ├── hero.css             # 主页 Hero 区
    │   ├── features.css         # 首页精选、作品卡片和分类筛选
    │   ├── buttons.css          # 按钮
    │   ├── doc.css              # 排版/自定义块/图片/表格/代码块
    │   ├── sidebar.css          # 侧边栏
    │   ├── footer.css           # 页脚 + Busuanzi 计数器
    │   ├── back-to-top.css      # 回到顶部按钮
    │   ├── blog-list.css        # 博客列表页（搜索/标签/分页）
    │   ├── blog-post.css        # 文章元信息/标签/上下篇导航
    │   ├── loading-bar.css      # 加载进度条
    │   ├── lightbox.css         # 灯箱画廊
    │   ├── giscus.css           # Giscus 评论
    │   └── mobile.css           # 移动端适配 + 行内大纲
    ├── config/
    │   └── giscusTheme.ts       # Giscus 评论 light/dark CSS 配置
    ├── components/
    │   ├── BlogPostMeta.vue     # 文章头部（面包屑 / 标题 / 描述 / 作者 / 日期 / 标签 / 封面）
    │   ├── BlogPostNav.vue      # 上下篇导航
    │   ├── BlogList.vue         # 博客列表页（搜索 + 标签筛选 + 分页）
    │   ├── Busuanzi.vue         # 页面计数器（Worker / 不蒜子可切换）
    │   ├── GiscusComment.vue    # Giscus 评论
    │   ├── BackToTop.vue        # 回到顶部按钮
    │   ├── FloatingToc.vue      # 浮动目录
    │   └── LoadingBar.vue       # 页面切换加载进度条
    └── composables/
        ├── useContent.ts        # 读取 BLOG_META（构建期解析结果）的薄封装
        ├── usePosts.ts          # useContent('posts') 包装
        ├── useLifePosts.ts      # useContent('life') 包装
        └── useI18n.ts           # 多语言文案
```

> 文章元数据（标题/日期/标签/简介/阅读时间）在构建期由 `plugins/blog-meta.mts` 解析，
> 客户端只拿到轻量 JSON，不再打包 Markdown 原文。

**文章详情页渲染流程：**

1. `theme/index.ts` 在 `doc-before` 插槽中检查 `blogPost` 或非空的 `tags`
2. 匹配到时渲染 `BlogPostMeta`（面包屑、标题、标签等）—— SSR 直接输出静态 HTML
3. `doc-after` 按相同条件插入 `BlogPostNav`。评论独立判断，`comment: false` 可关闭 Giscus

## 功能

- 站内全文搜索
- 暗色模式（跟随系统）
- Giscus 评论系统
- 页面计数器（自部署 Worker，可回退不蒜子）
- RSS 订阅 (`/Blog-ywpc/feed.xml`)
- Sitemap 自动生成 + `robots.txt`
- 每页 Open Graph / canonical 标签
- 三语作品集、分类筛选、截图灯箱和项目搜索
- Markdown 任务列表 (`- [ ]`)
- 浮动目录（文章页自动生成，随滚动高亮当前位置）
- 回到顶部按钮（右下角浮动）
- 页面切换加载进度条（顶部进度指示器）
- 列表页分页（每页 5/10/20 篇可切换）
- 列表页按标签筛选
- 列表页搜索（匹配标题、描述和标签）

---

<p align="center"><a href="https://github.com/100pangci">100pangci</a> &nbsp; · &nbsp; <a href="#project-top">↑ Blog-ywpc</a></p>
