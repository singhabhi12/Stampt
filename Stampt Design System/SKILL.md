---
name: stampt-design
description: Use this skill to generate well-branded interfaces and assets for Stampt, a mobile-first app that turns personal photos into vintage illustrated postage stamps. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

Key things to know:
- Font: Novela Display Regular (assets/fonts/) for display/stamp labels; DM Sans (Google Fonts) for UI
- Colors: warm off-white base (#F7F2E9), near-black ink (#1C1810), four ink families (Forest, Terracotta, Indigo, Sepia) — see tokens/colors.css
- The core UI motif: CSS mask perforated stamp edges, 3px raised box-shadow buttons with translateY press animation
- Paper grain texture on body::before at ~3% opacity — NEVER over stamp images
- No emoji, no gradients, no glassmorphism

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts or production code, depending on the need.
