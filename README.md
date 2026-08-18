# 🚀 Sohom Chakraborty — Personal Portfolio

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.3.1-black?style=for-the-badge&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**A modern, responsive personal portfolio website built with Next.js 16 and Tailwind CSS**

[🌐 Live Demo](https://my-portfolio-lyart-two-78.vercel.app/) · [📂 Repository](https://github.com/sohom09/my-portfolio) · [💼 LinkedIn](https://www.linkedin.com/in/sohom-chakraborty-a3a855281)

</div>

---

## 👤 About the Developer

| Field | Details |
|-------|---------|
| **Name** | Sohom Chakraborty |
| **Degree** | Master of Computer Applications (MCA) |
| **University** | Christ University, Bangalore, Karnataka |
| **Previous Degree** | BCA — IEM, Kolkata · DGPA: 9.46 (First Class) |
| **Email** | sohomchakraborty.tigps.2005@gmail.com |
| **Phone** | +91 8910778791 |
| **GitHub** | [@sohom09](https://github.com/sohom09) |
| **LinkedIn** | [sohom-chakraborty-a3a855281](https://www.linkedin.com/in/sohom-chakraborty-a3a855281) |

---

## 📸 Screenshots

> **Dark charcoal & emerald green** theme with glassmorphism cards, animated gradients, and mobile-first layout.

| Page | Description |
|------|-------------|
| 🏠 **Home** | Hero section with animated profile photo, stats grid, and CTA buttons |
| 👤 **About** | Education timeline, career objective, interests, and languages |
| ⚡ **Skills** | Skill bars per category + tech bubble wall |
| 🚀 **Projects** | SSR API fetch + CSR filter with search, 6 real projects |
| 🏆 **Achievements** | Awards, hackathon wins, best paper, NPTEL certifications |
| 📬 **Contact** | Validated contact form + direct contact links |

---

## ✨ Features

- 🌑 **Dark Charcoal + Emerald Theme** — Premium, modern design with glassmorphism cards
- ⚡ **Server-Side Rendering (SSR)** — Projects page fetches live data from external API on the server
- 🖱️ **Client-Side Rendering (CSR)** — Interactive project filter with `useState` and real-time search
- 🔀 **Dynamic Routing** — Individual project pages at `/projects/[id]`
- 📱 **Mobile-First Responsive Design** — Works seamlessly on mobile, tablet, and desktop
- 🎨 **Tailwind CSS v4** — Utility-first styling with custom design tokens
- ✅ **Form Validation** — Contact form with real-time error messages and success state
- 🌟 **Micro-animations** — Fade-in, float, pulse-glow, shimmer, and spin-slow effects
- 🔍 **SEO Optimized** — Metadata, semantic HTML, descriptive titles per page
- 🖼️ **Optimized Images** — Next.js `<Image>` component with `priority` and `sizes`

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Framework** | Next.js 16.3.1 (App Router, Turbopack) |
| **UI Library** | React 18 |
| **Styling** | Tailwind CSS v4, Vanilla CSS, CSS Custom Properties |
| **Fonts** | Inter, JetBrains Mono (Google Fonts) |
| **Rendering** | SSR (Server Components) + CSR (Client Components) |
| **Routing** | Next.js App Router with dynamic `[id]` segments |
| **Images** | Next.js `next/image` with optimization |
| **Deployment** | Vercel |
| **Version Control** | Git & GitHub |

---

## 📁 Project Structure

```
my-portfolio/
├── app/
│   ├── layout.js              # Root layout — Navbar + Footer wrapper
│   ├── page.js                # Home page — Hero, stats, CTA
│   ├── globals.css            # Global styles, animations, CSS tokens
│   ├── about/
│   │   └── page.js            # About — Education timeline, bio, interests
│   ├── projects/
│   │   ├── page.js            # Projects — SSR API fetch + CSR filter
│   │   └── [id]/
│   │       └── page.js        # Dynamic route — Individual project details
│   ├── skills/
│   │   └── page.js            # Skills — Skill bars, tech bubbles
│   ├── achievements/
│   │   └── page.js            # Achievements — Awards, certifications
│   └── contact/
│       └── page.js            # Contact — Validated form + links
│
├── components/
│   ├── Navbar.js              # Responsive navbar with scroll-aware styling
│   ├── Footer.js              # Footer with social links
│   ├── ProjectCard.js         # Reusable project card component
│   ├── ProjectFilter.js       # "use client" — search + category filter
│   ├── SkillCard.js           # Skill category card with progress bars
│   └── TechBubbles.js         # "use client" — interactive tech bubble wall
│
├── public/
│   └── me.jpeg                # Profile photo
│
├── next.config.mjs            # Next.js configuration
├── package.json               # Dependencies
├── postcss.config.mjs         # PostCSS configuration
└── README.md                  # This file
```

---

## 🚦 Routes

| Route | Page | Rendering |
|-------|------|-----------|
| `/` | Home | Server Component |
| `/about` | About Me | Server Component |
| `/skills` | Skills & Technologies | Server Component |
| `/projects` | Projects (with SSR + CSR) | **SSR** (data fetch) + **CSR** (filter) |
| `/projects/1` | NEXUS-AI-Chatbot Detail | Server Component |
| `/projects/2` | To-do-list-php Detail | Server Component |
| `/projects/3` | Calculator Detail | Server Component |
| `/projects/4` | WebSafe Detail | Server Component |
| `/projects/5` | PawsConnect Detail | Server Component |
| `/projects/6` | Digital Clock Detail | Server Component |
| `/achievements` | Achievements & Certifications | Server Component |
| `/contact` | Contact Form | **Client Component** |

---

## 🔑 Key Next.js Concepts Demonstrated

### 1️⃣ Server-Side Rendering (SSR)
```js
// app/projects/page.js — Server Component
async function getApiPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=4", {
    cache: "no-store", // fresh data on every request
  });
  return await res.json();
}

export default async function ProjectsPage() {
  const apiPosts = await getApiPosts(); // runs on server
  // ...
}
```

### 2️⃣ Client-Side Rendering (CSR)
```js
// components/ProjectFilter.js — Client Component
"use client";
import { useState } from "react";

export default function ProjectFilter() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  // interactive filtering logic...
}
```

### 3️⃣ Dynamic Routing
```js
// app/projects/[id]/page.js
export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: String(p.id) }));
}

export default async function ProjectDetailPage({ params }) {
  const id = parseInt((await params).id);
  // ...
}
```

### 4️⃣ Metadata per Page
```js
export const metadata = {
  title: "Projects | Sohom Chakraborty",
  description: "Projects built by Sohom Chakraborty...",
};
```

---

## 🚀 Projects Showcased

| # | Project | Tech | GitHub |
|---|---------|------|--------|
| 1 | 🤖 NEXUS-AI-Chatbot | Python, Streamlit, LangChain, FAISS | [Link](https://github.com/sohom09/NEXUS-AI-INTELLIGENT-MULTI-MODE-AGENT) |
| 2 | 📝 To-do-list-php | PHP, MySQL, Bootstrap 5, JavaScript | [Link](https://github.com/sohom09/To-do-list-php) |
| 3 | 🎨 Gradient Calculator | HTML5, CSS3, JavaScript | [Link](https://github.com/sohom09/Calculator) |
| 4 | 🛡️ WebSafe Extension | Python, Flask, Scikit-learn, JS | [Link](https://github.com/sohom09/websafe_proto) |
| 5 | 🐾 PawsConnect | React, Vite, CSS3 | [Link](https://github.com/sohom09/pet_adoption_card) |
| 6 | 🕒 Fancy Digital Clock | HTML5, CSS3, JavaScript | [Link](https://github.com/sohom09/Digital_Clock) |

---

## 🏆 Achievements

- 🥇 **Subject Topper** — 100/100 in Home Science (CBSE, 2022–23)
- 📄 **Best Paper Award** — ICCARE-2026, IEM · *"CatBoost-Based Intelligent Threat Detection for Browser Security"*
- 🏆 **1st Place** — Innovation Sprint AI Hackathon 2026, CHRIST University × NeoStats
- 📜 **NPTEL Java** — 94% (Elite), 12 Weeks
- 📜 **NPTEL Computer Networks** — 62%, 12 Weeks
- 📜 **NPTEL DBMS** — 54%, 8 Weeks

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+ (Recommended: v20+)
- npm v9+

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/sohom09/my-portfolio.git

# Navigate to the project
cd my-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deployment (Vercel)

This portfolio is deployed on **Vercel** — the native platform for Next.js.

**Steps to deploy:**
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com) → Import your GitHub repository
3. Vercel auto-detects Next.js — click **Deploy**
4. Live URL generated automatically ✅

---

## 📝 Academic Context

> This portfolio was developed as part of **Exercise 9 & 10** for the  
> **Full Stack Development (FSD) Practical** at  
> **CHRIST (Deemed to be University), Bangalore**

### Marking Rubric Coverage

| Criteria | Implementation |
|----------|---------------|
| ✅ Execution / Implementation | Full Next.js App Router portfolio with 6 pages |
| ✅ Formatting & Validation | Tailwind CSS + form validation with error messages |
| ✅ Concept Clarity | SSR, CSR, API fetch, dynamic routing demonstrated clearly |
| ✅ Complexity / Self Learning | Custom animations, glassmorphism, 6 real projects |
| ✅ Deployment | Deployed on Vercel |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ by [Sohom Chakraborty](https://github.com/sohom09)**  
MCA Student · Christ University, Bangalore  
*"Excellence and Service"*

</div>
