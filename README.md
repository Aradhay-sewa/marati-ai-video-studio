# MARATHI AI VIDEO STUDIO

Mobile-first React + Vite starter for Marathi government-scheme explainer videos.

## Run locally
```bash
npm install
npm run dev
```
Build:
```bash
npm run build
```
Cloudflare Pages settings:
- Framework: React (Vite)
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

## Current prototype capabilities
- Marathi script input and sentence-based scene splitting
- Short 9:16 and long 16:9 preview layout
- Dark Neon and White Explainer visual themes
- Browser speech synthesis preview (available voices depend on device/browser)
- User audio upload preview
- Canvas-based WebM export
- Local 24-hour history cleanup on next app open
- Local browser admin-password placeholder

## Important limitations
This is a working front-end prototype, not a complete AI video generation service.
- No hosted AI script/image/video generation API is connected.
- Browser speech synthesis does not guarantee a natural Marathi male/female voice on every device.
- Uploaded voice is previewed only; it is not yet mixed into exported video.
- Background music is a UI option only and is not mixed into export.
- Export currently produces WebM, not MP4.
- Admin password is stored locally in the browser and is NOT secure server-side authentication.
- History is local to one browser; there is no server-side storage or guaranteed scheduled deletion.
- Cloudflare Pages hosting does not provide unlimited AI compute, voice, image or video generation.
