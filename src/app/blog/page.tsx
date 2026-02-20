import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/markdown";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <ul className="space-y-8">
        {posts.map((post) => (
          <li key={post.slug} className="border-b border-stone-200 dark:border-stone-800 pb-8">
            <Link href={`/blog/${post.slug}`} className="group flex flex-col sm:flex-row gap-4 sm:gap-6">
              {post.thumbnail && (
                <div className="relative w-full sm:w-40 h-40 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-stone-200 dark:bg-stone-700">
                  <Image
                    src={post.thumbnail}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 160px"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
              <h2 className="text-xl font-semibold text-stone-900 group-hover:text-stone-600 dark:text-stone-100 dark:group-hover:text-stone-300 transition-colors">
                {post.title}
              </h2>
              <time className="text-sm text-stone-500 dark:text-stone-400">{post.date}</time>
              {post.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {post.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs px-2 py-1 rounded bg-stone-200 dark:bg-teal-500 text-stone-600 dark:text-stone-300 font-semibold"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
              {post.description && (
                <p className="mt-1 text-stone-600 dark:text-stone-400">{post.description}</p>
              )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
