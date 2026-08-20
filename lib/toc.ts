import GithubSlugger from "github-slugger";

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

/**
 * 从 MDX 源码中提取 h2 / h3 标题用于侧边栏目录。
 * 注意：为了与 rehype-slug 生成的 id 完全一致，
 * 需要按文档顺序对全部标题（含 h1）调用 slugger，再只保留 h2/h3。
 */
export function extractHeadings(source: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];

  for (const rawLine of source.split("\n")) {
    const line = rawLine.trim();
    const match = /^(#{1,6})\s+(.+)$/.exec(line);
    if (!match) continue;

    const level = match[1].length;
    const text = match[2]
      .replace(/`([^`]*)`/g, "$1") // 行内代码
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // 链接
      .replace(/[*_~]/g, "")
      .trim();

    const id = slugger.slug(text);
    if (level >= 2 && level <= 3) {
      items.push({ id, text, level });
    }
  }

  return items;
}
