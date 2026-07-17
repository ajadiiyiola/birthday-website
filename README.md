# For Morola 🤍 — Interactive Birthday Website

A premium, scrapbook-style birthday website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## 1. Install

You'll need [Node.js 18.18+](https://nodejs.org) installed. Then, inside this folder:

```bash
npm install
```

## 2. Run it locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 3. Add the real content

Everything text-related lives in **`lib/data.ts`** — open that file and edit the letters, sticky notes, and timeline copy directly. No need to touch any component.

Drop your real files into these folders (keep the same file names, or update the paths in `lib/data.ts` to match):

| Folder | What goes here |
|---|---|
| `public/images/portrait.jpg` | The hero portrait photo |
| `public/gallery/photo-1.jpg` … `photo-6.jpg` | The adult memory gallery photos (add more and list them in `GALLERY_IMAGES`) |
| `public/baby/baby-1.jpg` … `baby-6.jpg` | The hidden baby photos revealed by the surprise button (add more and list them in `BABY_IMAGES` in `lib/data.ts` — the gallery grid adjusts automatically) |
| `public/music/background-song.mp3` | The background song that plays after "Begin the Journey" |
| `public/audio/voice-note.mp3` | Your personal voice note (cassette player) |

Until real files are added, each spot shows a soft placeholder so nothing looks broken.

## 4. Deploy it

The easiest option is [Vercel](https://vercel.com) (made by the creators of Next.js):

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Click Deploy. Done — you'll get a shareable link.

Alternatively, run `npm run build` and deploy the output to Netlify or Hostinger using their Next.js hosting instructions.

## Notes

- The site only starts playing music after the visitor taps **"Begin the Journey"** — this is intentional, since browsers block autoplaying audio with sound.
- The baby photos are never referenced anywhere except inside `HiddenSurprise.tsx`, so they won't leak into search engines or page source browsing beyond that component.
- All animation respects `prefers-reduced-motion` for accessibility.
- Colors, fonts, and the whole visual system are defined in `tailwind.config.ts` if you want to adjust the palette.
