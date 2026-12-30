# Jetnetix Design Analysis & Academy Prompt Report

This report analyzes your current company website's theme, colors, typography, and frontend architecture, and provides a structured system prompt that you can feed into a coding assistant to build your new **Earning Academy** module matching your website's exact styling.

---

## 1. Core Technical Architecture
- **Framework**: Next.js 16.2.2 (using App Router features with React 19).
- **CSS Engine**: Tailwind CSS v4 (`@import "tailwindcss";` and `@theme inline { ... }` custom theme extensions).
- **Animations**: Framer Motion (for custom hover effects, interactive cards, overlays, and floating page elements) and GSAP.
- **Icons**: Lucide React.
- **Components**: Shadcn UI (with Radix primitives).

---

## 2. Jetnetix Design System & Style Tokens

### A. Color Palette
Your theme utilizes OKLCH values for core shadcn variables and specific hex codes for custom theme colors:

| Theme Variable | Light Mode Value | Dark Mode Value | Usage / Notes |
| :--- | :--- | :--- | :--- |
| `background` | `oklch(1 0 0)` (White) | `oklch(0.145 0 0)` (Deep Charcoal / Jet Black) | Overall page layout background |
| `foreground` | `oklch(0.145 0 0)` (Dark Gray) | `oklch(0.985 0 0)` (Ice White) | Primary text color |
| `--orange1` / `--red1` | `#f41f11` / `#ef4343` | `#f41f11` / `#ef4343` | Primary brand accent color (Neon red-orange) |
| `--purple3` | `#6A4DFF` | `#6A4DFF` | Secondary accent color |
| `--pink1` | `#FFB1AC` | `#FFB1AC` | Soft highlighting / border elements |
| `--dark3` | `#120402` | `#120402` | Used for strong dark text / button states |

### B. Neon & Glow Gradients
* **Core Branding Header Gradient**:
  ```css
  bg-[linear-gradient(103.13deg,#F700FF_10.35%,#FEECFF_32.76%,#F41F11_55.17%,#FEECFF_100%)] bg-clip-text text-transparent
  ```
  *(A striking gradient blending Neon Magenta, Pastel Light-Pink, Red-Orange, and White).*
* **Card Glow Shadow** (Inner/Outer Crimson Glow):
  ```css
  shadow-[0px_16px_28px_-10px_#F41F11_inset,0px_12px_0px_-6px_#F41F11_inset]
  ```
* **Card Overlays**:
  ```css
  bg-[#12020280] backdrop-blur-lg border border-white/20
  ```

### C. Typography
- **Primary Font**: `Plus Jakarta Sans` (loaded via local font file `/font/PlusJakartaSans-Variable.ttf` and mapped to CSS variable `"JatkartaSans"`).
- Applied globally using:
  ```css
  html, body, p, h1, h2, h3, h4, h5, h6, button, a, span {
    font-family: "JatkartaSans", sans-serif !important;
  }
  ```

### D. Interactive Button Elements
Your codebase defines a primary button style named `.lightButton`:
* **Base styling**: White background, rounded corners (`rounded-[8px]` or `16px`), glassmorphic backdrop-filter.
* **Hover state**: Gradients to soft peach/orange, translates up, increases size, and projects a deep orange shadow:
  ```css
  .lightButton {
    background: white;
    color: #120402;
    transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, filter 0.3s ease;
  }
  .lightButton:hover {
    background: linear-gradient(96.17deg, #ffe5e2 0%, #ff8a82 100%);
    box-shadow: 0 10px 30px rgba(255, 120, 110, 0.35);
    transform: translateY(-2px) scale(1.02);
    filter: brightness(1.03);
  }
  ```

---

## 3. The Earning Academy Page Prompt
*You can copy and paste the prompt below directly into any AI workspace (or use it with me) when you are ready to generate the Earning Academy page.*

```markdown
Build a modern, high-converting "Earning Academy" page for our website. The academy focuses on training students to build scalable software solutions, master AI tools, launch startups, and secure global high-paying clients.

This must be integrated into our existing Next.js 16 (App Router) + Tailwind CSS v4 codebase. 
Create the page at `src/app/academy/page.js` and split standard UI sections into component files inside `src/components/Academy/`.

### 1. Style & Design Guidelines (MUST Match Exactly)
- **Typography**: Apply our global font-family "JatkartaSans", sans-serif.
- **Background & theme**: Use a sleek, immersive dark theme.
  - Page background: `bg-[var(--dark10)]` (#080707) or `bg-[var(--dark3)]` (#120402)
  - Card/Overlay background: Glassmorphic cards with `bg-[#12020280] backdrop-blur-lg border border-white/10` or border with `border-[#FFFFFF0F]`
- **Theme Accents & Highlights**:
  - Main accent color: `#F41F11` (Red/Orange, `--orange1`)
  - Gradient Header styling: `bg-[linear-gradient(103.13deg,#F700FF_10.35%,#FEECFF_32.76%,#F41F11_55.17%,#FEECFF_100%)] bg-clip-text text-transparent`
  - Neon shadow glow for interactive panels: `shadow-[0px_16px_28px_-10px_#F41F11_inset,0px_12px_0px_-6px_#F41F11_inset]`
- **Buttons**:
  - Primary button: Use the class `.lightButton` (which has built-in translate, glow, and peach/pink gradient hover effect).
  - Secondary button: Glassmorphism border button `bg-[rgba(77,64,61,0.25)] backdrop-blur-[10px] border border-white/20 hover:bg-[rgba(77,64,61,0.35)]`.
- **Icons**: Use `lucide-react`.
- **Animations**: Use Framer Motion (`framer-motion`) for viewport animations (fade-in, slide-up, floating micro-interactions).

### 2. Page Sections & Layout Requirements
Make the layout extremely premium with the following sections:

1. **Hero Section (`Hero.jsx`)**:
   - Left side: A header combining crisp white text with the gradient text: "Where Talent Turns into Scalable Tech Careers".
   - Subtitle outlining: "Learn SaaS development, AI integration, and freelancing from professionals with over a decade of UK/US agency experience."
   - Two CTA buttons: "Apply to Join" (using `.lightButton`) and "Watch Academy Intro" (glass button with a Lucide `Play` icon).
   - Right side: Floating glass cards showcasing key stats: "100+ Graduated", "Active Mentors", and lists showing academy highlights (using simple animated list structures).
   
2. **Learning Tracks / Curriculum Grid (`Tracks.jsx`)**:
   - Title: "Industry-Ready Learning Tracks"
   - Display 3 major learning programs in a grid:
     1. *Full-Stack SaaS Developer* (React/NextJS, Prisma, databases, API designs).
     2. *AI Solutions Engineer* (LLM Integrations, Agentic systems, prompt orchestration).
     3. *Global Freelancing & Sales* (Client acquisition, agency modeling, contract closing).
   - Each program must be a glass-card with subtle hover scaling, showcasing skills, durations, and tools (Lucide icons).

3. **Perks & Features (`Perks.jsx`)**:
   - Title: "Why Join Jetnetix Academy?"
   - A grid of features with sleek icons:
     - *Live Agency Projects* (Work on real projects client-facing).
     - *1-on-1 Mentorship* (Direct review from founders and senior devs).
     - *Alumni Network / Private Discord* (Build connections with high earners).
     - *Internship Opportunities* (Top performers get direct job offers at Jetnetix).

4. **Pricing / Application Card (`Apply.jsx`)**:
   - Title: "Invest in Your Future"
   - A clean pricing or "Apply Now" card featuring:
     - Clear tuition outline.
     - Criteria for selection (e.g. basic coding logic, commitment).
     - Detailed application form/modal link so students can submit details.

5. **FAQ Section (`Faq.jsx`)**:
   - A simple accordion detailing class timing, prerequisite, and refund policy, using dark backgrounds.

### 3. File Structure
Create:
- `src/app/academy/page.js` - Main layout combining Header, AcademyHero, Tracks, Perks, Apply, FAQ, and Footer.
- `src/components/Academy/AcademyHero.jsx`
- `src/components/Academy/Tracks.jsx`
- `src/components/Academy/Perks.jsx`
- `src/components/Academy/Apply.jsx`
- `src/components/Academy/Faq.jsx`

All files should follow React 19 standards, and Client Components must include the `'use client'` directive.
```
