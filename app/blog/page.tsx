import { Rss } from 'lucide-react';
import type { Metadata } from 'next';
import { BlogList } from '@/components/BlogList';
import { getAllPosts, type BlogPostMeta } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Essays and personal reflections by Mohit Bhatia on philosophy, risk, psychology, and life.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const postMetas: BlogPostMeta[] = posts.map(({ content: _content, ...meta }) => {
    void _content;
    return meta;
  });

  const tags = Array.from(
    new Set(postMetas.flatMap((post) => post.tags))
  ).sort();

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="animate-fade-up mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Blog
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Personal essays and notes on life, systems, psychology, and philosophy.
          </p>
        </div>

        <a
          href="/rss.xml"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Rss className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>RSS Feed</span>
        </a>
      </div>

      <BlogList posts={postMetas} tags={tags} />
    </main>
  );
}
