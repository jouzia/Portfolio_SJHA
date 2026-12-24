# Shaik Jouzia Afreen H

> A cinematic, recruiter-focused developer portfolio built to showcase software, AI, creative technology, projects, credentials, and technical growth through an interactive experience.

[Live Portfolio](https://portfolio-sjha.vercel.app/) · [GitHub](https://github.com/jouzia/Portfolio_SJHA)

---

## Overview

**Content last reviewed: 24 December 2026.**

**Shaik Jouzia Afreen H** This portfolio is a motion-driven personal portfolio designed to feel more like an interactive product experience than a traditional resume website.

The public experience focuses on:

- Clear personal positioning
- Smooth cinematic scrolling
- Interactive project storytelling
- Continuously moving skill showcases
- Categorized certificate displays
- Live project previews
- Focused credential interactions
- Research and publication summaries with explicit scope notes
- Selected competition results and assessed achievements
- Responsive recruiter-friendly presentation
- A private content management system for maintaining projects and certificates

The portfolio intentionally keeps academic timeline details such as the **graduation year out of the primary presentation**, allowing the focus to remain on skills, projects, credentials, and capabilities.

---

## Experience

### Cinematic Hero

A minimal opening experience designed to immediately establish:

- Identity
- Technical focus
- AI / software positioning
- Primary calls to action

The interface avoids unnecessary information overload and progressively reveals deeper content while scrolling.

### About

Personal and professional information is revealed through the experience rather than displaying every detail at once.

The section focuses on:

- AI engineering and applied research
- Software development and system design
- BCA education at St. Joseph’s College of Arts & Science (Autonomous), Cuddalore
- Current CGPA and expected completion
- Creative technology and the SJAH visual identity

### Skills

Technical skills are presented as an animated visual system rather than a conventional static list.

Skills continuously move through the section, creating a living technology wall while remaining readable and interactive.

### Projects

The portfolio highlights a curated selection of the strongest projects instead of overwhelming visitors with a long project list.

The current showcase includes **13 selected projects** across AI systems, applied research, software engineering and accessibility:

- Bud AI and OpenEnv — educational multi-agent assistant and stateful agent environment
- DCMD waste-heat/water, RAG retrieval robustness and cross-benchmark LLM routing — published and empirical research
- Evidence-Grounded Campaign Decision Agent, AuditFlow AI, Pulse AI and Web Perception MCP — decision systems, audit workflows and infrastructure prototypes
- Cineflex — live hybrid recommendation application
- SignBridge — privacy-first sign-language translation team project
- VayuShield — real-time air-quality and household advisory application
- AARE — exploratory ARC-style reasoning research

Project status labels distinguish live applications, published research, engineering prototypes and exploratory work. Concept-only projects are not presented as finished products.

Each project can contain:

- Project title
- Category
- Technology stack
- Description
- Live deployment
- GitHub repository
- Project preview image
- Featured status

Project imagery can expand into a larger focused state when interacted with.

Additional projects remain available through GitHub.

### Research and publications

Published studies and empirical work are presented with links to their records and code where available. Each entry includes a short summary and an explicit scope/limitations note so that model sensitivity, benchmark-specific results, and experimental validation are not conflated.

### Recognition

Selected hackathon results, academic competition placements, confirmed hackathon submissions and assessed programme scores are listed separately from the credential gallery. Participation is never presented as a prize. Recent verified additions include the McKinsey.org Forward Program completion and Credly badge, Simplilearn Machine Learning Using Python completion, and Bud AI submissions across Devpost events.

### Certificates

Certificates are organized into categories and presented through an animated credential showcase.

Each credential can include:

- Certificate title
- Issuing organization
- Date
- Category
- Credential URL
- Certificate image
- Description

The certificate experience supports:

- Continuous movement
- Category-based organization
- Interactive focus states
- Image previews
- Blurred-to-clear reveal animations
- Click-to-open credential viewing

### Contact

The final section provides a direct communication path for recruiters, collaborators, and visitors.

Visitors can provide:

- Name
- Email
- Message

The contact workflow is designed to route submitted messages to the portfolio owner's email inbox.

---

# Content Studio

The portfolio includes a private **Content Studio** at:

```text
/admin
````

The Content Studio allows portfolio content to be maintained without modifying the source code every time a new project or certificate needs to be added.

The public navigation does not expose the admin interface.

A subtle **CONTENT STUDIO** entry is available from the footer.

---

## Content Management

### Projects

Administrators can create and manage project entries containing:

* Title
* Category
* Technology tags
* Description
* Live URL
* GitHub URL
* Preview image
* Featured status
* Published status

### Certificates

Administrators can create and manage certificates containing:

* Certificate title
* Issuer
* Date
* Category
* Credential URL
* Certificate image
* Description
* Published status

### Image Uploads

The Content Studio supports direct image uploads.

Uploaded project and certificate images are stored in the Supabase Storage bucket:

```text
portfolio-assets
```

After upload, the generated image URL is automatically attached to the corresponding content entry.

This makes it possible to add new visual content without manually hosting images elsewhere.

### Content Library

Existing content can be:

* Edited
* Updated
* Published / unpublished
* Deleted
* Replaced with new images

---

# Technology Stack

### Frontend

* React
* Vite
* JavaScript
* CSS
* Framer Motion

### Backend / Data

* Supabase
* PostgreSQL
* Supabase Authentication
* Supabase Storage

### Deployment

* Vercel

### Motion & Interaction

* Smooth scrolling
* Scroll-based animation
* Motion transitions
* Interactive focus states
* Continuous marquees
* Blur-to-clear reveals
* Responsive animations

---

# Project Structure

```text
jouzia-portfolio-final-v6/
│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles/
│
├── supabase/
│   └── ...
│
├── supabase-schema.sql
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

---

# Local Development

## 1. Clone the repository

```bash
git clone https://github.com/jouzia/Portfolio_SJHA.git
cd Portfolio_SJHA
```

## 2. Install dependencies

```bash
npm install
```

## 3. Start the development server

```bash
npm run dev
```

The portfolio will be available at:

```text
http://localhost:5173
```

---

# Content Studio Setup

The public portfolio can run using its built-in static fallback content.

Supabase is only required when you want to use the Content Studio and persistent content management.

## 1. Create a Supabase project

Create or open your Supabase project.

## 2. Configure the database

Open the Supabase **SQL Editor** and execute:

```text
supabase-schema.sql
```

This creates the database structures required by the Content Studio.

## 3. Configure authentication

In Supabase Authentication, create the administrator account using an email address and password.

This account is used to access:

```text
/admin
```

## 4. Configure environment variables

Create a local `.env` file from the provided example:

```bash
cp .env.example .env
```

Then configure:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Restart the development server after changing environment variables.

## 5. Open Content Studio

Navigate to:

```text
http://localhost:5173/admin
```

Sign in using the administrator credentials.

---

# Data Fallback Architecture

The public portfolio is intentionally designed to remain functional even when Supabase has not been configured.

Static fallback content is maintained in:

```text
src/data.js
```

The application follows this approach:

```text
                    ┌──────────────────┐
                    │   Public Site    │
                    └────────┬─────────┘
                             │
                    Load published data
                             │
                 ┌───────────┴───────────┐
                 │                       │
          Supabase available       Supabase unavailable
                 │                       │
                 ▼                       ▼
        Published records          Static fallback
                 │                       │
                 └───────────┬───────────┘
                             ▼
                    Render portfolio
```

When published Supabase records are available, they become the primary content source.

If Supabase is unavailable or has not been configured, the portfolio falls back to the static data bundled with the application.

This keeps the public experience resilient during development and deployment.

---

# Environment Variables

Create a `.env` file locally:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Do **not** commit your `.env` file.

The repository should only contain:

```text
.env.example
```

with placeholder values.

---

# Security Notes

The Content Studio is protected through Supabase Authentication.

The public portfolio does not expose administrative controls through the main navigation.

Supabase Row Level Security and storage policies should be configured according to the included database schema before using the Content Studio in production.

Never expose:

* Supabase service-role keys
* Private API keys
* Authentication secrets
* Production credentials

in frontend source code or Git history.

---

# Deployment

The portfolio is designed for deployment on **Vercel**.

Typical production flow:

```text
GitHub
   │
   ▼
Vercel
   │
   ▼
Production Portfolio
   │
   ├── Public Experience
   │
   └── /admin → Supabase
```

For Vercel deployment, configure the required environment variables in:

```text
Project Settings → Environment Variables
```

Then deploy the project.

---

# Design Philosophy

The portfolio is intentionally built around a few principles:

### Show, don't dump.

Recruiters should understand the strongest parts of the work quickly.

### Motion should communicate.

Animations are used to create hierarchy, transitions, and interaction rather than decoration for its own sake.

### Credentials should feel tangible.

Certificates are treated as visual evidence rather than a static list of names.

### Projects should feel alive.

Live deployments, GitHub repositories, technology tags, and visual previews make each project easier to evaluate.

### Keep the interface focused.

Academic details and secondary information are progressively revealed instead of competing with the primary portfolio experience.

### Maintainability matters.

The Content Studio allows future projects and certificates to be added without repeatedly rebuilding the portfolio's source content.

---

# Current Features

* [x] Cinematic hero experience
* [x] Smooth scrolling
* [x] Scroll-driven transitions
* [x] Responsive layout
* [x] Animated skills showcase
* [x] Project showcase
* [x] Live project links
* [x] GitHub project links
* [x] Project image previews
* [x] Research and publication showcase
* [x] Recognition and achievement showcase
* [x] Animated 3D GitHub contribution city
* [x] Interactive project focus states
* [x] Categorized certificates
* [x] Animated certificate showcase
* [x] Certificate image previews
* [x] Credential focus states
* [x] Blur-to-clear visual transitions
* [x] Contact interface
* [x] Private Content Studio
* [x] Project CRUD
* [x] Certificate CRUD
* [x] Image uploads
* [x] Supabase Storage integration
* [x] Supabase Authentication
* [x] Static content fallback
* [x] Vercel-ready deployment

---

# Recruiter View

The portfolio is designed around a simple evaluation path:

```text
Identity
   ↓
About
   ↓
Technical Skills
   ↓
Selected Projects
   ↓
Credentials
   ↓
Contact
```

The goal is to let a recruiter understand **who I am, what I build, what I know, and how to contact me** without forcing them through a traditional resume-style page.

---

# Author

**Shaik Jouzia Afreen H**

BCA Student · AI Engineer · Applied AI Research · Software Systems

### Portfolio

[https://portfolio-sjha.vercel.app/](https://portfolio-sjha.vercel.app/)

### GitHub

[https://github.com/jouzia](https://github.com/jouzia)

### Portfolio Repository

[https://github.com/jouzia/Portfolio_SJHA](https://github.com/jouzia/Portfolio_SJHA)

---

## License

This project is a personal portfolio and showcase project.

© 2026 Shaik Jouzia Afreen H. All rights reserved.


**Do not put your real Supabase keys in GitHub.** The `.env.example` is fine; the actual `.env` stays local.
