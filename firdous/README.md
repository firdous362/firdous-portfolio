# Portfolio (Next.js + Tailwind CSS)

Next.js 16 (App Router, `src/` folder) aur Tailwind CSS v4.

## Run karna

Node.js 20.9 ya usse naya chahiye.

```bash
npm install
npm run dev
```

Phir browser mein http://localhost:3000 khol.

## Apni info kahan badalni hai

| Kya | Kahan |
|---|---|
| Naam, email, GitHub, LinkedIn, typing words | `src/data/site.js` |
| Skills | `src/data/skills.js` |
| Projects (naya object add karte hi card ban jaata hai) | `src/data/projects.js` |
| Journey timeline | `src/data/journey.js` |
| About ka text | `src/components/About.jsx` |
| Colors (light + dark) | `src/app/globals.css` (upar `:root` aur `.dark`) |
| Resume | `public/resume.pdf` file daal de |

## Folder structure

```
src/
├── app/
│   ├── layout.jsx          fonts, SEO, theme script
│   ├── page.jsx            saare sections yahan jude hain
│   ├── globals.css         Tailwind + colors
│   └── api/contact/route.js
├── components/             ek section = ek file
└── data/                   editable content
```

## Debugging tips

- Koi section galat dikhe to `src/components/` mein usi naam ki file khol.
- Content galat ho to `src/data/` mein dekh.
- Contact form ka message abhi terminal mein print hota hai.

## Contact form se real email bhejna

1. https://resend.com pe account bana ke API key le.
2. `.env.local` file bana: `RESEND_API_KEY=your_key_here`
3. `npm install resend` aur `src/app/api/contact/route.js` mein `console.log` ki jagah email bhej.
4. `.env.local` ko kabhi GitHub pe push mat kar (`.gitignore` mein pehle se hai).

## Deploy

Code GitHub pe push kar, phir https://vercel.com pe repo import kar. Environment variables wahin add karna.
