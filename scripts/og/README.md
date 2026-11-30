# OG image

`app/opengraph-image.jpg` is a static JPEG (kept small so WhatsApp shows the preview).
To regenerate after changing the date/copy: copy `opengraph-image.tsx` to `app/` (change its config import to `"./config"`), run
`npm run build && npm start`, download `http://localhost:3000/opengraph-image`, convert it
to JPEG (~85 quality, <300 KB) as `app/opengraph-image.jpg`, then delete `app/opengraph-image.tsx`.
