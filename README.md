# Aakash Dutta · Creative Developer & Motion Editor

The site includes five featured projects, three Lab entries, an email contact form and a privacy page. The design is inspired by [Divyansh Verma’s portfolio](https://www.madebydivyansh.com/) and its [Framer Gallery entry](https://www.framer.com/community/gallery/madebydivyansh/).

[View the live portfolio](https://aakash-dutta-portfolio.vercel.app/)

## Run locally

Use Node.js 18 or later. No external dependencies are required.

```sh
npm start
```

Visit http://localhost:3000. Restart the server after editing. Run `npm run build` from this directory for a static build in `dist/`. For Vercel, use the repository root and serve `dist/`.

## Edit the site

- `content.mjs` contains the profile, services, project descriptions and links.
- `assets/projects/` contains covers, stills and films grouped by project ID.
- `build.mjs` renders the pages and `style.css` controls layout and typography.
- `motion.js` runs the opening stack and work gallery. `coast.js` draws the seaside scene. `site.js` handles navigation, clocks, animation and contact details.

The form uses a Vercel function. Configure RESEND_API_KEY and RESEND_FROM (verified sender) before deployment. Test with vercel dev. There is no form database or analytics script. The project media comes from [@Aakshcodes](https://github.com/Aakshcodes) and the live builds linked on the project pages. Font licenses for Bricolage Grotesque and IBM Plex Mono are in `assets/fonts/`.

## Motion controls

The project carousel automatically advances every 4.6 seconds while in view. Drag, swipe, use a horizontal trackpad gesture or press the arrow keys to change projects. Hover over a cover to hold it or use the pause button to stop rotation. The hero and gallery use a local copy of [GSAP 3.13.0](https://gsap.com/standard-license/) in `assets/vendor/`.

Use the moon or sun button to change the time of day in the footer. Tap the scene for fireworks during playback. Reduced motion starts both the scene and gallery paused.
