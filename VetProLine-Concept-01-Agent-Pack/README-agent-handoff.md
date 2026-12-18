# VetProLine Concept 01: asset pack and agent handoff

Prepared 18 Dec 2026. Reference design: `VetProLine-Concept-01-Straight-Marquee-Bell.webp`.
This is a brainstorming prototype pack. Testimonial cards in the reference are sample layout filler, not real proof.

## Assets in this pack

| File | Size | Use it for | Notes |
| --- | --- | --- | --- |
| `01-vetproline-logo.webp` | 1536 x 1024 | Original generated logo | Logo sits on solid navy, lots of empty space. Do not place as-is in a header. |
| `01b-vetproline-logo-transparent.png` | 1013 x 278 | Header and footer logo | Tight crop with transparent background, made from 01. White "VetPro" text, so use it on dark navy only. |
| `02-hero-vet-dog-laptop.webp` | 1536 x 864 | Hero background | Dark gradient is baked into the left side for headline text. Keep the vet, dog and laptop on the right. |
| `03-built-for-modern-pet-clinics-team.webp` | 1280 x 960 | Built for Modern Pet Clinics section | Portrait-leaning 4:3 team photo. |
| `04-who-pet-clinics.webp` | 1280 x 800 | Who It's For: Pet Clinics | Bottom gradient baked in for white overlay text. |
| `05-who-growing-practices.webp` | 1280 x 800 | Who It's For: Growing Practices | Bottom gradient baked in. |
| `06-who-multi-vet-teams.webp` | 1280 x 800 | Who It's For: Multi-Vet Teams | Bottom gradient baked in. |
| `07-who-clinic-owners.webp` | 1280 x 800 | Who It's For: Clinic Owners | Bottom gradient baked in. |
| `08-who-reception-billing.webp` | 1280 x 800 | Who It's For: Reception & Billing | Bottom gradient baked in. |

Testimonial avatar images were intentionally excluded, per Andre.

One repetition to watch: the hero (02) and Pet Clinics card (04) show the same vet and dog. It works for a prototype. Swap one before a client-facing version if it reads as duplicated.

## Copyable prompt for the build agent

Build a landing page prototype for VetProLine from the reference image `VetProLine-Concept-01-Straight-Marquee-Bell.webp` and the assets in this pack. Match the reference layout, colours and section order. Deep navy and teal, amber call-to-action buttons, white sections, clean bold sans headings.

Sections in order:

1. Dark navy header: transparent logo left, nav Features, Who It's For, Testimonials, FAQ, Login, amber Create Free Workspace button right.
2. Hero over `02-hero-vet-dog-laptop.webp`, text on the dark left side. Headline: "Less Paperwork. More Patient Care." Subline: "Run your veterinary clinic from one secure workspace for records, appointments, procedures and billing." Buttons: Create Free Workspace (amber) and See How It Works (outline).
3. Bell animation, important: above the headline there is no pill badge, no curved outline and no yellow dot. Place a small amber bell icon. On page load the bell jingles and wiggles with small motion arcs. After the jingle, the text "Free Early Access, Ends Dec 31" emerges from the bell and settles beside it. That is the effect Andre wants explained and built.
4. Stats bar overlapping the hero bottom: 1 Secure Workspace, 24/7 Clinic Access, 0 Installs Needed, 100% Browser Based, each with a small teal line icon.
5. Features: eyebrow "WHAT VETPROLINE DOES", heading "Everything Your Clinic Needs In One Place.", View All Features link. Six cards with teal icons: Patient Records, Appointments, Billing & Invoicing, Inventory, Staff, Reports, one short line each as in the reference, Learn More link on each.
6. Built for Modern Pet Clinics: `03` image left, heading and six small items right: Dedicated Workspace, Clinic Everywhere, Patient History Simplified, Secure & Isolated Data, Performance Dashboard, Made for African Clinics.
7. Who It's For: eyebrow, heading "One Workspace for Every Clinic Team.", Explore All Teams link. Five photo cards using `04` to `08` in order: Pet Clinics, Growing Practices, Multi-Vet Teams on the top row, Clinic Owners and Reception & Billing wider below. White title, one line and Learn More over the baked-in bottom gradient.
8. Testimonials: eyebrow TESTIMONIALS, heading "What Clinic Teams Say". Two straight, level rows of cards. No slant, no diagonal, rows must not slope across the screen. Cards bleed off both edges. Top row scrolls one direction, bottom row scrolls the opposite direction, endless seamless loop, pause on hover. Each card: five amber stars, short quote, circular human avatar face, name, clinic role. Keep "Sample Name" labels in this prototype so nobody mistakes the filler for real proof.
9. Dark navy CTA banner: shield paw icon, "Ready to Simplify Your Clinic Operations?", line "Join early access and manage your clinic with confidence.", amber Create Free Workspace button.
10. Get Started section: heading "Create Your Free Workspace." with the form fields from the reference (Full Name, Email Address, Clinic Name, Phone Number, Country, Message) and a Contact Information panel: Free during early access, No payment required, Works on any device, Product of WebService Africa.
11. Dark navy footer: transparent logo, "The modern veterinary workspace.", Quick Links, Features, Company columns and Early Access Updates email field, as in the reference. Copyright line: 2026 VetProLine. Product of WebService Africa.

Responsive: stack the hero text above the image subject on mobile, stats bar 2 x 2, feature cards one column, Who It's For cards one column, testimonial rows keep scrolling horizontally with smaller cards, form fields full width. Keep the bell animation and straight marquee rows on mobile too.

## Fix before VetProLine sees it

- Testimonials: sample quotes, Sample Name labels and generated avatars are brainstorming filler only. The one verified testimonial is Dr Alli Oluwaseun, ALLISMIC VET WORLD. Client version needs real quotes, names and photos with permission.
- Form: the reference mixes workspace signup fields with a Message box and Send Message button. Pick one job before client use: create workspace (their /join fields, Create Free Workspace button) or contact (name, email, message).
- Missing sections: nav promises FAQ and the hero promises See How It Works, but neither section is on the page yet. Add How It Works (3 steps) and FAQ, or remove those links.
- No invented clinic counts, pricing, trial length or results. Free early access ends Dec 31 is the only offer claim.
- Footer social icons in the reference have no confirmed profiles behind them. Confirm or remove.
