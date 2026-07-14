# 🟢 NVIDIA-Style Portfolio — Setup Guide

A dark, futuristic developer portfolio built with React + Vite + Tailwind CSS + Framer Motion.

---

## 🚀 Quick Start

### 1. Prerequisites
Make sure you have **Node.js 18+** installed:
```bash
node -v   # Should show v18.x or higher
npm -v    # Should show 9.x or higher
```

### 2. Install Dependencies
```bash
cd portfolio
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview   # Preview production build locally
```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── CursorGlow.jsx
│   │   └── ScrollToTop.jsx
│   ├── sections/           # Page sections
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   └── ContactSection.jsx
│   ├── hooks/              # Custom React hooks
│   │   ├── useScrollAnimation.js
│   │   └── useCursorGlow.js
│   ├── data/
│   │   └── portfolio.js    # ← ALL your content goes here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## ✏️ Personalizing Your Portfolio

### Step 1: Edit your content
**All content lives in one file:** `src/data/portfolio.js`

Open it and update:
- `personal` — your name, bio, location, resume URL
- `social` — your GitHub, LinkedIn, Twitter, email
- `skills` — your tech stack (adjust levels and icons)
- `projects` — your actual projects (title, description, links)
- `experience` — your work history, education, leadership
- `stats` — the stat counters in the hero section

### Step 2: Add your resume
1. Place your `resume.pdf` in the `public/` folder
2. In `portfolio.js`, set: `resumeUrl: '/resume.pdf'`

### Step 3: Wire up the contact form
The form currently simulates sending. To make it real:

**Option A — Formspree (free, easy):**
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and copy your endpoint
3. In `ContactSection.jsx`, replace the `handleSubmit` function:
```js
const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');
  await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form),
  });
  setStatus('sent');
};
```

**Option B — EmailJS (free tier):**
Install: `npm install @emailjs/browser`
Follow [EmailJS docs](https://www.emailjs.com/docs/)

---

## 🎨 Customizing the Theme

Colors are defined in `tailwind.config.js`:

```js
nvidia: {
  green: '#76B900',    // Main accent
  light: '#8FD000',    // Hover state
  dark: '#5A8A00',     // Darker shade
  muted: '#4A7A00',    // Muted shade
},
```

Change `#76B900` to any color to shift the entire theme.

---

## 🌐 Deploying

### Vercel (Recommended — free)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Framework: Vite → Deploy ✅

### Netlify
1. Build: `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://netlify.com/drop) ✅

---

## 📦 Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI library |
| `framer-motion` | Animations & transitions |
| `react-type-animation` | Typewriter effect in hero |
| `react-scroll` | Smooth scroll navigation |
| `react-icons` | Icon library (FI, SI sets) |
| `tailwindcss` | Utility-first CSS |
| `vite` | Build tool & dev server |

---

## 💡 Adding Content From Your Word File

When you're ready to add your real content:
1. Open `src/data/portfolio.js`
2. Replace all `[MY NAME]`, `[Company Name]`, etc. with your real data
3. Add your real projects to the `projects` array
4. Update social links with your actual profiles

---

Built with ❤️ — NVIDIA-style dark theme
