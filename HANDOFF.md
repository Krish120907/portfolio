# Portfolio Project Handoff & Status

## Overview
This document tracks current progress and instructions for building Krish Maurya's portfolio website.

## Tech Stack
- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP + ScrollTrigger
- **Hosting Target**: Vercel

## Status of Components
- [x] `index.html` configured with meta tags and favicon
- [x] `tailwind.config.ts` & `postcss.config.js` set up with custom color palette (Indigo `#6c63ff`, Cyan `#00b4d8`, Amber `#f4a261`, Base `#0a0a0f`)
- [x] `src/index.css` configured with base styling, animations, and custom utility classes
- [x] `src/data/pinnedProjects.ts` populated with `ChalSmooth`, `Big-O`, and `Offline LLM Policy Gap Analyzer`
- [x] `src/hooks/useGitHubRepos.ts` created to fetch dynamic repos from `https://api.github.com/users/Krish120907/repos`
- [x] `src/hooks/useActiveSection.ts` for section tracking
- [x] `src/components/Navbar.tsx`
- [x] `src/components/Hero.tsx` (Typewriter effect, particles, gradient text, GSAP entrance)
- [x] `src/components/About.tsx` (SPPU student info, Linus Torvalds inspiration, open source/Linux focus)
- [x] `src/components/Skills.tsx` (Category badges & pills)
- [x] `src/components/Projects/ProjectCarousel.tsx` (Interactive carousel for pinned projects)
- [x] `src/components/Projects/RepoCard.tsx` (Dynamic GitHub repo cards with language colors & stars)
- [x] `src/components/Projects/Projects.tsx` (Combines pinned carousel + GitHub API grid)
- [x] `src/components/Experience.tsx` (Timeline layout with animated progress line)
- [x] `src/components/Certifications.tsx` (My Job Grow, Google Python, SIH, Avishkar)
- [x] `src/components/Contact.tsx` (Direct Gmail link, GitHub, LinkedIn)
- [x] `src/components/Footer.tsx`
- [x] `src/App.tsx` and `src/main.tsx` wired together

## Current In-Progress Task
- `npm install` running to install dependencies (`react`, `gsap`, `tailwindcss`, etc.).
- Next: Run `npm run build` to verify compilation and resolve any typing/bundling issues.
- Next: Commit code to git and verify dev server preview.
