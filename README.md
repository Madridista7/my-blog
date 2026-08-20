# my-blog

现代、极简、开箱即用的个人博客。基于 **Next.js (App Router) + TypeScript + Tailwind CSS**，内容由本地 Markdown/MDX 文件驱动，不依赖任何外部数据库，可直接部署到 Vercel。

## 功能

- **首页**：个人简介 + 文章列表（分页、日期、标签卡片）
- **文章页**：MDX 渲染、侧边栏 TOC（滚动高亮）、Shiki 代码高亮、一键复制、上一篇/下一篇
- **归档页**：标签筛选 + 全站搜索（标题 / 标签 / 正文）
- **全局**：浅色/深色模式一键切换（跟随系统 + 手动覆盖）、响应式布局
- **SEO**：自动生成 `sitemap.xml`、`rss.xml`、`robots.txt`，文章页含 canonical 与 OpenGraph

## 目录结构

```
my-blog/
├── app/
│   ├── layout.tsx            # 根布局（主题、字体、Metadata）
│   ├── page.tsx              # 首页（简介 + 文章列表 + 分页）
│   ├── globals.css           # 全局样式（含代码块双主题配色）
│   ├── posts/
│   │   ├── page.tsx          # 归档页（标签筛选 + 搜索）
│   │   └── [slug]/page.tsx   # 文章页（MDX + TOC + 代码高亮）
│   ├── sitemap.ts            # sitemap.xml
│   ├── robots.ts             # robots.txt
│   ├── rss.xml/route.ts      # rss.xml
│   ├── icon.svg              # 站点图标
│   └── not-found.tsx         # 404
├── components/               # Header / Footer / PostCard / Pagination /
│                             # ThemeToggle / TOC / CodeBlock / MDXComponents / PostSearch
├── lib/                      # posts.ts（读文章）/ toc.ts / site.ts（站点配置）/ utils.ts
├── content/posts/            # 你的文章（.mdx，文件名即 slug）
├── public/                   # 静态资源（可选）
├── package.json
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## 本地运行

要求 Node.js ≥ 18.18。

```bash
npm install
npm run dev      # 开发模式 → http://localhost:3000
npm run build    # 生产构建
npm start        # 运行生产版本
```

## 部署到 Vercel

1. 把项目推送到 GitHub
2. 在 [vercel.com](https://vercel.com) 导入仓库（自动识别 Next.js，构建命令默认 `npm run build`）
3. 建议设置环境变量 `NEXT_PUBLIC_SITE_URL = https://你的域名`（用于 sitemap / RSS 的绝对链接）
4. 之后每次 push 自动部署

## 自定义

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名 / 作者 / 简介 / 链接 | `lib/site.ts` |
| 写新文章 | 在 `content/posts/` 新建 `.mdx`（frontmatter 支持 `title` / `description` / `date` / `tags`） |
| 每页文章数 | `app/page.tsx` 中的 `PAGE_SIZE` |
| 配色 / 圆角 / 间距 | `tailwind.config.ts` 与 `app/globals.css` |
| MDX 组件覆盖 | `components/MDXComponents.tsx` |
