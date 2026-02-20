import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  title: string;
  date: string;
  description?: string;
  slug: string;
  categories: string[];
  thumbnail?: string;
}

export interface Post extends PostMeta {
  content: string;
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".md"));
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const rawDate = data.date;
  const dateStr = rawDate
    ? rawDate instanceof Date
      ? rawDate.toISOString().split("T")[0]
      : String(rawDate)
    : "";

  const rawCategories = data.categories;
  const categories: string[] = Array.isArray(rawCategories)
    ? rawCategories.map(String)
    : rawCategories
      ? [String(rawCategories)]
      : [];

  const thumbnail = data.thumbnail ? String(data.thumbnail) : undefined;

  return {
    slug,
    title: data.title || slug,
    date: dateStr,
    description: data.description,
    categories,
    thumbnail,
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getPostSlugs();
  return slugs
    .flatMap((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const post = getPostBySlug(slug);
      if (!post) return [];
      return [{ slug: post.slug, title: post.title, date: post.date, description: post.description, categories: post.categories, thumbnail: post.thumbnail }];
    })
    .sort((a, b) => (b.date > a.date ? 1 : -1));
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(markdown);
  return String(result);
}
