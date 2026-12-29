# Spirit in Health

Website for training, books and reflections on spiritual care.

Built with [Astro](https://astro.build) as a static site: fast, cheap to
host (Netlify, Vercel, Cloudflare Pages or GitHub Pages all work for free)
and easy to add content to.

## Getting started

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the static site to dist/
```

## Where things live

| Path                         | What it is                                       |
|------------------------------|--------------------------------------------------|
| `src/data/site.ts`           | Site name, tagline, nav links, contact details   |
| `src/styles/global.css`      | Brand tokens (colours, fonts, spacing) and base styles |
| `src/layouts/BaseLayout.astro` | Page shell: head, header, footer               |
| `src/components/`            | Header (responsive nav), Footer, Logo, PageIntro |
| `src/pages/`                 | One file per page; `index.astro` is the homepage |
| `docs/BRAND.md`              | Draft brand guide                                |

## Placeholder content

Anything in `[square brackets]` and anything marked "Coming soon" is waiting
on content from the slides.


## The course

Course units are MDX files in `src/content/course/module-N/unit-N.mdx`. Each starts with frontmatter (title, summary, intro, objectives, video count). The body uses the components in `src/components/course/`: `Video`, `Gate`, `Topic`, `Voices`, `Reflect`, `PullQuote`, `Reference`, `Book`, `Summary`, `Quiz` and `Crisp`. To add a unit, copy an existing file and change the numbers. Module titles are in `src/data/course.ts`.

- Put `<Gate />` after the first section. Everything below it stays hidden until the visitor registers. For now registration is stored only in the browser and isn't sent anywhere.
- Inside MDX, use relative links (e.g. `../unit-2/`) so the site also works under a sub-path.
- Set `PUBLIC_NOINDEX=1` when building a preview to stop search engines indexing it.
- `docs/CONTENT-NOTES.md` lists the edits made to Steve's text, for him to review.
