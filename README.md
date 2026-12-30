# Roaa Alswidany - Portfolio

Personal portfolio showcasing full-stack, QA, and DevOps work.

**Live**: [portfolio-rose-zeta-25.vercel.app](https://portfolio-rose-zeta-25.vercel.app/)

## Tech Stack

- **Framework**: React 19 + Vite 6
- **Routing**: React Router 7
- **Styling**: CSS design tokens + custom CSS (no framework)
- **Icons**: react-icons
- **Email**: EmailJS
- **Fonts**: Instrument Serif, Inter, JetBrains Mono, IBM Plex Sans Arabic

## Features

- Light / Dark theme toggle (persisted in localStorage, respects OS preference)
- English / Arabic toggle with full RTL support
- Fully responsive (mobile-first, 375px to 1440px)
- Featured projects grid driven by a single data file
- Contact form via EmailJS
- Design tokens system - rebrand the entire site from one CSS file
- Accessible: focus rings, aria labels, reduced-motion support

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Building

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  Components/
    data/data.jsx        <- Project cards (edit to add/modify projects)
    Footer/
    Hero/
    NavBar/
  Pages/
    About.jsx / .css
    Contact.jsx / .css
    Education.jsx / .css
    Home.jsx
    Projects.jsx / .css
  data/
    content.js           <- All site text (EN + AR)
    flagships.js         <- Featured project data
  styles/
    tokens.css           <- Design tokens (colors, spacing, typography)
  assets/image/          <- Project images (project1-8.jpg)
  App.jsx                <- Root layout
  main.jsx               <- Entry point
  index.css              <- Global styles
```

## How to Add a New Project

1. Add image to `src/assets/image/` (or `public/projects/`)
2. Open `src/Components/data/data.jsx`
3. Import the image at the top and add an object to the array:

```js
import myProject from "../../assets/image/myproject.jpg";

// inside the projects array:
{
  id: 10,
  title: "My New Project",
  description: "One-line summary",
  images: myProject,
  framework: ["React"],
  languages: ["TypeScript"],
  link: "https://live-demo.com",
  repo: "https://github.com/..."
}
```

No JSX changes needed - the grid renders from data.

## How to Edit Text

All site text lives in `src/data/content.js`:

- `en` - English strings
- `ar` - Arabic strings

Edit either section to update About, Experience, Contact, and shared labels.

## Design System

Change `src/styles/tokens.css` to update colors, spacing, fonts, shadows - and every component across the site updates automatically.

Light and dark palettes live in `:root` and `[data-theme="dark"]`.

## Contact

- **Email**: roaaswidany@gmail.com
- **GitHub**: [@roaaalswidany](https://github.com/roaaalswidany)
- **LinkedIn**: [roaa-alswidany](https://www.linkedin.com/in/roaa-alswidany)

## License

Personal project - content and design (c) Roaa Alswidany. Code available for reference.

## Design details

- **Typography**: Instrument Serif (headings) + Inter (body) + JetBrains Mono (technical) + IBM Plex Sans Arabic (RTL)
- **Color system**: Emerald Editorial — light (#fafaf7 bg) and dark (#0a0f0a bg), green accent (#166534 / #4ade80)
- **Editorial touches**: section numbering (01/02/03/04), subtle grain texture, italic accents in headings
- **Hero**: typographic — no profile photo, large serif headline, technology chips, social links
- **Projects**: featured split (3 highlighted cards) + more work (6 cards)
- **Back to top** button appears on scroll
- **404 page**: custom, matches site design
- **Open Graph image**: `public/og-image.svg` (1200×630) — appears when sharing on social
- **Accessibility**: keyboard nav, focus rings, reduced-motion respect, aria labels