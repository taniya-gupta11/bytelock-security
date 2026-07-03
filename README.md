# ByteLock Security

Professional cybersecurity company website built with Next.js, TypeScript, and Tailwind CSS.

## Overview

ByteLock Security provides web application penetration testing, mobile application penetration testing, network security testing, API security testing, vulnerability assessment, reporting, and remediation support.

This is a frontend-only marketing website with no backend or API integrations.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **React 19**

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home page with hero, services preview, process overview, and case studies |
| `/services` | Full list of security services |
| `/how-it-works` | Five-step penetration testing process |
| `/case-studies` | Client success stories |
| `/about` | Company mission, values, and team |
| `/blog` | Security articles and insights |
| `/contact` | Contact form with frontend validation |

## Project Structure

```
bytelock-security/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles & theme
│   ├── services/
│   ├── how-it-works/
│   ├── case-studies/
│   ├── about/
│   ├── blog/
│   └── contact/
├── components/             # Reusable UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ServiceCard.tsx
│   ├── ProcessStep.tsx
│   ├── CaseStudyCard.tsx
│   ├── BlogCard.tsx
│   ├── ContactForm.tsx
│   └── CTASection.tsx
├── lib/
│   └── data.ts             # Shared content data
└── next.config.ts          # Security headers configuration
```

## Features

- Dark cybersecurity theme with cyan/blue accents
- Responsive mobile-first design
- SEO metadata on all pages
- Security headers (X-Frame-Options, CSP-related headers, HSTS, etc.)
- Contact form with frontend validation and success message
- Reusable component architecture

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

Private project — all rights reserved.
