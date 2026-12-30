# Asset provenance

## Portraits

- `assets/joe-original.jpg`: the original photograph supplied by Joe in this chat.
- `assets/joe-studio.png`: AI-created studio likeness portrait, based on that photograph, generated with the built-in image tool at Joe's request.
- `assets/joe-desk.png`: AI-created desk portrait, based on that photograph, generated with the built-in image tool at Joe's request. The website labels it as an AI-generated portrait study.

Studio prompt: preserve Joe's recognisable face, skin tone, curly hair, glasses, moustache and beard; a relaxed standing editorial studio portrait in a dark navy knit shirt and black trousers, soft natural light, hands together at the waist, transparent background, no logos or claims of employment.

Desk prompt: preserve the same identity; a candid three-quarter portrait at an unbranded laptop in a minimal neutral study, dark navy overshirt, notebook and glass of water, daylight, no identifiable company, location, certificates or professional claims.

## Project imagery

- `assets/nyc-tlc-queue-health.png`: original Power BI Queue health screenshot from https://github.com/Joepikka/nyc-tlc-backlog/blob/main/report/previews/queue-health.png.
- `assets/intentdesk.jpg`: actual project screenshot from https://github.com/Joepikka/intentdesk/blob/main/docs/assets/pilot-assisted.jpg.
- `assets/cooksmart.png`: live screenshot of https://cook-smart-omega.vercel.app/ captured on 18 October 2026. The underlying food photograph is attributed within the original site to Hugo Aitken / Unsplash.
- `assets/dental.png`: live screenshot of https://dental-nine-eta.vercel.app/ captured on 18 October 2026.
- `assets/lillys-pos.png`: Joe's actual local-demo screenshot from the Lilly's POS Featured item on his LinkedIn profile. No broken-live-demo screenshot is presented as a functioning application.

## Font and design reference

DM Sans is self-hosted from the Google Fonts repository under the SIL Open Font License; see `assets/FONT-LICENSE.txt`.

The user selected https://dennissnellenberg.com/ as the visual and interaction reference. This implementation uses freshly written HTML/CSS/JS and Joe's own content rather than shipping the reference site's photographs, project assets, commercial font or analytics.

## Optimized images and walkthroughs (18 October 2026)

The WebP versions of the existing portraits and project screenshots are deterministic compressions of the originals above. Transparency is preserved in the studio portrait; 480px variants support mobile loading. Original files remain in this source package for editing.

- assets/lillys-pos.webp: actual restored guest landing capture from https://lillys-pos.vercel.app/, 1440×900, captured 18 October 2026.
- assets/intentdesk-walkthrough.mp4: 36-second silent screenshot walkthrough using the repository's docs/assets/pilot-assisted.jpg and pilot-handoff.jpg, plus a code-rendered chart of reports/Milestone_05.md. The screenshots are automated interface-verification evidence, not human performance measurements.
- assets/lillys-walkthrough.mp4: 36-second silent screenshot walkthrough using actual restored guest interface captures. No customer orders, payments or sign-ins were completed.
- Corresponding .vtt captions and .txt transcripts accompany both videos. All captions were authored for this portfolio from the verified project material.
- assets/joe-kanjirathingal-resume.pdf: updated 19 October 2026 with the final one-page data/AI resume, including Joe's confirmed phone number, training dates and technologies, LinkedIn project dates, and project evidence links. Published as the portfolio resume at Joe's request.

## GitHub catalogue expansion

- assets/laliga-cover.webp and laliga-cover-small.webp: generated football-modelling concept illustration; not a forecast screenshot or a league endorsement.
- assets/forex-cover.webp and forex-cover-small.webp: generated demo-research/guardrail concept; no prices, balances, returns or live account imagery.
- assets/meme-cover.webp and meme-cover-small.webp: original fictional mascot/research concept; no launched token or financial-performance claim.

Created with the built-in image generator at Joe’s request, using separate project-specific prompts. Exact prompts are saved beside every WebP in .webp.json provenance sidecars. Full images are1536×1024 and mobile variants640×427. Existing genuine application screenshots remain in use for the other projects.
## Workbench portraits and photos

- `joe-workbench-studio.webp` and its small variant show an AI-generated studio portrait derived from Joe's own rooftop and alpine reference photos.
- The About portrait uses `joe-original.webp` and its small variant, made from the original rooftop photograph supplied by Joe.
- `joe-alpine-lookout.webp`, `joe-rome-rooftop.webp`, and `joe-trevi-fountain.webp` are web-size copies of Joe's supplied photographs. The raw uploads and their metadata are not part of the site.
- The workbench models are original procedural geometry in `src/workbench-models.js`. They illustrate the project concepts. The case studies contain the measured results.
