# Santhosh — Interactive Developer Portfolio

Editorial developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, Lucide React, and Three.js.

## Personalization & Editable Placeholders

All personal details, project links, and timeline periods are centralized so you can update them without touching component logic:

- `src/data/profile.js`: Add your real `email`, `github.url`, `linkedin.url`, and optional `instagram.url` inside `PROFILE.contact`.
- `src/data/projects.js`: Add real `githubUrl` links and replace `screenshotNote` / add screenshots in `src/assets/` when available.
- `src/data/timeline.js`: Replace the `[... — Editable]` period placeholders with your exact academic years.
- `src/components/Contact.jsx`: Connect a form backend (e.g., Formspree or EmailJS) when ready to accept live browser submissions.

## Running Locally

1. Ensure [Node.js LTS](https://nodejs.org/) (`node` & `npm`) is installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
