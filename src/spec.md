# Specification

## Summary
**Goal:** Deliver a single-page, mobile-optimized 3D cricket cinematic scene (bat/ball contact moment) with a minimal overlay UI, a Quality/Performance toggle, and saved user preferences via a small Motoko API.

**Planned changes:**
- Build a mobile-friendly 3D scene showing a star batsman, bat, and ball at contact, set in a modern evening floodlit stadium with softly blurred crowd background.
- Implement a close third-person, slight low-angle “hero” camera with shallow depth of field that keeps the batsman and contact point readable on phone screens.
- Apply mobile-friendly realistic materials/details: natural face (non-uncanny), subtle sweat and eye reflections, realistic beard/hair, jersey folds with simplified logos, and a cricket ball with visible seam plus subtle rotation/motion blur.
- Add evening stadium lighting with balanced contrast, plus lightweight atmosphere (gentle haze/soft volumetric impression) and subtle contact particles tuned for mobile performance.
- Add a minimal, unobtrusive mobile UI overlay with rotate/zoom help, a one-tap camera reset, and a Quality vs Performance toggle that adjusts rendering settings.
- Implement a Motoko backend API to get/set per-user preferences (quality mode and camera preset) keyed by authenticated principal, with sensible anonymous fallback behavior.
- Create and apply a coherent cinematic sports-trailer UI theme (layout/typography/colors) across the UI shell and overlays (avoiding a generic blue/purple default palette).
- Generate and include static promotional assets (hero/banner and app icon) stored under `frontend/public/assets/generated`, referenced directly by the frontend and displayed in-app (e.g., loading/placeholder poster and a preview section).

**User-visible outcome:** On mobile, users can view and interact with a cinematic 3D cricket batting-contact scene, adjust and reset the camera, toggle Quality/Performance, and have their preferences persist when signed in; the app also displays included promotional banner/icon artwork.
