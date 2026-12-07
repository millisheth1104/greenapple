# Project memory — Greenapple landing page

## Knowledge base
- Client: Greenapple Limited, architectural surfaces manufacturer (est. 2010, Mumbai). Source: `Greenapple_LTD Company Profile.pdf`.
- Founders: Mr. Pranav Sanghvi (Founder & MD), Mrs. Jeenal Sanghvi (Co-Founder & Director).
- Contact: info@greenapple.ltd · +91 98200 80763 · @greenapple.ltd · Wadala, Mumbai 400037 (corporate A-164, display A-140/141).
- Stats: 2,000+ projects, 18 categories, 18+ patents, 500+ clients, 15+ countries, 650+ production team. Factories: Morbi, Jaipur, Gurgaon, Nashik, Ahmedabad.
- Brand colours (from logo): lime #A8CF45, forest #185743.

## Design decisions
- No gradients (user requirement). Flat tints only over photos.
- Fonts: Jost (UI, light) + Instrument Serif italic accents.
- Hero = Flowform-style photo hero + glass pill nav (v2). Video-style 4-panel section kept as "About" below products.
- User wants short page and small type: keep body 15px, headings ≤44px.
- Reference images given: RealestateRoyal, Flowform (rounded panels, list + sticky preview).

## Stack / run
- Static: `index.html`, `styles.css`, `main.js`; GSAP 3.12.5 + ScrollTrigger (cdnjs), Lenis 1.1.13 (jsdelivr).
- Serve: `python -m http.server 5173` (see `.claude/launch.json`).
- Images in `img/` (webp, extracted from PDF; low-res ~400–1000px). `assets/` = scratch extraction, safe to delete.

## Open items
- Replace PDF-extracted images with high-res originals.
- Project→location mapping from PDF layout is inferred; "Krishna Raj" omitted (unclear location).
- Mobile pass done 2026-12-07 (375px verified in emulation); real touch device, Safari/Firefox, 320px still untested.

## Mobile notes
- Touch/≤800px: About panels become a static 2×2 grid; heading is in flow (`.head{order:-1}`), overlay expand still works.
- ≤760px nav turns into frosted bar when `.solid`.

## Pages
- `about.html` (animated) + `about.css` + `about.js`; shares styles.css. User rejected static about page — wants premium, scroll-driven motion, elements moving. Story paragraph is my paraphrase; client to review. Factory state names (Gujarat etc.) added by me from city knowledge.
- Client portraits live in img/client-{jayendra,sunil,saurabh,vivek}.webp (cropped from PDF page 15). Company profile PDF sits in the parent greenapple folder, outside the repo.
