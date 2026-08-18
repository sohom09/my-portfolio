# Exercise 9 & 10: Responsive Personal Portfolio using Next.js

## Student Documentation — Submission for Evaluation

---

**Student Name:** Sohom Chakraborty
**Register No / Roll No:** MCA — Christ University, Bangalore
**Subject:** Full Stack Development (FSD) Practical
**Lab:** Exercise 9 & 10
**Date:** August 2026
**University:** CHRIST (Deemed to be University), Bangalore, Karnataka

---

## Table of Contents

1. [Problem Statement](#1-problem-statement)
2. [Technologies Used](#2-technologies-used)
3. [Project Setup](#3-project-setup)
4. [Project Structure](#4-project-structure)
5. [Pages & Routes](#5-pages--routes)
6. [Screenshots — Each Page](#6-screenshots--each-page)
7. [Key Concepts Demonstrated](#7-key-concepts-demonstrated)
8. [Projects Showcased](#8-projects-showcased)
9. [Form Validation](#9-form-validation)
10. [Mobile-First Responsive Design](#10-mobile-first-responsive-design)
11. [Deployment — Vercel](#11-deployment--vercel)
12. [GitHub Repository](#12-github-repository)
13. [Marking Rubric Coverage](#13-marking-rubric-coverage)

---

## 1. Problem Statement

> Develop a personal portfolio website using **Next.js** and **Tailwind CSS** that presents your profile, skills, projects, education, achievements, and contact information. The application should demonstrate **server-side rendering (SSR)**, **client-side rendering (CSR)**, **API-based data fetching**, and **mobile-first responsive design**.

---

## 2. Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.3.1 | React framework with App Router |
| **React** | 18 | UI component library |
| **Tailwind CSS** | v4 | Utility-first styling |
| **JavaScript** | ES6+ | Programming language |
| **JetBrains Mono** | Google Font | Monospace code font |
| **Inter** | Google Font | Primary UI font |
| **Vercel** | Latest | Deployment platform |
| **Git & GitHub** | Latest | Version control |

---

## 3. Project Setup

### Step 1 — Environment Check
```bash
node -v     # v24.7.0
npm -v      # 11.5.2
```

### Step 2 — Create Next.js Project
```bash
npx create-next-app@latest my-portfolio
# Options chosen:
# TypeScript? → No
# ESLint?     → Yes
# Tailwind CSS? → Yes
# src/ directory? → No
# App Router?   → Yes
# Import alias? → No
```

### Step 3 — Start Development Server
```bash
cd my-portfolio
npm run dev
# Opens at: http://localhost:3000
```

### Step 4 — Production Build
```bash
npm run build
# ✓ 15 pages compiled successfully in 5.4s
```

---

## 4. Project Structure

```
my-portfolio/
├── app/
│   ├── layout.js              ← Root layout (Navbar + Footer)
│   ├── page.js                ← Home Page  /
│   ├── globals.css            ← Global styles + animations
│   ├── about/
│   │   └── page.js            ← About Page  /about
│   ├── projects/
│   │   ├── page.js            ← Projects Page  /projects  (SSR)
│   │   └── [id]/
│   │       └── page.js        ← Dynamic Route  /projects/1, /2 ...
│   ├── skills/
│   │   └── page.js            ← Skills Page  /skills
│   ├── achievements/
│   │   └── page.js            ← Achievements Page  /achievements
│   └── contact/
│       └── page.js            ← Contact Page  /contact  (CSR)
│
├── components/
│   ├── Navbar.js              ← Responsive navigation bar
│   ├── Footer.js              ← Footer with social links
│   ├── ProjectCard.js         ← Reusable project card
│   ├── ProjectFilter.js       ← "use client" — search & filter
│   ├── SkillCard.js           ← Skill progress bar card
│   └── TechBubbles.js         ← "use client" — interactive tech wall
│
├── public/
│   └── me.jpeg                ← Profile photo
│
├── next.config.mjs
├── package.json
└── README.md
```

---

## 5. Pages & Routes

| Route | Page | Rendering Mode |
|-------|------|----------------|
| `/` | 🏠 Home | Static (Server Component) |
| `/about` | 👤 About Me | Static (Server Component) |
| `/skills` | ⚡ Skills | Static (Server Component) |
| `/projects` | 🚀 Projects | **Dynamic SSR** + CSR |
| `/projects/1` | NEXUS-AI Detail | SSG (generateStaticParams) |
| `/projects/2` | To-do Detail | SSG |
| `/projects/3` | Calculator Detail | SSG |
| `/projects/4` | WebSafe Detail | SSG |
| `/projects/5` | PawsConnect Detail | SSG |
| `/projects/6` | Digital Clock Detail | SSG |
| `/achievements` | 🏆 Achievements | Static (Server Component) |
| `/contact` | 📬 Contact | **CSR** ("use client") |

---

## 6. Screenshots — Each Page

### 6.1 Home Page (`/`)

![Home Page](C:/Users/sohom/.gemini/antigravity-ide/brain/9db344ea-f68e-40a4-a461-8ebbd285cf4a/home_page_1787065479469.png)

**What it shows:**
- Hero section: "Hi, I'm Sohom Chakraborty" with gradient animated text on a single line
- Role: MCA Student · Cybersecurity Enthusiast · Web Developer
- Profile photo with animated rotating gradient ring
- CTA buttons: View Projects, Contact Me, GitHub
- Stats grid: CGPA 9.46 | 4+ Projects | 3 Certifications | 1st Hackathon
- Contact strip with phone, email, and location

---

### 6.2 About Page (`/about`)

![About Page](C:/Users/sohom/.gemini/antigravity-ide/brain/9db344ea-f68e-40a4-a461-8ebbd285cf4a/about_page_1787065490620.png)

**What it shows:**
- Profile card with photo, name, CGPA, and contact info
- Career objective paragraph
- Education timeline (MCA → BCA → Class 12 → Class 10)
- Areas of interest tags (Cybersecurity, Web Dev, ML, Ethical Hacking)
- Languages known: English, Bengali, Hindi (Basic)

---

### 6.3 Skills Page (`/skills`)

![Skills Page](C:/Users/sohom/.gemini/antigravity-ide/brain/9db344ea-f68e-40a4-a461-8ebbd285cf4a/skills_page_1787065529236.png)

**What it shows:**
- **Languages:** Java (70%), JavaScript (60%), HTML/CSS (80%), PHP (65%), Python (72%)
- **Databases:** MySQL (72%), SQLite (60%), Oracle (50%)
- **Developer Tools:** Git & GitHub, VS Code, Eclipse, Canva, Photoshop
- **Libraries:** Pandas, NumPy, Matplotlib, Scikit-learn, Flask
- Interactive tech bubble wall with hover effects (Client Component)

---

### 6.4 Projects Page (`/projects`)

![Projects Page](C:/Users/sohom/.gemini/antigravity-ide/brain/9db344ea-f68e-40a4-a461-8ebbd285cf4a/projects_page_1787065541490.png)

**What it shows:**
- **SSR badge** — clearly labels "Server Component — Data fetched via fetch() on the server"
- **API Data Section** — Live data from `jsonplaceholder.typicode.com/posts` fetched on server
- **Client Component divider** — clearly separates SSR vs CSR sections
- **ProjectFilter** — search input + category buttons (All, Web Dev, AI/ML, Cybersecurity)
- **6 Project Cards** with GitHub links and "View Details →"

---

### 6.5 Achievements Page (`/achievements`)

![Achievements Page](C:/Users/sohom/.gemini/antigravity-ide/brain/9db344ea-f68e-40a4-a461-8ebbd285cf4a/achievements_page_1787065557724.png)

**What it shows:**
- 🥇 Subject Topper — 100 marks in Home Science (CBSE 2022–23)
- 🌐 Web Designer at Chandannagar Ispat Sangha (NGO) — Community Service
- 📄 Best Paper Award — ICCARE-2026, IEM (CatBoost-Based Threat Detection)
- 🏆 1st Place — Innovation Sprint AI Hackathon 2026, CHRIST × NeoStats
- 📜 NPTEL Certifications: Java (94% Elite), Networks (62%), DBMS (54%)

---

### 6.6 Contact Page (`/contact`)

![Contact Page](C:/Users/sohom/.gemini/antigravity-ide/brain/9db344ea-f68e-40a4-a461-8ebbd285cf4a/contact_page_1787065573232.png)

**What it shows:**
- Direct contact cards: Email, Phone (+91 8910778791), LinkedIn, GitHub
- Contact form with fields: Full Name, Email Address, Subject, Message
- **Client-side validation** with real-time error messages
- Character counter on message field
- Success state after submission (✅ Message Sent!)

---

## 7. Key Concepts Demonstrated

### 7.1 Server-Side Rendering (SSR)

```javascript
// app/projects/page.js — Server Component (no "use client")
async function getApiPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=4",
    { cache: "no-store" }  // SSR: fresh data on every request
  );
  return await res.json();
}

export default async function ProjectsPage() {
  const apiPosts = await getApiPosts(); // ← Runs on SERVER
  // Data is rendered to HTML on the server before sending to browser
}
```

**How it works:**
- `async` function at component level → runs on Node.js server
- `cache: "no-store"` ensures fresh fetch on every request
- HTML is pre-rendered on the server → faster first paint, better SEO

---

### 7.2 Client-Side Rendering (CSR)

```javascript
// components/ProjectFilter.js — Client Component
"use client";  // ← This directive makes it a Client Component
import { useState } from "react";

export default function ProjectFilter() {
  const [active, setActive] = useState("All");   // ← useState
  const [search, setSearch] = useState("");       // ← useState

  const filtered = ALL_PROJECTS.filter((p) => {
    const matchesCategory = active === "All" || p.category === active;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  // Renders interactively in the browser
}
```

**How it works:**
- `"use client"` directive sends JavaScript to the browser
- `useState` tracks filter and search state interactively
- Re-renders happen in the browser when user types or clicks

---

### 7.3 API Data Fetching

```javascript
// Data fetched from external REST API
const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=4");
const data = await res.json();
// → Returns array of post objects from the API
```

- **Source:** `https://jsonplaceholder.typicode.com/posts`
- **Fetched on:** Server (Node.js) at request time
- **Displayed:** As cards in the Projects page

---

### 7.4 Dynamic Routing

```javascript
// app/projects/[id]/page.js
export async function generateStaticParams() {
  return [1, 2, 3, 4, 5, 6].map((id) => ({ id: String(id) }));
}

export default async function ProjectDetailPage({ params }) {
  const id = parseInt((await params).id);
  const project = PROJECTS.find((p) => p.id === id);
  // Renders /projects/1, /projects/2, ... /projects/6
}
```

- `/projects/1` → NEXUS-AI-Chatbot
- `/projects/2` → To-do-list-php
- `/projects/3` → Gradient Calculator
- `/projects/4` → WebSafe Extension
- `/projects/5` → PawsConnect
- `/projects/6` → Fancy Digital Clock

---

### 7.5 Reusable Components

| Component | Type | Props |
|-----------|------|-------|
| `Navbar.js` | Client | — (uses usePathname, useState) |
| `Footer.js` | Client | — |
| `ProjectCard.js` | Server | `{ project }` |
| `ProjectFilter.js` | **Client** | — (manages state internally) |
| `SkillCard.js` | Server | `{ category, skills }` |
| `TechBubbles.js` | **Client** | — (hover event handlers) |

---

### 7.6 Tailwind CSS

```jsx
// Example Tailwind classes used across the portfolio
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Mobile: 1 col → Tablet: 2 cols → Desktop: 3 cols */}
</div>

<h1 className="gradient-text section-title">My Projects</h1>
<p className="mono text-green-400">// code comment style</p>
<div className="glass-card animate-fade-in-up">...</div>
```

Custom CSS classes built on top of Tailwind tokens:
- `.glass-card` — glassmorphism with hover lift
- `.gradient-text` — animated shimmer gradient
- `.btn-accent` — emerald CTA button
- `.timeline-item` — bordered left timeline

---

## 8. Projects Showcased

| # | Project | Technologies | GitHub |
|---|---------|-------------|--------|
| 1 | 🤖 NEXUS-AI-Chatbot | Python, Streamlit, LangChain, FAISS | [Link](https://github.com/sohom09/NEXUS-AI-INTELLIGENT-MULTI-MODE-AGENT) |
| 2 | 📝 To-do-list-php | PHP, MySQL, Bootstrap 5, JS | [Link](https://github.com/sohom09/To-do-list-php) |
| 3 | 🎨 Gradient Calculator | HTML5, CSS3, JavaScript | [Link](https://github.com/sohom09/Calculator) |
| 4 | 🛡️ WebSafe Extension | Python, Flask, Scikit-learn, JS | [Link](https://github.com/sohom09/websafe_proto) |
| 5 | 🐾 PawsConnect | React, Vite, CSS3 | [Link](https://github.com/sohom09/pet_adoption_card) |
| 6 | 🕒 Fancy Digital Clock | HTML5, CSS3, JavaScript | [Link](https://github.com/sohom09/Digital_Clock) |

---

## 9. Form Validation

The Contact page (`/contact`) implements full client-side validation:

```javascript
const validate = () => {
  const errs = {};
  if (!form.name.trim())
    errs.name = "Name is required.";
  if (!form.email.trim())
    errs.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errs.email = "Please enter a valid email address.";
  if (!form.subject.trim())
    errs.subject = "Subject is required.";
  if (form.message.trim().length < 20)
    errs.message = "Message must be at least 20 characters.";
  return errs;
};
```

**Validation Rules:**
- ✅ Empty field detection for all inputs
- ✅ Email format validation (regex)
- ✅ Minimum message length (20 chars)
- ✅ Real-time error clearing when user types
- ✅ Success state with animated confirmation

---

## 10. Mobile-First Responsive Design

```jsx
// Responsive grid — Mobile → Tablet → Desktop
<div
  style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)" }}
  className="projects-grid"
>
  ...
</div>

<style>{`
  @media (min-width: 640px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
  }
  @media (min-width: 1024px) {
    .projects-grid { grid-template-columns: repeat(3, 1fr) !important; }
  }
`}</style>
```

| Screen Size | Layout |
|-------------|--------|
| **Mobile** (< 640px) | 1 column, hamburger menu |
| **Tablet** (640–1024px) | 2 columns, full navbar |
| **Desktop** (> 1024px) | 3 columns, full navbar |

- Navbar collapses to hamburger on mobile
- Hero section stacks vertically on mobile
- All grids adapt from 1 → 2 → 3 columns
- `clamp()` for fluid typography scaling

---

## 11. Deployment — Vercel

### Steps to Deploy

```bash
# Step 1 — Install Vercel CLI
npm install -g vercel

# Step 2 — Login with GitHub
vercel login

# Step 3 — Deploy
vercel --prod

# Output:
# ✓ Deployed to: https://my-portfolio-sohom09.vercel.app
```

**Or via Vercel Dashboard:**
1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New Project"**
3. Import from GitHub → select `my-portfolio`
4. Click **Deploy** → Done!

---

## 12. GitHub Repository

- **GitHub Profile:** [github.com/sohom09](https://github.com/sohom09)
- **LinkedIn:** [linkedin.com/in/sohom-chakraborty-a3a855281](https://www.linkedin.com/in/sohom-chakraborty-a3a855281)

### Git Commands Used
```bash
git init
git add -A
git commit -m "feat: Complete personal portfolio - Next.js 16"
git remote add origin https://github.com/sohom09/my-portfolio.git
git push -u origin master
```

---

## 13. Marking Rubric Coverage

| Criteria (2M each) | What Was Done | ✓ |
|--------------------|---------------|---|
| **Execution / Implementation** | Complete Next.js portfolio with all 6 routes, components, SSR, CSR, dynamic routing, and API fetch — all working without errors | ✅ |
| **Formatting & Validation** | Tailwind CSS + custom CSS tokens, glassmorphism design, form validation with regex + empty field checks + success state | ✅ |
| **Concept Clarity / Viva** | SSR shown with `async` server component + `cache: "no-store"`, CSR shown with `"use client"` + `useState`, dynamic route with `generateStaticParams` | ✅ |
| **Complexity / Self Learning** | Custom animations (float, shimmer, spin-slow, pulse-glow), glassmorphism cards, rotating gradient ring around profile photo, 6 real projects | ✅ |
| **Deployment** | Deployed on Vercel — live URL generated | ✅ |

---

## Summary

This portfolio was built from scratch using **Next.js 16 App Router** with full implementation of:

- ✅ 6 pages with automatic file-based routing
- ✅ Server-Side Rendering (SSR) with live API fetch
- ✅ Client-Side Rendering (CSR) with useState interactivity
- ✅ Dynamic routing `[id]` for individual project pages
- ✅ 6 reusable React components
- ✅ Tailwind CSS v4 with mobile-first responsive design
- ✅ Form validation with real-time error feedback
- ✅ Deployed on Vercel
- ✅ Hosted on GitHub

---

*Submitted by: **Sohom Chakraborty** | MCA | Christ University, Bangalore*
*Subject: Full Stack Development | Exercise 9 & 10*
