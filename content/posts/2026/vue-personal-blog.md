---
title: "从一张壁纸开始：用 Vue 搭建个人博客"
description: "从全屏封面、内容模型到 GitHub Pages 自动部署，记录这个个人博客的设计思路与实现路径。"
date: "2026-11-28"
category: "网站开发"
tags: ["Vue", "TypeScript", "GitHub Pages"]
cover: "/images/cover-forest.jpg"
featured: true
---

## 为什么不用现成主题

现成博客主题可以解决大部分通用需求，但也同时限定了页面结构和视觉表达。这个网站希望访客先看到一张完整的个人封面，再主动进入文章与笔记区域，因此选择了 Vue 3 定制开发。

定制的重点不是堆积动画，而是让三个空间各自清晰：封面负责表达个人气质，文章负责完整叙述，笔记负责保留学习过程。

## 内容与界面分离

文章保存在 `content/posts`，笔记保存在 `content/notes`。每篇内容使用 Frontmatter 描述元数据：

```yaml
---
title: "文章标题"
description: "一句话摘要"
date: "2026-11-28"
category: "网站开发"
tags: ["Vue", "Vite"]
featured: false
---
```

构建时自动扫描这些文件，生成列表、标签、详情页和 RSS。新增内容不需要修改路由，也不需要手动维护首页列表。

## 静态生成与全文搜索

ViteSSG 在构建阶段为每个页面生成独立 HTML。访客打开页面时可以直接看到内容，搜索引擎也更容易理解网站结构。随后由 Pagefind 对构建结果建立索引，因此搜索不需要数据库或服务器。

```bash
npm run build
```

一条命令会依次完成类型检查、静态页面生成、RSS 与站点地图生成、全文索引构建。

## 自动部署

网站使用 GitHub Actions 发布到 GitHub Pages。推送到 `main` 分支后，工作流自动安装依赖、构建静态文件并上传部署产物。

这让日常更新回到最简单的动作：写文章、提交、推送。剩下的重复工作交给自动化流程。
