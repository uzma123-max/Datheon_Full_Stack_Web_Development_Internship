# Datheon Full Stack Web Development Internship

Projects built by **Uzma Afzal** during the Full Stack Web Development internship at Datheon, using HTML5, CSS3, Tailwind CSS and vanilla JavaScript (ES6+).

**Live portfolio:** https://receptive-azure-sardine-68.hostingersite.com/

## Projects

| # | Project | What it is | Live demo |
|---|---------|-----------|-----------|
| 1 | **Developer Portfolio** | Responsive personal portfolio with About, Skills, Projects, Resume and Contact sections | [Open](https://receptive-azure-sardine-68.hostingersite.com/) |
| 2 | **Taskflow – Task Manager** | Task manager to add, edit, complete and delete tasks | _add link after deploying_ |
| 3 | **MarketLane Store** | Online store front-end built with HTML, CSS and JavaScript | _add link after deploying_ |

### 1. Developer Portfolio
- Mobile-first layout with Flexbox and CSS Grid
- Dark / light theme toggle
- Smooth scrolling and hamburger menu
- Project demo popups (modals)
- CV viewer with PDF download

### 2. Taskflow – Task Manager
- Add, edit, complete and delete tasks
- Categories (Work, Personal, Study, Other) and due dates with overdue highlighting
- Search, status filter (All / Active / Completed) and category filter
- Drag-and-drop reordering
- Progress bar and light / dark theme
- Tasks are saved in the browser with `localStorage`, so they stay after a refresh

### 3. MarketLane Store
- Online store front-end built with HTML, CSS and JavaScript

## Project structure

```
index.html            portfolio (Tailwind utility classes)
styles.css            compiled Tailwind CSS (generated, already included)
input.css             Tailwind entry file
tailwind.config.js    Tailwind configuration (dark mode, fonts)
package.json          Tailwind dependency and build scripts
resume.pdf            standalone copy of the CV
taskflow/
  index.html          Taskflow task manager
marketlane/
  index.html          MarketLane store
```

## Run locally

No build step is needed to view the projects. Download the repository and open any `index.html` in your browser.

To change the portfolio styles:

```
npm install
npm run watch    # rebuilds styles.css while you edit index.html
npm run build    # one-time minified build
```

## Deployment

- **Portfolio:** hosted on Hostinger (files uploaded to `public_html`).
- **Taskflow and MarketLane:** static pages, so they can be hosted for free on Vercel or GitHub Pages. Import this repository, keep the framework preset as "Other" and leave the build settings empty.

## Author

**Uzma Afzal** – Aspiring Full Stack Developer, Multan, Pakistan
Portfolio: https://receptive-azure-sardine-68.hostingersite.com/
