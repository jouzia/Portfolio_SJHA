export const profile = {
  name: "Shaik Jouzia Afreen H",
  tagline: "AI Engineer · Applied AI Research · Software",
  statement: "I build and evaluate AI systems, develop practical software, and document what the evidence actually supports.",
  email: "jouziaafreenh@gmail.com",
  github: "https://github.com/jouzia",
  linkedin: "",
  resume: "https://drive.google.com/file/d/1fDKhJOFV3OXMgudhoVGA3U0IfcOEgThi/view?usp=sharing",
};

export const about = [
  {
    label: "AI SYSTEMS",
    title: "I build beyond the prompt.",
    body: "My strongest work sits around Generative AI, agentic workflows, evaluation, retrieval, and practical AI applications that are meant to become real products.",
  },
  {
    label: "SOFTWARE",
    title: "From architecture to interface.",
    body: "I work across React, Next.js, Python, APIs, databases, deployment, and the interaction layer — closing the gap between a technical idea and something people can actually use.",
  },
  {
    label: "CREATIVE TECHNOLOGY",
    title: "Function should still feel alive.",
    body: "I care about motion, typography, visual hierarchy, and playful interaction. The goal is not decoration; it is making technology easier and more memorable to experience.",
  },
];

export const skillRows = [
  ["AI & Intelligent Systems", ["Generative AI", "AI Applications", "Multi-Agent Systems", "Prompt Engineering", "LLM Integration", "Python"]],
  ["Software Development", ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"]],
  ["Data & Analytics", ["Python", "Excel", "Data Visualization", "Dashboards", "Analytics", "Plotly"]],
  ["Backend & Infrastructure", ["Supabase", "PostgreSQL", "APIs", "Vercel", "Git", "GitHub"]],
  ["Creative Technology", ["UI Design", "Graphic Design", "Framer Motion", "Interactive Experiences", "Responsive Design"]],
];

const projectLive = {
  bud: "https://bud-iy757p0bf-jouzias-projects.vercel.app/",
  openenv: "https://open-env-core-cbz1bhd1g-jouzias-projects.vercel.app/",
  mcp: "https://mcp-oja4y7ne4-jouzias-projects.vercel.app/",
  portfolio: "https://jouziaportfolio.vercel.app/",
};

export const projects = [
  {
    id: "bud-ai",
    title: "BUD AI",
    category: "AI / MULTI-AGENT",
    description: "A production-oriented AI learning ecosystem combining specialized agents, intent routing, adaptive learning modes, persistent memory and reward-driven study interactions.",
    tags: ["Next.js", "React", "Python", "Gemini", "LangChain", "Multi-Agent"],
    github: "https://github.com/jouzia/Bud-AI",
    live: projectLive.bud,
    num: "01",
  },
  {
    id: "openenv",
    title: "OPENENV",
    category: "AI / AGENT EVALUATION",
    description: "A stateful benchmark environment for evaluating educational AI agents across multi-step tasks, memory, reasoning, efficiency and adaptive complexity.",
    tags: ["Python", "AI Agents", "Benchmarking", "Memory", "Pydantic", "Plotly"],
    github: "https://github.com/jouzia/OpenEnv-Core",
    live: projectLive.openenv,
    num: "02",
  },
  {
    id: "mcp",
    title: "WEB PERCEPTION MCP",
    category: "AI / AUTOMATION",
    description: "An AI-powered web perception and browser automation experiment using Model Context Protocol architecture, structured website perception and headless browser execution.",
    tags: ["Next.js", "TypeScript", "Python", "MCP", "Notte", "Patchright"],
    github: "https://github.com/jouzia/MCP",
    live: projectLive.mcp,
    num: "03",
  },
  {
    id: "portfolio",
    title: "THE PORTFOLIO",
    category: "FRONTEND / CREATIVE TECH",
    description: "A continuously evolving portfolio rebuilt around cinematic scroll, live project previews, moving skill systems and an interactive credential gallery.",
    tags: ["React", "Vite", "Framer Motion", "CSS", "Vercel"],
    github: "https://github.com/jouzia/Portfolio",
    live: projectLive.portfolio,
    num: "04",
  },
];

const drive = (id) => `https://drive.google.com/file/d/${id}/preview`;
const driveImage = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;

export const certifications = [
  { id: "p1", title: "Software Engineering Job Simulation", issuer: "JPMorgan Chase & Co.", date: "2026-04", category: "Development", url: drive("12cLWOpNpl1x4UyqEyKJalXaaq9oTXDOh"), image: driveImage("12cLWOpNpl1x4UyqEyKJalXaaq9oTXDOh") },
  { id: "p2", title: "Google Cloud Gen AI Academy (Cohort 2)", issuer: "Google Cloud", date: "2026-05", category: "AI", url: "https://hack2skill.com/dashboard" },
  { id: "p3", title: "Student Ambassador Program (Shortlisted)", issuer: "Google", date: "2026-05", category: "Programs", url: drive("1wmO19fBSfKB7NZ5hxsYe-4fxHWowp0sB"), image: driveImage("1wmO19fBSfKB7NZ5hxsYe-4fxHWowp0sB") },
  { id: "p4", title: "Machine Learning Specialization", issuer: "DeepLearning.AI", date: "2024-08", category: "AI", url: drive("1cFLhjQNdAcB0OtP8LsNzLjwwH78i0heJ"), image: driveImage("1cFLhjQNdAcB0OtP8LsNzLjwwH78i0heJ") },
  { id: "p5", title: "Generative AI with LLMs", issuer: "AWS", date: "2024-06", category: "AI", url: drive("1SE0SUcRWJlF3rNo62zbdBSMNNhp7s1AT"), image: driveImage("1SE0SUcRWJlF3rNo62zbdBSMNNhp7s1AT") },
  { id: "p6", title: "Prompt Engineering for Developers", issuer: "DeepLearning.AI", date: "2024-07", category: "AI", url: drive("12710ftL_9DYO_5p2vHtQ_ZMYgDXqVz5U"), image: driveImage("12710ftL_9DYO_5p2vHtQ_ZMYgDXqVz5U") },
  { id: "p7", title: "Neural Networks and Deep Learning", issuer: "DeepLearning.AI", date: "2024-09", category: "AI", url: drive("12S0PW21md3c6jvuPrRGwIulPxBSMP3jh"), image: driveImage("12S0PW21md3c6jvuPrRGwIulPxBSMP3jh") },
  { id: "p8", title: "Google Data Analytics", issuer: "Google", date: "2024-03", category: "Data", url: drive("1i3EQPKPM9Cdq1bU1IJo_asDLZ9wNZYFq"), image: driveImage("1i3EQPKPM9Cdq1bU1IJo_asDLZ9wNZYFq") },
  { id: "p9", title: "AI Fundamentals & Data Science", issuer: "IBM", date: "2025-12", category: "AI", url: drive("12p7KjLyhLFVpBemdKFuX6pAkgdcV0Duh"), image: driveImage("12p7KjLyhLFVpBemdKFuX6pAkgdcV0Duh") },
  { id: "p10", title: "Python for Data Science", issuer: "IBM", date: "2023-11", category: "Data", url: drive("1i6OKC8ZDbrLFFtlz7kk5W9vAc-TNJSMz"), image: driveImage("1i6OKC8ZDbrLFFtlz7kk5W9vAc-TNJSMz") },
  { id: "p11", title: "HR Analytics Specialization", issuer: "UCI", date: "2025-06", category: "Data", url: drive("1iNbePy2LbHlokkI6lSvZNtM9H8yffC23"), image: driveImage("1iNbePy2LbHlokkI6lSvZNtM9H8yffC23") },
  { id: "p12", title: "Graphic Design Specialization", issuer: "Adobe", date: "2024-09", category: "Creative", url: drive("1iT-oLoKQOgL1hfMiDS1EXEXaygydrgM1"), image: driveImage("1iT-oLoKQOgL1hfMiDS1EXEXaygydrgM1") },
];

export const peakThought = "The best technology should not only work. It should make someone want to keep exploring.";
