AUREL ESTATES — PUNE
Art-directed single-page real-estate website concept

RUN LOCALLY
1. Extract the complete aurel-site folder.
2. Open CMD / Terminal inside that folder.
3. Run:  python -m http.server 8000
4. Visit: http://localhost:8000

No npm install or build step is required. GSAP and ScrollTrigger are included locally in assets/vendor, so the cinematic walkthrough works without loading those libraries from a CDN. The Google Maps embed in the Contact section requires an internet connection.

WHAT'S INCLUDED
- Branded loading screen with progress counter and architectural reveal.
- Minimal editorial header with an Explore Properties action and a full-screen liquid-distortion menu with oversized, animated AUREL navigation links.
- Five-scene architectural walkthrough driven by GSAP + ScrollTrigger. The five scenes use typography-led, textured cards instead of full-screen background photographs.
- Hero chapter navigation, scroll progress indicator and editorial chapter copy. The five-scene module contains no background photos or image hotspots. The original branded loading screen is retained.
- Dedicated About page inspired by the supplied Urban Media reference: oversized editorial typography, asymmetric image storytelling, a continuous drawn story path, four narrative chapters and a founder profile.
- Editorial home-page About teaser, animated service overview and a data-led statistics story covering locality footprint, advisory lines and the four-step journey.
- Property filters (type, locality, BHK and budget) and property detail dialogs.
- Why AUREL slider, interactive client tabs and gallery filters/lightbox.
- Moving Pune locality marquee plus locality quick-filters.
- Founder profile with a fictional AI-generated portrait and sample team roster.
- Three-step enquiry form, FAQ, contact form and responsive footer.
- Reduced-motion support and local font/image assets.

PROJECT FILES
index.html              Home page structure and content
about.html              Dedicated editorial About page
style.css               Visual system, responsive layouts and motion styles
main.js                 GSAP walkthrough, menu, forms, filters and interactions
about.css               Dedicated About page visual system
about.js                About page loader, liquid menu and scroll choreography
assets/fonts/           Instrument Sans and Playfair Display local fonts
assets/img/             Local architectural imagery and fictional founder portrait
assets/vendor/          Local GSAP and ScrollTrigger builds

CONTENT / PRODUCTION NOTES
AUREL Estates is a fictional design concept. Property names, prices, locality descriptions, RERA identifiers, contact details, team members, founder profile, testimonials and service claims are sample content and must be replaced or verified before any public business launch. The founder portrait is AI-generated and does not depict a real person. Forms currently show front-end confirmation only; they do not transmit, store or email enquiries. Connect a secure backend/CRM before production. The embedded Google Map is an external Google Maps iframe.

The project is intentionally static and dependency-free at runtime apart from the external map embed. Do not remove the assets/vendor files: they provide the local animation libraries.

V9 OPENING SEQUENCE
- The original blueprint loading screen is retained.
- The first pinned scene is now the AUREL building hero, using assets/img/hero.webp.
- The next scroll scene reveals a hand-drawn SVG "hello" over the living-room image (assets/img/living.webp), with its stroke animated by GSAP/ScrollTrigger.
- The hello scene transitions into the existing architectural story cards.
- The V8 liquid full-screen menu, text-led navigation and dedicated About page remain included.


V10 PAGE UPDATES
- properties.html: dedicated real-estate collection landing page inspired by the supplied real-estate reference, with locality/category/budget filters.
- gallery.html: map-led Pune introduction and editorial client case studies inspired by the supplied Our Work reference.
- Client names and case studies are fictional sample content.
- Editorial photography attempts high-resolution Unsplash image URLs and falls back to bundled project imagery if a remote image is unavailable.
- Global navigation now routes Properties and Gallery to their dedicated pages.
