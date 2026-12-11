# gaurishaji.vercel.app

Next.js + Tailwind + Motion. Everything you edit is in **`content.ts`** and **`/public`**.

## Run it locally
```
npm install
npm run dev        # http://localhost:3000
```

## Swapping in real photos
The placeholders already use the right file names, so the easiest way is to **replace each file, keeping the same name**:

| Put this | Here |
|---|---|
| 10–14 looks | `public/looks/look-01.jpg` … `look-14.jpg` |
| Her portrait | `public/gauri/portrait.jpg` |
| Makeup setup | `public/gauri/setup.jpg` |
| 2 working shots | `public/gauri/working-1.jpg`, `working-2.jpg` |
| Clips | `public/clips/clip-1.mp4`, `clip-2.mp4` |
| Clip thumbnails | `public/clips/clip-1.jpg`, `clip-2.jpg` (a still from each clip) |
| CV | `public/Gauri-Shaji-CV.pdf` |

Then edit the titles and tags in `content.ts`. To add looks 13 and 14, copy a line in the `looks` list.
With only one clip, delete the `clip-2` line in `working`.

**Sizes:** export photos at ~2000px on the long side. Next.js resizes them for each screen automatically.
Keep clips short (5–15 s), muted, mp4, under ~10 MB each. To shrink a clip:
`ffmpeg -i in.mov -vf scale=1080:-2 -c:v libx264 -crf 26 -an clip-1.mp4`

Change the hero photo with `heroImage` in `content.ts`.

## Deploy
1. Push this folder to a GitHub repo (ideally on Gauri's account).
2. vercel.com → Add New → Project → import the repo. Vercel detects Next.js; click Deploy.
3. Settings → Domains → edit the `.vercel.app` domain to `gaurishaji.vercel.app`.
4. Every push after that redeploys automatically.

## Colours
`app/globals.css`, in the `@theme` block: ivory, linen, champagne, mink, cocoa, espresso.

## Fill in before sharing
Everything in [brackets] in `content.ts`, plus email, Instagram handle and CV.
