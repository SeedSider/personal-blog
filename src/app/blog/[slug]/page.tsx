import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPostBySlug, getAllPosts, markdownToHtml } from "@/lib/markdown";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await markdownToHtml(post.content);

  return (
    <article>
      <Link href="/blog" className="text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 text-sm mb-4 inline-block">
        ← Back to blog
      </Link>
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <time className="text-stone-500 dark:text-stone-400">{post.date}</time>
          {post.categories.length > 0 && (
            <span className="text-stone-400 dark:text-stone-500">·</span>
          )}
          {post.categories.map((cat) => (
            <span
              key={cat}
              className="px-2 py-0.5 rounded bg-stone-200 dark:bg-teal-500 text-stone-600 dark:text-stone-300 font-semibold"
            >
              {cat}
            </span>
          ))}
        </div>
      </header>
      {post.thumbnail && (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 bg-stone-200 dark:bg-stone-800">
          <Image
            src={post.thumbnail}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="(max-width: 672px) 100vw, 672px"
          />
        </div>
      )}
      <div
        className="prose prose-stone dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-stone-700 prose-a:underline hover:prose-a:text-stone-900 dark:prose-a:text-stone-300 dark:hover:prose-a:text-stone-100"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  );
}
