'use client';

import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { SpotlightCard } from '@/components/SpotlightCard';
import type { BlogPostMeta } from '@/lib/blog';
import { cn } from '@/lib/utils';

interface BlogListProps {
  posts: BlogPostMeta[];
  tags: string[];
}

export function BlogList({ posts, tags }: BlogListProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag =
        selectedTag === 'All' || post.tags.includes(selectedTag);
      const matchesQuery =
        !normalizedQuery ||
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.excerpt.toLowerCase().includes(normalizedQuery) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));
      return matchesTag && matchesQuery;
    });
  }, [posts, selectedTag, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter posts by topic">
          {['All', ...tags].map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                aria-pressed={active}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search posts..."
            aria-label="Search blog posts"
            className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-base font-medium text-foreground">No posts found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing the search query or selecting another topic.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredPosts.map((post, index) => (
            <SpotlightCard key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                style={{ animationDelay: `${Math.min(index * 70, 350)}ms` }}
                className="animate-fade-up group block p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <article className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <time dateTime={post.date} className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.formattedDate}
                    </time>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-primary sm:text-2xl">
                    {post.title}
                  </h2>

                  {post.excerpt && (
                    <p className="leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-0.5">
                      Read essay
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
}
