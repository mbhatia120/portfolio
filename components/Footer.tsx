import Link from 'next/link';
import { Rss } from 'lucide-react';
import { SocialLinks } from '@/components/SocialLinks';
import { siteConfig } from '@/data/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/50 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-medium text-foreground">{siteConfig.name}</p>
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/blog"
            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Blog
          </Link>
          <Link
            href="/projects"
            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Projects
          </Link>
          <a
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            <span>RSS</span>
          </a>
        </div>

        <SocialLinks primaryOnly size={18} />
      </div>
    </footer>
  );
}
