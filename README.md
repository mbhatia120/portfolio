# Mohit Bhatia — Personal Website & Blog

Personal portfolio and writing site built with Next.js (App Router, static export), Tailwind CSS, and MDX.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm run build
```

The production static build outputs to `out/`.

## Authoring Content

- **Blog posts:** Add `.mdx` files under `content/blog/` with YAML frontmatter (`title`, `slug`, `date`, `excerpt`, `tags`, `published`).
- **Projects:** Update `data/projects.ts`.
- **Profile & links:** Update `data/site.ts`.
