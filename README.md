# BUCEF — Bugema University Community Empowerment Foundation Website

A premium, fully responsive, production-ready website for the **Bugema University Community Empowerment Foundation (BUCEF)**, founded by **Adero Tracy** (ID: 25/EDS/BU/R/0046) in Bugema, Uganda.

---

## 🏛️ About the Foundation

**BUCEF** is a community empowerment foundation associated with Bugema University, dedicated to:
- Youth empowerment & digital skills development
- Women's economic empowerment
- Education & learning support
- Community health awareness
- Environmental conservation
- Entrepreneurship & grassroots innovation

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Node.js** v18 or later (`node --version`)
- **npm** or **pnpm**

### Installation

```bash
# 1. Clone or extract the project
git clone <your-repo-url>
cd bucef-website

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

---

## 🏗️ Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder — ready for GitHub Pages deployment.

---

## 🌐 GitHub Pages Deployment

### Automatic Deployment (GitHub Actions)

The included `.github/workflows/deploy.yml` automates deployment:

1. Push your code to the `main` branch on GitHub
2. GitHub Actions automatically:
   - Installs dependencies
   - Runs the production build
   - Deploys the `dist/` folder to GitHub Pages

### Manual Setup Steps

1. Create a GitHub repository (e.g. `bucef-website`)
2. Push this project to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial BUCEF website commit"
   git remote add origin https://github.com/YOUR_USERNAME/bucef-website.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**
4. Under **Source**, select **GitHub Actions**
5. The site will be live at `https://YOUR_USERNAME.github.io/bucef-website/`

---

## 📁 Project Structure

```
BUCEF/
├── public/
│   ├── images/
│   │   ├── founder-portrait.jpg     ← Place actual founder photo here
│   │   └── founder-placeholder.svg
│   ├── logo.svg
│   ├── logo-white.svg
│   └── logo-icon.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── ThreeDScene.tsx          ← Interactive CSS/SVG 3D emblem
│   │   ├── FounderProfile.tsx
│   │   ├── ProgramCard.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── SectionHeading.tsx
│   │   └── ScrollToTop.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Founder.tsx
│   │   ├── Programs.tsx
│   │   ├── Projects.tsx
│   │   ├── Impact.tsx
│   │   ├── Team.tsx
│   │   ├── News.tsx
│   │   ├── GetInvolved.tsx
│   │   └── Contact.tsx
│   │
│   ├── data/
│   │   ├── foundation.json          ← Organization identity & founder info
│   │   ├── programs.json            ← Six program pillars
│   │   ├── projects.json            ← Demonstration projects
│   │   ├── events.json              ← News articles & upcoming events
│   │   ├── team.json                ← Leadership profiles
│   │   └── statistics.json          ← Impact targets & milestones
│   │
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
│
├── .github/workflows/deploy.yml     ← Automated GitHub Pages deployment
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 🎨 Brand Identity

| Element | Value |
|---------|-------|
| Primary Green | `#123D32` (Forest) |
| Secondary Green | `#197A58` (Emerald) |
| Accent Gold | `#C6A15B` (Champagne) |
| Background | `#F8F6EF` (Warm Ivory) |
| Heading Font | Playfair Display (serif) |
| Body Font | Inter (sans-serif) |

---

## 📝 Content Management

All website content is managed via JSON files in `src/data/`:

| File | Contents |
|------|---------|
| `foundation.json` | Organization name, vision, mission, values, founder info, contacts |
| `programs.json` | The six program pillars |
| `projects.json` | Demonstration project showcase entries |
| `events.json` | News articles and community calendar events |
| `team.json` | Founder profile + leadership roles + volunteer circles |
| `statistics.json` | Impact targets and strategic milestones |

After editing a JSON file, rebuild with `npm run build` and push to GitHub to publish.

---

## 🖼️ Adding the Founder's Portrait

Place the official portrait photo at:
```
public/images/founder-portrait.jpg
```

Recommended: **High-resolution portrait, minimum 600×800px, JPG or WebP format.**

The website automatically displays this photo on the Founder and Team pages. A professional SVG placeholder is shown until the real photo is provided.

---

## 📄 Pages Overview

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Full-featured homepage with 3D emblem, hero, programs, projects, impact |
| About | `/about` | Foundation story, vision, mission, core values, objectives |
| Founder | `/founder` | Dedicated Adero Tracy profile with portrait |
| Programs | `/programs` | All six program pillars with interactive detail modals |
| Projects | `/projects` | Showcase projects with filtering and gallery viewer |
| Impact | `/impact` | Animated counters + strategic roadmap milestones |
| Team | `/team` | Founder card + proposed coordinator roles + volunteers |
| News & Events | `/news` | Articles, event calendar, article reader |
| Get Involved | `/get-involved` | Volunteer/partner/support forms |
| Contact | `/contact` | Contact form + location reference |

---

## ⚡ Technology Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion + CSS 3D transforms
- **Icons**: Lucide React
- **Routing**: React Router DOM 6 (HashRouter — GitHub Pages compatible)
- **Data**: Static JSON files (no database required)
- **Forms**: Client-side validation (extend with Formspree for live submissions)

---

## 🔒 Security Notes

- No secret API keys in frontend code
- No database or backend server required
- Forms are demonstration-ready; integrate with [Formspree](https://formspree.io) for live email submissions
- All content updates via JSON files + GitHub push

---

## 📞 Foundation Contact (Placeholder)

| Channel | Placeholder |
|---------|-------------|
| Email | contact@bucef.org |
| Phone | +256 (0) 700 000 000 |
| Location | Bugema, Luweero District, Uganda |

> Update `src/data/foundation.json` with verified official contact details when available.

---

*© Bugema University Community Empowerment Foundation (BUCEF). All rights reserved.*
