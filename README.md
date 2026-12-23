# Faheem ud Din — Portfolio

Personal portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

Live: https://faheem112109.github.io/

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Updating content

Everything (text, skills, projects, links, education) lives in **`src/data/portfolio.js`**.

- **Project links:** fill `liveUrl` / `githubUrl`. Empty links show a disabled "soon" button.
- **LinkedIn:** set `socials.linkedin`.
- **Photo:** add `public/profile.jpg` and set `profileImage: '/profile.jpg'`.
- **CV:** `public/cv.html` is a printable CV (Save as PDF). To use your own PDF, add it to `public/` and change `cvUrl`.
- **Contact form:** delivered by [FormSubmit](https://formsubmit.co) to the email in `profile.email`.
  The first message triggers an "Activate Form" email — click it once and later messages arrive normally.

## Deploy

Every push to `main` rebuilds and publishes the site via `.github/workflows/deploy.yml`.

## Structure

```
src/
  data/portfolio.js        content & links
  components/ui/           Button, Card, Section, Reveal, Tag, icons
  components/layout/       Navbar, Footer
  components/sections/     Hero, About, Skills, Projects, Experience, Education, Services, Contact
public/                    favicon, cv.html, robots.txt, sitemap.xml
```
