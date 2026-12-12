# Sathwik Manikyam

A single-page portfolio for a Java Full Stack Developer in Kakinada. The source of professional content is the supplied résumé. Sathwik confirmed the display name. The downloadable PDF is the original.

## Run locally

Use Node.js 22.13 or later and npm. From this directory run:

```sh
npm install
npm run dev
```

Open http://localhost:3000. For a production build run `npm run lint` and `npm run build`. Deploy the contents of `out/` to a static host. To preview the production export locally, run `npx serve out`.

## Sections

| Section | Content and interaction |
| --- | --- |
| Hero | A locally hosted, two-format introduction with automatic muted fallback, a sound toggle and visibility-based pause. |
| About | Résumé summary, reversible developer ID, portrait and quick facts. Focus the ID and press Enter or Space to flip it. |
| Skills | A filterable periodic table. Hover, focus or tap a tile to inspect its mark, family and associated projects. |
| Work | Two project panels with illustrative interfaces and the original live demo URLs. |
| Certifications | Four linked credentials with keyboard and pointer highlighting. |
| Experience | Education and internships in reverse chronological order, including internship certificate links. |
| Contact | Email, clipboard action, phone and profile links. |

Update `src/lib/data.ts` to change professional details. The résumé provides no ranked achievements or problem-solving counts, so the section and corresponding navigation item are omitted. Its project links point to live demos. Illustrations in those panels are built with markup and CSS.

## Hero media

Install FFmpeg with H.264, AAC, VP9 and Opus encoders. Install Python 3, NumPy and Pillow, then run from the project root:

```sh
python -m pip install numpy pillow
python scripts/build-hero-assets.py path/to/intro.mp4 --photo path/to/portrait.jpeg
```

Use `--ffmpeg PATH` for a nonstandard executable and `--crop W:H:X:Y` to override subject detection. The supplied 1920 × 1080 source used a centered 864 × 1080 crop. The output is a 768 × 960 video at 24 fps. The half-second picture and audio overlaps yield a 9.5-second loop. The script writes MP4, WebM, poster, portrait and social image assets. Update the timed English captions in `public/hero/intro.en.vtt` if replacing the introduction.

## Credits and licenses

The portrait, introduction and résumé were supplied by Sathwik. Inter Tight, Instrument Serif and JetBrains Mono are self-hosted from Fontsource under the SIL Open Font License 1.1. License notices accompany the font files in `src/fonts/`.

Brand marks are local SVGs from Devicon 2.18.0 (MIT) and Simple Icons 16.39.0 (CC0-1.0). Source licenses are in `public/logos/`. Product names and trademarks belong to their respective owners. Skills without a suitable brand asset use original line illustrations.

Built with Next.js 15, React 19, TypeScript, Tailwind CSS 4 and Lenis. Reduced-motion preferences disable decorative movement and smooth scrolling.
