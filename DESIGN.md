# Design brief (UX step 2, 2026-11-30)

1. **Who and where:** one adult studying for a certification exam, reading on a phone in bed or on the couch, listening in the car or at the gym, and sitting at a laptop for quizzes. Long sessions, often at night.
2. **Feeling:** a quiet reading room. Warm paper, generous margins, nothing asking for attention but the page. At night it becomes a cinema for listening: deep warm near black, cream type, the screen dim enough to keep the room dark.
3. **Clichés to avoid:** Inter on grey, blue SaaS dashboards, cards inside cards, a border around everything, gradient buttons, emoji as decoration, monospace pretending to be "technical", grey on grey dark mode.
4. **What is ownable:** the book. Newsreader set like a novel, and one kingfisher blue (the halcyon is a kingfisher) that only ever means "now" or "you": where you are in the chapter, the button that moves you on, how far you've come, the word being read aloud.

Type: Newsreader for the story and headings, Source Sans 3 for everything around it, JetBrains Mono only for numbers and labels of two words or fewer. All three self hosted under the OFL (`fonts/`). Six steps (`--fs-meta`, `--fs-ui`, `--fs-read`, `--fs-lead`, `--fs-title`, `--fs-display`): 16, 17, 19, 21, 25, 32 px on a phone and 14, 16, 20, 22, 28, 40 px on a desktop (861 px and up). Nothing renders under 16 px on a phone or 14 px on a desktop; `tests/type_floor.spec.mjs` holds the line.

Color: OKLCH tokens in `css/tokens.css`, light by default with a tested dark set, every text pair 4.5:1 or better (axe and the contrast specs check). One accent hue; good, partial and wrong are the only other colors in the interface. Story objects (ID cards, badges, props, figures) keep their own palettes in both themes, named in the same file.

Space and shape: a 4 px scale (`--s-1` to `--s-14`), three radii (`--r-sm` 6, `--r-md` 12, `--r-pill`), and a border only where a thing is a separate object you can tap or pick up (an option, a field, a book, a document in the story). Quiet groups are a soft well, not a box. Motion is small and stops for `prefers-reduced-motion`.
