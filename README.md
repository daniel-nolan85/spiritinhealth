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

## Design concepts (temporary)

Three directions are built for comparison, sharing the same layout and content:

| Concept            | URL                  | Feel                                               |
|--------------------|----------------------|----------------------------------------------------|
| A: Chapel at dusk  | `/`                  | Forest green, cream, clay; Newsreader; arch shape  |
| B: Morning light   | `/concepts/morning/` | Slate blue, mist, bronze; Cormorant Garamond; circle |
| C: Contemporary    | `/concepts/modern/`  | Navy, warm white, saffron; Fraunces + Inter; photo-led |

Each concept is a set of tokens in `src/styles/global.css` (`[data-theme=...]`).
Once a direction is chosen, keep its tokens as the defaults and delete the others,
the `src/pages/concepts/` folder and the unused font imports.
