# Design system: theredflyingdragon.com

Read this before any visual change. The tokens themselves live in `app/globals.css` (`@theme`); this file records the decisions so they stay the same from one session to the next.

## Direction
Quiet luxury tea house at night: warm black ground, cream type, brass accents, one cinnabar seal. Restrained at rest, slow and warm on interaction. Nothing loud, nothing bouncy.

## Color (use the tokens, never raw hex in components)
- Ground: `stage` #14100d (page), `ink` #1f1813 (panels), `crimson` #4a0f0e (shadows and glows only)
- Text: `cream` (body), `stone` (secondary)
- Accents: `gold` (primary actions), `jade` (links and **focus**), `seal` (the 紅飛龍 chop only, never text)
- `.paper` re-points the tokens for light cards; utilities keep working inside it.

## Type
- Display: Fraunces (`font-display`, SOFT 50), headings only
- Body: Inter (`font-sans`)
- Mono: IBM Plex Mono via `.label`: small uppercase facts, never paragraphs

## Shape and spacing
- Radius: `rounded-full` for buttons and pills, `rounded-xl` for fields, `rounded-2xl` for cards, `rounded-sm` for small chips
- Page gutter `px-6`; section rhythm `py-20` / `py-28`; content widths `max-w-6xl` (sections), `max-w-2xl` (prose)
- Gaps from the 4px scale: 2, 3, 4, 6, 8, 12, 16

## Controls
- Buttons: `.btn-lux` (brass line) and `.btn-lux-quiet` (stone line). Min height 44px.
- Text links: `.link-lux` (a hairline that draws in)
- Focus: always visible. Buttons and links get a gold outline; fields get a jade ring.

## Motion
- Easing `--ease-lux` cubic-bezier(0.22, 1, 0.36, 1); hover 400ms; press 200ms
- Animate only `transform` and `opacity` (never width, height or `transition-all`)
- Scroll reveals: `components/motion` (GSAP); fade and 24px rise, once
- `prefers-reduced-motion` turns all movement off (globals.css)
- Hover is a bonus, never the only way to see something (touch screens)
