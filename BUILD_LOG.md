# Build log

## 2026-12-01 — Landing page v1
- Extracted text/images from company profile PDF; built transparent logo (dark + light).
- Built `index.html`, `styles.css`, `main.js`.
- Sections: hero (4-panel reveal per reference video) → statement + count-up stats → products (18, list + sticky preview) → installation → foundation/leadership → factories → projects → client voices → contact/footer.
- Verified in browser at 1440px: hover reveal, click expand, next-circle swap, collapse, no console errors.
- Fixed: scroll restoration jumping page on reload (`history.scrollRestoration='manual'`).
- Not verified: mobile layout, real touch, Safari/Firefox.

## 2026-12-01 — v2 (Flowform-style hero/nav, shorter page)
- New full-bleed photo hero with outlined pill/hatch shapes in headline; glass pill nav (turns solid after hero, active-section highlight).
- Added overlapping bento panel (about, durability, factories, installation, countries).
- Video-style 4-panel section kept, moved below products as "About" (78svh, rounded).
- Removed statement/stats, installation, foundation, factories sections; page height ~13 → 5.7 screens.
- Type scale reduced (body 15px, section heads ≤44px, hero ≤82px).
- Verified at 1440px: no console errors. Mobile untested.

## 2026-12-01 — v2.1
- Products trimmed to 6 featured (Vito, Vero, Stone Boards, Nex Clad, Flexi Stone, Aero) with "Request the full catalogue" link; list now hover/click only, preview no longer sticky.
- Added compact Foundation section: vision/mission/values + founder portraits.
- Verified at 1440px, no console errors.
