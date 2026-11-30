# Uzma Afzal – Developer Portfolio

A responsive developer portfolio styled with **Tailwind CSS**, built with semantic HTML5 and vanilla JavaScript (ES6+).

**Sections:** Header, Hero, About, Skills grid, Featured projects (working demo popups), Resume (CV viewer and PDF download), Contact, Footer.
**Features:** mobile-first layout (Flexbox and CSS Grid), dark/light theme toggle, smooth scrolling, hamburger menu, project modals.

## Project structure

```
index.html            the site (Tailwind utility classes, CV and photo embedded)
styles.css            compiled Tailwind CSS (generated, already included)
src/input.css         Tailwind entry file (@tailwind base, components, utilities)
tailwind.config.js    Tailwind configuration (dark mode, fonts)
package.json          Tailwind dependency and build scripts
resume.pdf            standalone copy of the CV
```

## Deploy on GitHub and Hostinger 

1. Create a new repository on GitHub. Upload **all files in this folder** (keep the `src` folder) to the root of the repo.
2. Go to vercel.com, sign in with GitHub and choose **Add New → Project**, then import the repository.
3. Leave **Framework Preset** as "Other" and leave the build settings empty (`styles.css` is already built).
4. Click **Deploy**. Your live link looks like `https://your-repo.vercel.app`.

Vercel redeploys automatically every time you push a change to GitHub.

## Editing the styles

```bash
npm install
npm run watch    # rebuilds styles.css while you edit index.html
npm run build    # one-time minified build
```
