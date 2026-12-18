# Ankit Verma — Developer Portfolio

A dark, responsive portfolio for **Ankit Verma**, a B.Tech Computer Science student and aspiring Full Stack MERN developer. Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Live Links

- GitHub: [ankitvermacode18-hash](https://github.com/ankitvermacode18-hash)
- LinkedIn: [ankit-verma-a1n2k3i4](https://linkedin.com/in/ankit-verma-a1n2k3i4/)
- LeetCode: [Ankit_Verma_111](https://leetcode.com/u/Ankit_Verma_111/)

## Featured Projects

- **YourCareerSathi** — AI career guidance platform · [Live](https://your-career-sathi.vercel.app) · [Code](https://github.com/ankitvermacode18-hash/YourCareerSathi)
- **ThandAlert** — Cold-wave response and safety platform · [Code](https://github.com/ankitvermacode18-hash/ThandAlert)
- **Student Management System** — Full-stack academic management system · [Code](https://github.com/ankitvermacode18-hash/StudentManagementSystem-SMS-)

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

Lint the project:

```bash
npm run lint
```

## Structure

```text
public/           favicon and resume PDF
scripts/          editable resume source (resume.html)
src/
  components/
    layout/       navbar, footer, page background, scroll progress
    sections/     hero, about, skills, projects, education, profiles, contact
    ui/           buttons, brand, form fields, section headings, reveal animations
    visuals/      animated code window
  data/           portfolio content and links
  hooks/          active-section tracking
  utils/          accent colors and shared button styles
```

## Resume

`public/resume.pdf` is a one-page A4 resume generated from `scripts/resume.html`. To regenerate it, open the HTML file in Chrome and print to PDF with A4 paper, default margins, and background graphics enabled.

## Notes

- The contact form validates input in the browser only. It does not send email and intentionally says so; visitors can copy their message and reach out via LinkedIn or GitHub.
- Project live-demo buttons are disabled where no deployed URL exists.
- No photos or fabricated ratings are used; profile initials and verified links are used instead.
