import { ArrowUpRight, CheckCircle2, FolderGit2 } from 'lucide-react';
import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';
import { SpotlightCard } from '@/components/SpotlightCard';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Software engineering projects and open-source repositories by Mohit Bhatia.',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="animate-fade-up mb-10 space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Projects
        </h1>
        <p className="text-base text-muted-foreground sm:text-lg">
          Selected systems and open-source software I&apos;ve built.
        </p>
      </div>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 100}>
            <SpotlightCard>
              <article className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-semibold text-card-foreground sm:text-2xl">
                    {project.title}
                  </h2>
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Source code</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <p className="mt-4 leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {project.highlights.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-border/70 pt-4">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-12 rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center">
          <p className="text-sm text-muted-foreground">
            More experiments and repositories are available on{' '}
            <a
              href="https://github.com/mbhatia120"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
            >
              GitHub (@mbhatia120)
            </a>
            .
          </p>
        </div>
      </Reveal>
    </main>
  );
}
