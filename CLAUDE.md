# Larry Chain Global Properties — Real Estate Landing Page Brief

<!--
Filled on 21 December 2026 from the WhatsApp chat with the agent (19 December 2026). Updated 22 December 2026 with his reply: Ogun State, prices, 12 plots of 50/100, business name, no office. There is no Google Maps listing.
Business and property facts below come from business-info.txt. Everything marked TODO was NOT in the chat
(or is a design decision) — fill it when the agent sends it.
This is a BOOKED CLIENT (free-website offer), not a cold-call demo. First version is due by 26 December 2026.
The agent sent property facts in writing (land size, 12 plots, plot size, prices, location, documents, videos).
Payment plan, deposit, distances and facilities are still missing, so they stay as placeholders until he supplies them.
-->

## Source of truth for wording
**All visible text comes from `content.md`, used word for word.** This file (CLAUDE.md) covers rules, design, layout and behaviour only.
- Where the two files ever differ on wording, content.md wins.
- Never invent copy. If something is missing, insert a clearly marked placeholder (e.g. `[TODO: copy]`).
- Keep `₦[ ]`, `[ ]`, `[MISSING]`, `[TODO]` and `TODO-CONFIRM` items from content.md visible as placeholders; don't fill them with made-up numbers or names.
- Never invent business facts (phone, address, hours, services, names, ratings). Only use what is in content.md's Site details, which comes from business-info.txt.

## 1. What this is and the one goal
A one-page landing page for **Larry Chain Global Properties**, a land sales agent based in Lagos, selling 2 acres (12 plots) of land at Arugudu Olayemi Estate, Sango Ogba Ayo Ijoko, Ifo Local Government, Ogun State.
<!-- The agent asked for "Ogun State" to be shown so buyers know where the land is. The agent has no office. -->
It is a real client site (free-website offer). The first version shows the agent the full page so he can check it and send the missing details.

The page has ONE job: get a serious buyer to do one of two things:
1. Book an inspection (the form), or
2. Message the agent on WhatsApp.

Order of actions: 1. Book inspection (form) 2. WhatsApp 3. Call. The agent asked for inspection enquiries by direct call or WhatsApp on the same number, so keep Call and WhatsApp easy to reach.

Every section must push toward one of these actions. If a section does not help the visitor decide or act, cut it.

All code in this project must be written from scratch for this brief. Do not reproduce or imitate the layout,
markup, class names, animations or copy of any existing theme, template or previous demo in this folder.

## 2. Who visits this page
- Most visitors arrive on a phone, from a Facebook, Instagram or Google ad, on mobile data.
- They are suspicious. Land fraud is common. They are asking: "Is this land real? Are the papers real? Can I trust these people?"
- Many are buying for family, from Lagos, or from abroad. They want quick answers, then a person to talk to.
- Some want the whole 2 acres; others want one plot. Both must see a clear next step.

## 3. Rules you must never break
1. **Never invent facts.** Do not make up prices, plot sizes, number of plots, distances, facilities, title documents, registration numbers or testimonials. Use only what is in `content.md`.
2. **Missing information.** In the FINAL page, a field marked `[MISSING]` is left out, or shows "Ask us on WhatsApp", and you list the missing fields in your final message.
   **First-version exception:** the agent needs to see the full page design and what is still missing. In the first version, keep each section and show its missing fields as clearly marked placeholders (for example a grey "Sample, confirm with agent" label). Never fill them with made-up facts.
3. **Pricing.** Show a price only if its status in `content.md` is `VERIFIED: yes`. If not verified, show "Call or WhatsApp for current price". Always show the price date: "Prices as at [month year]" (placeholder until verified).
4. **Images.** Use only images and videos listed in `content.md`. The agent's own videos and still frames taken from them are REAL images of the land: no "Sample image" tag on those. Any stock photo still needs a visible **"Sample image"** tag and an HTML comment to replace it. Never present stock photos as the real land. Mark any computer-made image "Artist's impression".
5. **Trust items** (title documents, registration number, office address) must match `content.md` exactly. The documents are: survey plan, layout plan, family receipts, deed of agreement. Never add or suggest C of O or Governor's consent.
6. **No fake urgency.** No fake countdown timers. No "only 2 plots left" unless `content.md` says so and it is verified.
7. **No promises about returns** (like "double your money") unless the agent supplies a written, approved line.
8. **No fake reviews.** Real reviews only, word for word, first names only. There are none yet, so show the sample reviews from content.md with the visible **"Sample reviews"** label.

## 4. Page order (do not rearrange without a reason)
Copy for every section is in content.md under the matching heading.
**Menu:** Home · Property · Location · Units & Prices · Why Trust Us · Book Inspection

1. **Top section:** property name, one-line promise, best image, two buttons (Book inspection, WhatsApp).
2. **Quick facts strip:** location, type, starting price (if verified), title documents.
3. **Property overview:** short, plain description. Max 120 words.
4. **Location:** map link or map image, plus nearby places with real travel times.
5. **Facilities:** simple list or icon grid, from `content.md` only.
6. **Image gallery:** the agent's 5 videos plus 6 to 9 still frames from them, mobile swipe.
7. **Available units and pricing:** cards (see section 7).
8. **Trust section:** title documents, who the agent is, registration number (when supplied), reviews. No office address: the agent has no office.
9. **Inspection enquiry form.**
10. **FAQ:** 4 to 6 questions buyers actually ask (payment plan, documents, inspection, deposit).
11. **Footer:** agent contact, land location, privacy line.

Keep a floating WhatsApp button (and a Call button on mobile) on every screen from the end of the top section onward.

## 5. Look and feel
<!--
DESIGN SLOT. TODO-CONFIRM: check the "Look" column in ../demos-tracker.md and change anything below that is
too close to a demo already listed there. No logo or signage sent, so colours are chosen, not sampled.
-->
- **Concept:** "Survey plan." Calm cream paper, deep forest-green panels and a small beacon-orange accent, like a land survey drawing. Thin dashed boundary lines and small square "beacon" marks tie the page to land buying. Clear, solid and honest, not flashy.
- Accent colour is for actions and key highlights only (buttons, links, icons, small marks). Never use it for large fills. Check contrast on button text.
- Style words: calm, grounded, plain, trustworthy, outdoors
- Always write the area as **"Sango Ogba Ayo Ijoko, Ifo, Ogun State"** and the estate as **"Arugudu Olayemi Estate"**.

### Design tokens (chosen, not sampled)
```
--bg:        #F7F4EC   /* cream paper, page background */
--surface:   #FFFFFF   /* cards, form */
--ink:       #1E2A22   /* main text */
--muted:     #55605A   /* secondary text */
--green:     #1F4D36   /* deep panels: trust section, footer */
--green-ink: #F2EFE6   /* text on green panels */
--accent:    #B34E16   /* buttons, links, beacon marks (white text passes AA) */
--accent-hover: #963F10
--line:      #D9D1BE   /* borders, dashed boundary lines */
--placeholder: #6B6B6B /* "Sample, confirm with agent" tags */
--radius:    6px
--space:     8px scale (8, 16, 24, 32, 48, 64)
--maxw:      1120px
```

### Fonts (Google Fonts, free)
- Headings: **Archivo** (700, 800)
- Body: **Source Sans 3** (400, 600)

### Logo
No logo yet. Use a simple text lockup: "LARRY CHAIN GLOBAL" in Archivo 800, with "PROPERTIES" small and spaced underneath, and a small orange square beacon mark before it.
[TODO] Replace with the agent's own logo file when he sends it. Favicon: the orange square beacon mark.

### Signature choices for this page
- **Top section (hero):** full-width still from the land video (VID-20261219-WA0012, open grassy land) with a dark green gradient at the bottom; headline bottom-left. The quick-facts strip sits on a white "survey sheet" card that overlaps the bottom edge of the hero.
- **Gallery:** video first. A swipeable row of the 5 videos as poster-frame cards with a play icon and a short label (tap to play, `preload="none"`, no autoplay). Below it, a simple 3-column grid of still frames (2 columns on phone) that opens in a lightbox.
- **Unit cards:** two cards side by side, "Single plot" (₦4,000,000) first and "Whole 2 acres" (₦36,000,000) second, styled like plot tags with a dashed border and a beacon mark in the corner.
- **Headline style:** sentence case, Archivo 800, short, tight line height.
- **Section dividers:** a thin dashed boundary line with a small orange square beacon in the middle.

## 6. Writing rules
- Plain, simple English. Short sentences. No big words.
- Say real things: "10 minutes from the main road" is good. "Luxurious lifestyle destination" is empty.
- Buttons say exactly what happens: "Book inspection", "Chat on WhatsApp", not "Submit" or "Learn more".
- Use one currency format everywhere: ₦12,500,000 (until verified: ₦[ ]).
- No filler headings like "Welcome to our website".

## 7. Units and pricing section
- Show for each option: type, size, price, payment option, status (Available / Sold / Reserved).
- Hide sold plots, or mark them clearly "Sold". Do not delete them if `content.md` lists them.
- Each card has a button: "Ask about this unit". It opens WhatsApp with that option's name pre-filled.
- Unverified price shows "Call or WhatsApp for current price".

## 8. Inspection enquiry form
Keep it short. Every extra field loses leads.

Required fields: Full name · Phone number (WhatsApp preferred) · Preferred inspection date (date picker or "This weekend / Next week / Not sure")
Optional fields: Unit type interested in (Whole 2 acres / Single plot / Not sure) · Budget range

Rules:
- Validate Nigerian phone numbers (080, 081, 070, 090, 091 or +234).
- After submit, show a clear message from content.md: "Thanks [name]. We will call you within [time]." Also show a WhatsApp button to continue.
- **Behaviour:** on submit, build the form message from content.md and open `https://wa.me/2348136603589?text=...` in a new tab, with the success message inline. (Sending leads to email or a Google Sheet is set up at launch, after the agent says where leads should go. Test it before calling the site done.)
- Add a short privacy line under the form: "We only use your details to arrange your inspection."
- Do not add a second form or a newsletter box.

## 9. WhatsApp button
- Link format: `https://wa.me/2348136603589?text=` + URL-encoded message from content.md. (The agent said this number is for calls and WhatsApp.)
- Number is written without the plus sign or leading zero.
- Main button message and unit-button messages come from content.md. Use a different message on each unit button.

## 10. Links and numbers
- Phone: `tel:+2348136603589`
- Address: No office. Do not show an office block anywhere. The contact section shows "Find the land" instead (see content.md).
- Directions: [TODO-CONFIRM] No Google Maps pin yet. First version: link "Get Directions" to `https://www.google.com/maps/search/?api=1&query=Arugudu+Olayemi+Estate+Ifo+Ogun+State` and mark it TODO-CONFIRM. Replace with the agent's own pin.
- Instagram: [TODO]
- Website: [TODO] No domain yet.

## 11. Build and performance rules
- Plain HTML, CSS and vanilla JS. No frameworks and no jQuery. Files: `index.html`, `css/style.css`, `js/main.js`, `img/`, `video/`.
- Free, MIT-licensed libraries only, and only where they save real work: lightbox via **GLightbox** or **PhotoSwipe** (CDN). Everything else (hero, gallery swipe, accordion, sticky header, form to WhatsApp) is written by hand.
- Mobile first. Design for a 360px wide screen first, then larger. Test on slow 3G/4G.
- Page must load in under 3 seconds on mobile data. Top image under 200KB. Other images WebP or well-compressed JPG, under 300KB each. Lazy-load images below the first screen.
- **Videos:** the agent's videos are 4MB to 16MB each. Re-encode to H.264 MP4, max 720px on the long side, no larger than about 3MB each (trim long ones if needed and note it), keep the sound but never autoplay. Use `preload="none"` and a poster frame for each. Keep the originals in `ref/`.
- Always add `alt` text to images.
- Text must be readable: body text at least 16px, strong colour contrast (WCAG AA), buttons at least 48px tall, visible focus states, labelled form fields.
- Phone numbers and the WhatsApp button must work with one tap.
- No heavy sliders, autoplay video with sound, or pop-ups that block the page. Respect `prefers-reduced-motion`.
- SEO: title "Larry Chain Global Properties | Land for Sale in Ifo, Ogun State", the meta description from content.md, and RealEstateAgent (LocalBusiness) JSON-LD schema using only the site details in content.md: name, telephone and areaServed "Ifo, Ogun State". No street address (no office). No aggregateRating (no rating listed).
- Keep the structure simple and section-based so it can later be rebuilt in WordPress + Elementor.

## 12. Tracking
Give the Call, WhatsApp, Book inspection, Ask about this unit and Get Directions buttons `data-track` attributes, with a GA4-ready event hook in `main.js` (no GA ID needed yet).
Record these events when IDs are supplied at launch: form submitted (Lead), WhatsApp button clicked (Contact), phone number tapped. Keep UTM tags from the ad link so the agent can see which ad brought each lead.

## 13. Photos and videos
The agent sent 5 videos of the land on WhatsApp on 19 December 2026, for this website. Keep the originals in `ref/` and note them in `img/sources.txt`.
Take still frames from these videos for the hero and gallery (suggested times are in content.md). Name files by section (e.g. `hero-1.webp`, `gallery-1.webp`, `video/land-walk-1.mp4`). The videos are low resolution (1024x576), so do not upscale stills; use them at their real size or smaller.
Only use stock photos where no real frame fits, and tag each one "Sample image".

## 14. Build order
Do one phase per request, then stop, tell me what to check in the browser, and commit to Git.
1. Scaffold the files, design tokens, fonts and base typography; empty, labelled sections for the full page
2. Header and top section (hero), quick facts strip
3. Overview, location and facilities
4. Gallery (videos, swipe and lightbox)
5. Units and pricing, trust section and reviews
6. Inspection form (to WhatsApp), FAQ, footer and floating buttons
7. Responsive pass, reduced-motion handling, image and video optimisation, accessibility, SEO and tracking check

## 15. Before you say "done"
Check and report on each point:
- [ ] Every fact on the page matches `content.md`
- [ ] No invented information (no payment plan, deposit, C of O or distances made up)
- [ ] Prices match content.md exactly (₦4,000,000 per plot, ₦36,000,000 for 2 acres) and show "Prices as at December 2026"
- [ ] Every stock image has a "Sample image" tag; sample reviews have the "Sample reviews" label
- [ ] Form opens WhatsApp with the right number (2348136603589) and message
- [ ] WhatsApp, call and directions links work
- [ ] Videos do not autoplay and do not slow the first screen
- [ ] Page works well on a small phone screen
- [ ] Images are compressed and have alt text
- [ ] No `{{` or stray placeholder text that was not meant to stay
- [ ] List of all `[MISSING]` fields the agent must still supply
