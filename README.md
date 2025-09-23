# Is that avatar generated?

![status](https://img.shields.io/badge/status-early-orange)

Many fake accounts use AI-generated faces. Check an avatar with the detector. This repo is a Next.js page for moderators and curious users, with the face search widget and ai and deepfake detector widget on the page.

> Small and still changing.

## Setup

- [ ] `npm install`
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- [ ] `npm run dev`

```bash
npm run dev
```

## The embed code

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

Replace `YOURCODE` with your own referral code. Keep the "Powered by" line; it is part of the snippet.

## How it works

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Good to know

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

Generated avatars are not always malicious.

Face search can be misused. Use it on your own photos or with permission, and read the service's terms. See [docs/NOTES.md](docs/NOTES.md).

## Roadmap

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

## See also

If you would rather call a hosted search than run models yourself, the FaceSeek API docs are here: https://www.faceseek.online/resources#api

## License

MIT
