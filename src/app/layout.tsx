import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Blog",
  description: "A markdown-powered blog built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
        <header className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
          <nav className="max-w-2xl mx-auto px-4 py-4">
            <a href="/" className="text-lg font-semibold text-stone-900 hover:text-stone-600 dark:text-stone-100 dark:hover:text-stone-300">
              My Blog
            </a>
            <a href="/blog" className="ml-6 text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100">
              Blog
            </a>
          </nav>
        </header>
        <main className="max-w-2xl mx-auto px-4 py-12">{children}</main>
      </body>
    </html>
  );
}
