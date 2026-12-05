# MJH Code · Digital Agency

The site of MJH Code, a digital agency in Gaziantep led by Mohammed (Arabic / English / Turkish): a 3D hero, one ordered list of projects with a short looping clip from inside each one, a case page per project, and an About page with a one-minute intro film.

- Pages: `index.html` (home), `projects.html` (all projects in one list), `work.html?id=...` (project case page), `about.html` (who we are, with the intro film).
- The intro film has one version per language: `assets/about/mjh-intro-ar.mp4` (original Arabic voice), `mjh-intro-en.mp4` and `mjh-intro-tr.mp4` (translated on-screen text and voice-over). The page swaps the file when the language changes.
- Some projects (internal systems and tools) have no public link; their case pages show screenshots and an explanation only.
- No frameworks. The hero is one screen: the headline over a light looping video of a lit mechanical keyboard built in three.js and rendered offline; it plays only while on screen. ?hero=off or data-saver shows a still image. The interactive motion samples and everything else are generated in code.
- Nothing off-screen runs: videos load only when they approach the viewport, pause when hidden and are released when far away; posters stand in under `prefers-reduced-motion` or data-saver.
- SEO: per-page title and description, canonical and hreflang links (ar / en / tr), Organization structured data, and `sitemap.xml`.
- The layout stays left-to-right in all languages; Arabic text is ordered right-to-left inside its own block.

Text, links and the project list live in `js/content.js`; per-project explanations in `js/cases.js`.

Designed and developed by Muhammed Elhuseyin.
