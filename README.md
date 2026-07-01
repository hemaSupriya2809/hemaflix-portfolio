# 🎭 The Grand Theatre — Hema Supriya T Portfolio

A cinematic luxury theatre experience portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
hema-portfolio/
├── public/
│   ├── photo.jpg              ← ADD YOUR PHOTO HERE
│   └── HemaSupriya_Resume.pdf ← ADD YOUR RESUME HERE
│
├── src/
│   ├── app/
│   │   ├── layout.tsx         ← Root layout (fonts, metadata)
│   │   └── page.tsx           ← Main page (orchestrates all sections)
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Cursor.tsx         ← Custom cursor
│   │   │   ├── ScrollProgress.tsx ← Scroll bar at top
│   │   │   ├── BackToTop.tsx      ← Back to top button
│   │   │   └── BgParticles.tsx    ← Floating background particles
│   │   │
│   │   ├── layout/
│   │   │   └── Navbar.tsx         ← Theatre navigation
│   │   │
│   │   └── sections/
│   │       ├── IntroScene.tsx  ← Curtain intro animation
│   │       ├── Lobby.tsx       ← 🎟 Hero section
│   │       ├── MainStage.tsx   ← 🎭 About + Timeline
│   │       ├── ActOne.tsx      ← ⭐ Skills + Bars
│   │       ├── ActTwo.tsx      ← 🎬 Projects (movie posters)
│   │       ├── Encore.tsx      ← 🏆 Achievements + Confetti
│   │       ├── Playbill.tsx    ← 📖 Resume
│   │       ├── Backstage.tsx   ← 🎤 Contact
│   │       └── Footer.tsx      ← Standing ovation
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.ts ← Scroll-triggered reveal
│   │   └── useLenis.ts        ← Smooth scroll
│   │
│   ├── lib/
│   │   ├── data.ts            ← ALL your portfolio content
│   │   └── utils.ts           ← Utility functions
│   │
│   ├── styles/
│   │   └── globals.css        ← All CSS variables + animations
│   │
│   └── types/
│       └── index.ts           ← TypeScript interfaces
│
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

---

## ✏️ How to Customise

### 1. Update Your Content
All portfolio data is in one file: **`src/lib/data.ts`**

Edit:
- `TIMELINE` — Education & internship
- `SKILL_CATEGORIES` — Your skills
- `SKILL_BARS` — Proficiency percentages
- `PROJECTS` — Your projects (set `githubUrl` for each — already filled in for IngrediMatch & Environmental Monitoring; update the placeholders for Border Alert System & Life Guard AI with their real repo links)
- `ACHIEVEMENTS` — Certificates and awards
- `CONTACT_LINKS` — Your contact details

### 2. Your Photo ✅ Already Added
`public/photo.jpg` is already in place and wired up in `MainStage.tsx`.

### 3. Resume PDF ✅ Already Added
`public/resume.pdf` is already in place. Both "View Resume" (opens in new tab) and "Download Resume" buttons in `Playbill.tsx` are wired to it.

### 4. Project Posters ✅ Custom Illustrations Included
Each project card uses a custom-built SVG illustration (no stock photos — avoids copyright issues and matches the theatre palette):
- Border Alert System → GPS radar/satellite scene
- IngrediMatch → plate, fork & knife scene
- Environmental Monitoring → globe with data nodes
- Life Guard AI → heartbeat/ECG scene

Find them in `src/components/sections/ProjectIllustrations.tsx` — fully editable as plain SVG if you want to tweak colors or shapes.

### 5. Project GitHub Links
- `IngrediMatch` → already linked to your real repo
- `Decentralized Environmental Monitoring` → already linked to your real repo
- `Border Alert System` and `Life Guard AI` → currently point to your GitHub profile as placeholders; update `githubUrl` in `src/lib/data.ts` once those repos are public

### 6. Change Colors
- Edit CSS variables in `src/styles/globals.css` under `:root`

---

## 🌐 Deploy (Free)

### Vercel (Recommended for Next.js)
```bash
npm install -g vercel
vercel
```
Or push to GitHub and import at **vercel.com** — auto-deploys on every push.

### Netlify
```bash
npm run build
# Upload the .next/out folder to Netlify
```

### GitHub Pages
Not recommended for Next.js (use Vercel instead).

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 15 | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility styling |
| Framer Motion | Animation library |
| Lenis | Smooth scrolling |
| Google Fonts | Cinzel, Cormorant Garamond, Inter |

---

## 📱 Browser Support

- Chrome / Edge ✅
- Firefox ✅
- Safari ✅
- Mobile ✅

---

## 📞 Contact

- **Email:** hemasupriyat@gmail.com
- **LinkedIn:** [hema-supriya-t-790052288](https://www.linkedin.com/in/hema-supriya-t-790052288)
- **GitHub:** [hemaSupriya2809](https://github.com/hemaSupriya2809)

---

*The Grand Theatre Portfolio — Built with passion 🎭*
