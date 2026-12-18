# VetProLine Landing Page: PRD, Design System and Build Prompt

Reference design: `VetProLine-Concept-01-Straight-Marquee-Bell.webp`
Assets: supplied in the VetProLine Concept 01 asset pack.

You are my senior front-end engineer and product designer. Build the VetProLine landing page prototype exactly from the reference design image and assets I have given you. Do not redesign it into a different style. Match the reference layout, section order, colours, spacing, typography feel and animation intent, then polish it to production quality.

The goal is a live preview link I can pitch to the VetProLine client. Landing page first. No dashboard build in this task.

## 1. Product context

VetProLine is cloud veterinary practice management software for veterinary clinics in Africa, a product of WebService Africa. One secure browser workspace for patient records, appointments, procedures, billing, inventory, staff and reports. No install. Free during early access, ends Dec 31.

Core promise: Less paperwork. More patient care.

Primary conversion: Create Free Workspace, linking to https://vetproline.com/join
Secondary conversion: See How It Works, scrolling to the How It Works section.
Login link: https://vetproline.com/login

Do not invent clinic counts, revenue, pricing, trial length, guarantees, customer logos or results. The only offer claim is free early access ending Dec 31.

## 2. Tech stack

Use:

- Next.js, latest stable, App Router
- React and TypeScript
- Tailwind CSS
- Framer Motion for entrance, hover and bell animations
- Lucide React for icons
- next/image for all images
- next/font for fonts
- clsx and tailwind-merge for class composition

Optional, only if needed and only if it does not hurt performance:

- Lenis for smooth scrolling, disabled for reduced-motion users
- GSAP with ScrollTrigger only for a scroll sequence Framer Motion cannot do cleanly. Do not install both animation systems by default. Framer Motion plus CSS keyframes is the default.
- React Hook Form and Zod if you wire form validation properly.

Video-ready hero, important: I may replace the hero image with a video later, possibly generated from the hero image with an image-to-video tool. Build the hero media as a swappable component now:

- `HeroMedia` component accepts either image mode or video mode through a simple config flag.
- Image mode is the default for this build, using the hero asset.
- Video mode must support MP4 and WebM sources, poster image fallback, autoplay, muted, loop, playsInline, object-cover, and the same dark left gradient overlay.
- Respect `prefers-reduced-motion`: show the poster image instead of autoplaying video.
- Do not autoplay sound. No video controls in the hero.
- If hosted video is needed later, Mux Player (`@mux/mux-player-react`) or `next-video` are acceptable options. Do not add them now unless video mode is switched on. Native HTML5 video is enough for a local MP4 or WebM.
- Keep hero text, bell and buttons above the media layer with correct z-index in both modes.

Deploy target: Vercel preview link. The final deliverable must include the live preview URL.

## 3. Assets and where each one goes

Put assets in `public/assets/vetproline/` and reference them from there. Do not hotlink. Do not use stock photos to replace these.

| Asset | Placement |
| --- | --- |
| `01b-vetproline-logo-transparent.png` | Header and footer logo. White VetPro text, dark navy backgrounds only. |
| `01-vetproline-logo.webp` | Reference only. Logo on solid navy with empty space. Do not place in header. |
| `02-hero-vet-dog-laptop.webp` | Hero background or HeroMedia image. Vet, dog and laptop stay on the right, dark gradient and text on the left. |
| `03-built-for-modern-pet-clinics-team.webp` | Built for Modern Pet Clinics section, left image. |
| `04-who-pet-clinics.webp` | Who It's For card 1, Pet Clinics. |
| `05-who-growing-practices.webp` | Who It's For card 2, Growing Practices. |
| `06-who-multi-vet-teams.webp` | Who It's For card 3, Multi-Vet Teams. |
| `07-who-clinic-owners.webp` | Who It's For card 4, Clinic Owners, wider card. |
| `08-who-reception-billing.webp` | Who It's For card 5, Reception & Billing, wider card. |
| `VetProLine-Concept-01-Straight-Marquee-Bell.webp` | Full-page reference design only. Do not use as a page image. |

Testimonial avatar assets are not in the pack. For this prototype, use clean initials avatars in teal and amber circles, or generated placeholder avatar faces if I supply them later. Structure testimonial data so real names, quotes and photos can be dropped in without changing the component. Keep the label "Sample Name" in prototype mode.

Known repetition: hero image and Pet Clinics card show a similar vet and dog. Keep both for the prototype. Flag it in your final report as a swap-before-client item. Do not silently replace either image.

## 4. Design system

### Colours

Use these tokens in Tailwind config or CSS variables. Do not scatter random hex values through components.

```css
--navy-950: #07263F;
--navy-900: #0B3556;
--navy-800: #10456E;
--teal-700: #0B7285;
--teal-600: #07889B;
--teal-500: #00A6B6;
--cyan-400: #22C3D6;
--amber-500: #F6A609;
--amber-400: #FFB81C;
--ink-900: #102A43;
--ink-600: #486581;
--ink-500: #5B7186;
--bg-soft: #F5F9FB;
--bg-mist: #EEF6F8;
--border-soft: #DCE8EE;
--white: #FFFFFF;
```

Colour rules:

- Deep navy for header, hero overlay, stats bar, CTA banner and footer.
- Teal and turquoise for icons, eyebrows, links and accents.
- Amber only for primary CTA buttons, stars, the bell and small urgency accents. Amber is an accent, not a background wash.
- White and very light blue-grey section backgrounds, alternating as in the reference.
- Body text ink-900 on light, white on navy, muted text ink-500 or ink-600.

### Typography

- Headings: Manrope, weights 700 and 800. Tight letter spacing on large headings, line height about 1.05 to 1.15.
- Body and UI: Inter, weights 400, 500, 600 and 700. Line height 1.6 for body copy.
- Eyebrow labels: Inter 700, uppercase, letter spacing about 0.14em, small size, teal.
- Hero headline: clamp from about 2.75rem on mobile to 4.5rem on desktop.
- Section headings: clamp from about 2rem to 3rem.
- Card titles: 1.125rem to 1.25rem, weight 700.
- No more than two font families. Load through next/font.

### Layout and spacing

- Max content width about 1200px, side padding 20px mobile, 32px tablet, 40px desktop.
- Section vertical padding about 72px mobile, 96px to 112px desktop.
- Card radius 16px to 20px. Buttons fully rounded pill shape, as in the reference.
- Soft shadows only: large blur, low opacity navy. No hard drop shadows.
- Borders 1px border-soft on light cards.
- Generous white space. One idea per section. Minimal text, exactly as the reference.

### Buttons and links

- Primary button: amber background, navy text, pill, semibold, arrow icon on the right, hover lift and slightly deeper amber.
- Secondary hero button: transparent with white border and white text, play icon in a circle, hover white at low opacity.
- Text links: teal, semibold, arrow that moves slightly on hover.
- Focus states visible on every interactive element. Keyboard navigation must work.

## 5. Page structure and exact copy

Build these sections in this order. Use the copy below exactly unless a fix note says otherwise.

### 5.1 Header

Sticky dark navy header. Transparent logo left. Nav: Features, Who It's For, Testimonials, FAQ, Login. Amber button right: Create Free Workspace, linking to https://vetproline.com/join. Login links to https://vetproline.com/login. Anchor links scroll smoothly to sections.

Header behaviour: slight backdrop blur and shadow after scrolling. Mobile: hamburger menu with a clean slide-down or slide-in panel, same links and CTA, close on selection.

### 5.2 Hero

Full-width hero using the hero asset. Dark gradient from the left so white text is readable. Vet, dog and laptop visible on the right. Do not crop the dog or laptop out on desktop. On mobile, keep faces and dog visible with object-position tuned, text above or over a stronger navy overlay.

Bell animation, build this exactly:

- Above the headline, place a small amber bell icon, Lucide Bell or a custom SVG bell, about 22px to 26px.
- There is no pill badge. No curved outline. No yellow dot. No badge background.
- On page load, the bell jingles first: a short wiggle rotation, for example rotate keyframes 0, -18, 14, -10, 6, 0 degrees over about 0.7 seconds, transform origin at the top of the bell.
- Small curved motion arcs appear on both sides of the bell during the jingle, then fade.
- After the jingle, the text "Free Early Access, Ends Dec 31" emerges from the bell: it starts clipped or translated left with opacity 0, then reveals to the right of the bell and settles beside it. Use clip-path, width or x and opacity animation. The words must read as coming out of the bell.
- After settling, the bell may do one very subtle jingle again every 8 to 10 seconds. Keep it tasteful. Stop or reduce all of this for `prefers-reduced-motion`, showing bell and text statically.
- Screen readers must still get the full text immediately. Do not hide it from assistive technology during animation.

Headline: Less Paperwork. More Patient Care.

Subline: Run your veterinary clinic from one secure workspace for records, appointments, procedures and billing.

Buttons: Create Free Workspace, amber, to https://vetproline.com/join. See How It Works, outline with play icon, scrolls to How It Works.

Hero entrance animation: bell first, then headline lines fade and rise, subline, then buttons, staggered by about 80ms. Subtle. No bouncing.

### 5.3 Stats bar

Dark navy rounded bar overlapping the bottom of the hero, as in the reference. Four items with teal line icons, divided by thin vertical lines on desktop:

- 1, Secure Workspace, shield icon
- 24/7, Clinic Access, clock icon
- 0, Installs Needed, download or ban icon
- 100%, Browser Based, browser or monitor icon

Animate numbers counting up when the bar enters view where sensible: 0 to 1, 0 to 100 percent. Keep 24/7 and 0 static or fade them in. Mobile: 2 by 2 grid.

### 5.4 Features

Eyebrow: WHAT VETPROLINE DOES
Heading: Everything Your Clinic Needs In One Place.
Right link: View All Features

Six white cards, three columns desktop, two tablet, one mobile. Teal icon in a pale teal rounded square, title, one short line, LEARN MORE link with arrow.

1. Patient Records. Histories, treatments and follow-ups in one place.
2. Appointments. Scheduling and today's visits at a glance.
3. Billing & Invoicing. Payments and revenue without the paperwork.
4. Inventory. Know what is in stock, before you run out.
5. Staff. Your whole team, organised in one workspace.
6. Reports. Patient activity and performance, clearly shown.

Icons: file or clipboard with paw for records, calendar, receipt, box, users, bar chart. Hover: card lifts about 4px, shadow deepens, icon background fills teal and icon turns white. Scroll reveal: cards fade and rise in stagger.

### 5.5 Built for Modern Pet Clinics

Two columns desktop. Left: team image, rounded corners, slight shadow. Right: heading Built for Modern Pet Clinics. Six small items in two columns, teal icon, bold title, one small line:

- Dedicated Workspace. A secure space for your clinic only.
- Clinic Everywhere. Access from any device, anywhere.
- Patient History Simplified. Find records quickly when it matters.
- Secure & Isolated Data. Your clinic data stays private and protected.
- Performance Dashboard. A clear view of your day and growth.
- Made for African Clinics. Designed around how local clinics work.

Mobile: image first, then heading, items one column or two small columns if readable.

### 5.6 Who It's For

Eyebrow: WHO IT'S FOR
Heading: One Workspace for Every Clinic Team.
Right link: Explore All Teams

Five photo cards using assets 04 to 08 in order. Top row three cards, bottom row two wider cards, matching the reference mosaic. Each card: photo, dark bottom gradient, white title, one line, LEARN MORE in turquoise.

1. Pet Clinics. Everyday care for dogs and cats, organised.
2. Growing Practices. Tools that grow as your clinic grows.
3. Multi-Vet Teams. Shared records keep everyone in sync.
4. Clinic Owners. Clear oversight of operations and performance.
5. Reception & Billing. Smooth check-in, visits and payments.

Hover: image scales very slightly inside the card, gradient deepens, arrow moves. Keep text readable at all times. Mobile: one column, consistent aspect ratio.

### 5.7 How It Works

This section is required because the hero button and nav promise it. Place it after Who It's For, before Testimonials. Keep it in the same design system, light background.

Eyebrow: HOW IT WORKS
Heading: Start in Three Simple Steps.

Three numbered steps with connecting line on desktop:

1. Create your workspace. Sign up free during early access. No payment required.
2. Add your clinic and patients. Set up your clinic profile and bring your patient records into one place.
3. Run your day from the dashboard. Appointments, procedures, billing and reports from one secure workspace.

Animate steps in on scroll, number circles in teal with amber accent on the active step feel. No invented setup time claims.

### 5.8 Testimonials marquee

Eyebrow: TESTIMONIALS
Heading: What Clinic Teams Say

Build exactly this animation:

- Two straight, level, horizontal rows of testimonial cards.
- No slant. No diagonal tilt. Rows must not slope downwards across the screen. Cards upright, tops and bottoms aligned.
- Top row scrolls in one direction, bottom row scrolls in the opposite direction.
- Endless seamless loop: duplicate each row's card list, animate translateX by exactly one list width, loop with linear timing. No jump, no gap, no speed change.
- Cards bleed off the left and right edges of the section. Soft fade masks at both edges.
- Pause both rows on hover. Pause on focus within for keyboard users.
- Respect `prefers-reduced-motion`: stop the marquee and show a static, scrollable or wrapped set of cards.
- Suggested speed: about 40 to 55 seconds per full loop. Slow and premium, not a ticker.
- Card width about 340px to 380px desktop, about 85vw max on mobile. Gap about 20px.

Each card: white, rounded, soft shadow, five amber stars, short quote, avatar circle, name in bold, clinic role in small teal text.

Prototype sample data, keep Sample Name labels visible in prototype mode:

Top row:

- "Patient records are finally in one place." Sample Name, Clinic Owner
- "Appointments and follow-ups are much easier." Sample Name, Reception Lead
- "Billing and invoices take minutes now." Sample Name, Lead Vet
- "I can check the clinic from anywhere." Sample Name, Practice Manager

Bottom row:

- "Our team sees the same patient history." Sample Name, Multi-Vet Clinic
- "Inventory alerts help us restock early." Sample Name, Operations Manager
- "Daily reports show clinic performance clearly." Sample Name, Clinic Owner
- "Less paperwork, more time with patients." Sample Name, Veterinary Nurse

Important: these are layout samples, not real proof. Put them in one data file with a clear TODO comment to replace with real testimonials, names and photos with permission before client-facing use. The one verified testimonial so far is Dr Alli Oluwaseun, ALLISMIC VET WORLD. Do not present sample quotes as real, and do not attach a generated face to Dr Alli's name.

### 5.9 FAQ

Required because the nav promises FAQ. Place after Testimonials, before the CTA banner. Light background, accordion items with plus and minus rotation animation, one open at a time, keyboard accessible.

Eyebrow: FAQ
Heading: Frequently Asked Questions

Questions and answers:

1. What is VetProLine? VetProLine is cloud veterinary practice management software that brings patient records, appointments, procedures, billing and reports into one secure workspace for your clinic.
2. Do I need to install anything? No. VetProLine runs in your web browser on any device, so there is nothing to install.
3. Is my clinic data secure? Each clinic gets a dedicated, isolated workspace, so your patient records and clinic data stay private to your team.
4. Can I see how my clinic is performing? Yes. The dashboard and reports show patient activity, procedures and performance trends in one view.
5. Is it built for African clinics? Yes. VetProLine is built around the realities of veterinary clinics in Africa and works from any device with a browser.
6. What does early access include? During early access you can create a free workspace with no payment required. Early access ends Dec 31, and the VetProLine team will confirm the next steps with you.

Do not add pricing, plans, currency or trial claims beyond that.

### 5.10 CTA banner

Dark navy rounded banner, shield paw icon in a teal ring on the left, heading Ready to Simplify Your Clinic Operations? Line: Join early access and manage your clinic with confidence. Amber button right: Create Free Workspace, to https://vetproline.com/join.

Subtle background detail is allowed, for example very faint paw or shield outlines at low opacity. Keep it premium and quiet. Button hover lift.

### 5.11 Get Started and form

Eyebrow: GET STARTED
Heading: Create Your Free Workspace.

Fix the reference form so it has one clear job. Left form fields: Full Name, Email Address, Clinic Name, Phone Number, Country. Button: Create Free Workspace. Remove the Message box and Send Message button from this form.

Form behaviour for prototype: validate required fields and email format, show inline errors, and on submit show a success state with a button continuing to https://vetproline.com/join. Do not pretend data was saved to a backend if there is no backend. Structure the submit handler so a real API or form service can be connected later.

Right panel: Contact Information, with four items and teal icons:

- Free during early access. Start today at no cost.
- No payment required. No card needed to begin.
- Works on any device. Phone, tablet or computer in your browser.
- Product of WebService Africa. Built for clinics across Africa.

Do not invent a phone number, email address or office address.

### 5.12 Footer

Dark navy footer. Transparent logo, line: The modern veterinary workspace.

Columns:

- Quick Links: Home, Features, Who It's For, Testimonials, FAQ, Login
- Features: Patient Records, Appointments, Billing, Inventory, Reports
- Company: Terms, Privacy, Contact
- Early Access Updates: Stay updated with insights and industry updates. Email input with amber arrow button.

Bottom line: © 2026 VetProLine. Product of WebService Africa.

Terms, Privacy and Contact must not be dead fake pages presented as real. Either link them to real VetProLine URLs if I supply them, or mark them clearly in your report as placeholder links to confirm. No social icons unless real profile URLs are supplied.

## 6. Animation rules, whole page

- Motion must feel premium and calm. Ease out curves, durations about 0.4 to 0.8 seconds for entrances.
- Scroll reveals: fade up about 16px to 24px, once only, staggered within groups.
- No parallax that makes text hard to read. Very subtle hero media scale on load is allowed.
- Hover states on every card, button and link.
- Bell animation and testimonial marquee are the two signature animations. Get those exactly right before adding anything else.
- Testimonial rows straight and level at all times, including during animation. Transform only translateX on the track. Never rotate the track or cards.
- Respect `prefers-reduced-motion` across bell, marquee, smooth scroll, counters and hero video.
- Animations must not cause layout shift. Reserve image aspect ratios and space.

## 7. Responsive behaviour

Test at about 1440px, 1024px, 768px and 390px widths.

- Header collapses to hamburger below desktop nav width.
- Hero text readable on mobile, headline does not cover faces awkwardly, buttons stack or wrap cleanly, bell and early access text stay on one line or wrap gracefully.
- Stats bar 2 by 2 on mobile, still overlapping hero cleanly without covering buttons.
- Feature cards one column mobile, two tablet, three desktop.
- Built section stacks, image full width.
- Who It's For cards one column mobile with consistent aspect ratio and readable overlay text.
- How It Works steps stack with vertical connecting line.
- Testimonial marquee keeps two straight rows scrolling opposite directions on mobile, smaller cards, edge fade retained.
- FAQ full width, tap targets at least 44px.
- Form and contact panel stack, inputs full width, no horizontal scroll anywhere.

No horizontal page scroll at any breakpoint. Marquee overflow must be contained inside its section.

## 8. Accessibility, SEO and performance

- Semantic landmarks: header, main, section with labelled headings, footer. One h1 only, the hero headline.
- Alt text for every meaningful image, empty alt only for pure decoration.
- Colour contrast: white on navy and ink on white must pass. Amber buttons use navy text.
- Focus visible states, aria labels on icon buttons and menu toggle, accordion buttons with aria-expanded.
- Marquee duplicated cards aria-hidden, and pause control or reduced-motion handling so content is not moving for users who cannot read it.
- Metadata: title "VetProLine | Veterinary Practice Management Software", description about less paperwork and one secure workspace for African clinics, Open Graph image using the hero asset or reference design.
- next/image with correct sizes, hero priority, other images lazy. No layout shift.
- Lighthouse target: performance, accessibility, best practices and SEO all 90 plus on the preview, or explain what blocks it.

## 9. Project structure

Keep it clean and component based:

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  Header.tsx
  Hero.tsx
  HeroMedia.tsx
  BellAnnouncement.tsx
  StatsBar.tsx
  Features.tsx
  BuiltForClinics.tsx
  WhoItsFor.tsx
  HowItWorks.tsx
  TestimonialsMarquee.tsx
  Faq.tsx
  CtaBanner.tsx
  GetStarted.tsx
  Footer.tsx
  ui/ (shared button, section heading, reveal helpers)
data/
  content.ts (features, who cards, steps, testimonials, faqs)
public/
  assets/vetproline/ (all supplied assets)
```

Design tokens in one place: Tailwind config or CSS variables in globals.css. Content data in one file so copy and testimonials are easy to swap.

## 10. Build order

1. Scaffold Next.js TypeScript Tailwind project, fonts, tokens, layout, header and footer.
2. Hero with HeroMedia image mode, bell animation, stats bar.
3. Features, Built for Modern Pet Clinics, Who It's For with supplied assets.
4. How It Works, testimonial marquee, FAQ.
5. CTA banner, Get Started form, footer.
6. Responsive pass, reduced-motion pass, accessibility pass.
7. Visual QA against the reference at desktop and mobile. Screenshot both.
8. Deploy to Vercel and return the live preview link.

## 11. Acceptance checklist

Do not report done until every item passes:

- Page matches the reference design section by section at desktop width.
- Logo is the transparent logo on navy, crisp, not the solid navy block.
- Hero vet, dog and laptop visible right, headline left, no pill badge anywhere.
- Bell jingles first, motion arcs show, early access text emerges from the bell and settles beside it.
- Stats bar overlaps hero, four honest stats, no invented numbers.
- Six feature cards with correct copy and icons.
- Built section image and six items correct.
- Five Who It's For cards use assets 04 to 08 in order, overlay text readable.
- How It Works exists and hero button scrolls to it.
- Testimonials: two straight level rows, opposite directions, seamless endless loop, pause on hover, Sample Name labels in prototype mode, no slant anywhere.
- FAQ exists, nav FAQ link scrolls to it, accordion works with keyboard.
- CTA banner and Get Started form correct, form has one job, no Message box, no Send Message button.
- Footer correct, no fake social icons, placeholder legal links flagged.
- Mobile at 390px: no horizontal scroll, menu works, marquee still straight and moving opposite, bell still works.
- Reduced motion: bell static with text visible, marquee stopped, no autoplay video.
- HeroMedia video mode tested with a sample MP4 or clearly stubbed with poster fallback, even though image mode ships.
- Build passes with no TypeScript or lint errors.
- Live Vercel preview link returned.

## 12. Final report format

When done, report back with:

1. Live preview link.
2. What was built, section by section, briefly.
3. Animation notes: bell, marquee, scroll reveals, reduced motion.
4. Asset placement confirmation, file by file.
5. Screenshots: desktop full page and mobile full page.
6. Known placeholders and flags: sample testimonials, hero and Pet Clinics image repetition, legal and social links, form backend status, pricing after Dec 31 unconfirmed.
7. Anything you changed from the reference and why.

Build it now. Ask me only if an asset is missing or a link destination is genuinely unknown. Otherwise make the polished choice that matches the reference and keep moving.
