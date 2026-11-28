import { ArrowRight, Briefcase, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { SocialLinks } from '@/components/SocialLinks';
import { projects } from '@/data/projects';
import { siteConfig } from '@/data/site';
import { getAllPosts } from '@/lib/blog';

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-border/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:gap-12 md:text-left">
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-border shadow-sm sm:h-44 sm:w-44">
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                width={176}
                height={176}
                priority
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col items-center md:items-start">
              <p className="mb-3 inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {siteConfig.shortTitle} · Goldman Sachs
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Hey, I&apos;m {siteConfig.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {siteConfig.headline}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Read my writing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  View projects
                </Link>
              </div>

              <SocialLinks className="mt-6 justify-center md:justify-start" size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education */}
      <section className="border-b border-border/60 bg-muted/30 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Background
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Engineering financial systems and studying technology at the intersection of society.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {siteConfig.experience.map((item) => {
              const Icon = item.type === 'work' ? Briefcase : GraduationCap;
              return (
                <article
                  key={`${item.organization}-${item.role}`}
                  className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-card-foreground">
                        {item.organization}
                      </h3>
                      <p className="text-sm font-medium text-primary">{item.role}</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="border-b border-border/60 py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Featured Project
                </h2>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  Selected engineering work and open-source repositories.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                All projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6">
              {featuredProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-card-foreground transition-colors group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="max-w-2xl leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary">
                      View on GitHub
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Writing */}
      {latestPosts.length > 0 && (
        <section className="border-b border-border/60 bg-muted/30 py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Latest Writing
                </h2>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  Reflections on life, philosophy, risk, and psychology.
                </p>
              </div>
              <Link
                href="/blog"
                className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                All posts
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <time dateTime={post.date}>{post.formattedDate}</time>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-card-foreground transition-colors group-hover:text-primary">
                      {post.title}
                    </h3>
                    {post.excerpt && (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Read more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section id="about" className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            About Me
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>{siteConfig.aboutParagraphs[0]}</p>
            <p>{siteConfig.aboutParagraphs[1]}</p>
            <p>
              Lately, I’ve been exploring fitness through Cult.fit and sharing life lessons with a philosophical lens on my{' '}
              <Link
                href="/blog"
                className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
              >
                blog
              </Link>
              .
            </p>
            <p>{siteConfig.aboutParagraphs[3]}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
