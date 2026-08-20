/**
 * 站点全局配置 —— 按需修改这里的个人信息。
 * 部署到 Vercel 时建议设置环境变量 NEXT_PUBLIC_SITE_URL（用于 sitemap / RSS 的绝对链接）。
 */
const defaultUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: "我的博客",
  author: "你的名字",
  description: "记录技术、生活与思考的个人博客。",
  url: defaultUrl,
  github: "https://github.com/your-name",
  email: "you@example.com",
};
