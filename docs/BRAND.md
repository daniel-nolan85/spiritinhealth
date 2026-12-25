# Spirit in Health: brand guide (draft)

A starting point, to refine with Dad once the slides arrive.

## Feeling
Calm, warm, dignified and quietly hopeful. The site should feel like a
chapel at dusk or a well-kept garden: unhurried and gentle, but never gloomy
or overly religious. Generous whitespace, soft colour, a classic serif for
headings and large, readable body text (many visitors will be older or
reading on a phone).

## Signature elements
- **The flame-leaf mark.** A candle flame that is also a leaf: light in
  darkness, and growth. Used in the logo and favicon.
- **The arch.** A chapel window or doorway, a threshold. Used to frame
  photos and illustrations.
- **Fine gold rules.** Thin gold lines before section labels and around framed
  images, used sparingly.

## Colour
| Token        | Hex       | Use                                         |
|--------------|-----------|---------------------------------------------|
| `--forest`   | `#2F4236` | Primary. Headings, dark bands, logo, footer |
| `--sage`     | `#5E7361` | Supporting labels and secondary text        |
| `--sage-soft`| `#DFE5DC` | Tinted panels and icon backgrounds          |
| `--cream`    | `#F7F3EC` | Page background                             |
| `--linen`    | `#EFE8DC` | Alternate section background                |
| `--clay`     | `#9E5338` | Accent. Buttons, links, emphasis            |
| `--gold`     | `#C9A45C` | Fine detail only, never for text on cream   |
| `--ink`      | `#2B2A28` | Body text                                   |

Clay is darkened so white button text and clay links on cream meet WCAG AA
contrast.

## Type
- **Headings:** [Newsreader](https://fonts.google.com/specimen/Newsreader), a
  warm, literary serif with optical sizing. Italic for gentle emphasis.
- **Body and interface:** [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3),
  a clear, humanist sans. Body text starts around 17–19px.

Both are self-hosted through Fontsource, so no requests go to Google.

All tokens live at the top of `src/styles/global.css`.
