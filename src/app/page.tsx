import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome to My Blog</h1>
      <p className="text-stone-600 dark:text-stone-400 mb-8">
        A simple blog built with Next.js and Markdown. No CMS, just files.
      </p>
      <Link
        href="/blog"
        className="inline-block px-4 py-2 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded hover:bg-stone-700 dark:hover:bg-stone-200 transition-colors"
      >
        View all posts
      </Link>
    </div>
  );
}
