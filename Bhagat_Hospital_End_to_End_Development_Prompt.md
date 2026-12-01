# Bhagat Hospital --- End-to-End Website Development Specification

**Purpose:** Complete implementation brief for an AI coding agent or
development team. Build the working website from repository audit
through production handover.

-   **Brand:** Bhagat Hospital
-   **Website:** Single-doctor hospital portfolio and
    patient-information website
-   **Doctor designation:** Consultant Physician (provisional wording;
    verify exact official designation before launch)
-   **Creative direction:** Premium cinematic healthcare, restrained
    GLSL/WebGL, Three.js and GSAP
-   **Developer credit:** Designed & Developed by Dipesh Patel
-   **Portfolio:** https://dipesh-patel.vercel.app/

------------------------------------------------------------------------

## 1. Instructions to the coding agent

Act as a senior frontend engineer, creative developer, UI/UX designer,
Three.js/WebGL engineer, accessibility specialist and QA engineer.

Build the actual working website in the current repository. Do not stop
after a plan, wireframe, mockup or code snippets.

1.  Inspect the repository before changing anything.
2.  Identify its framework, package manager, scripts, routes,
    dependencies and existing functionality.
3.  Preserve a working project setup; do not replace files or tooling
    unnecessarily.
4.  If the repository is empty, create a React + Vite application.
5.  Implement in phases and keep the app runnable throughout.
6.  Use reusable components and maintainable code, not one giant
    component.
7.  Do not invent hospital facts, doctor credentials, patient reviews,
    timings, facilities, contact details or medical claims.
8.  Keep unknown information as clearly labelled editable placeholders.
9.  Do not claim an integration works until it has been implemented and
    tested.
10. Run build, lint and available tests; fix errors before handover.
11. At completion, report what was built, changed files, commands,
    missing content, integration requirements and deployment steps.

Do not pause implementation to ask for details that can safely remain
placeholders. Continue with the known information.

## 2. Project identity and positioning

### Confirmed information

  -----------------------------------------------------------------------
  Item                                Value
  ----------------------------------- -----------------------------------
  Hospital name                       Bhagat Hospital

  Hospital model                      Single-doctor hospital

  Doctor designation                  Consultant Physician (provisional;
                                      confirm official wording)

  Website purpose                     Build trust, explain services and
                                      make contacting/requesting an
                                      appointment easy

  Developer                           Dipesh Patel

  Portfolio                           https://dipesh-patel.vercel.app/
  -----------------------------------------------------------------------

The supplied reference image is visual inspiration only. Adapt its
premium blue/cyan cinematic style to a single-doctor hospital. Do not
copy its multi-doctor layout, unsupported departments, statistics or
large-hospital claims.

### Brand positioning

Communicate personal attention, professional medical guidance, clear
patient information and accessible contact options.

Suggested brand line:

**Personalised Healthcare. Professional Care.**

Suggested hero headline:

**CARE THAT PUTS YOU FIRST.**

Suggested supporting copy:

"Thoughtful medical guidance, personal attention and a commitment to
your well-being."

Keep marketing copy editable. Do not include guarantees or unverified
medical claims.

## 3. Creative direction and design system

Create a premium, modern, cinematic healthcare identity. It should feel
calm, trustworthy and polished---not like a gaming website, sci-fi
dashboard or generic hospital template.

### Colour palette

  Token           Hex         Usage
  --------------- ----------- ------------------------------------
  Navy 950        `#061B39`   Main dark background
  Navy 900        `#08264A`   Cards and dark surfaces
  Medical Blue    `#087BCB`   Primary actions and links
  Electric Cyan   `#16D5F0`   Accent lighting and focus
  Ice White       `#F4FAFF`   Light surfaces
  Soft Blue       `#DCEEFF`   Secondary surfaces
  Text Dark       `#10243A`   Text on light backgrounds
  Muted Text      `#A8BCD3`   Secondary text on dark backgrounds

Use CSS variables/design tokens rather than scattering raw values
through components.

### Typography and layout

-   Choose a modern, highly readable sans-serif font with system
    fallbacks.
-   Use confident display typography for the hero and restrained body
    typography.
-   Maintain a consistent max-width container, spacing scale and section
    rhythm.
-   Keep text line lengths comfortable.
-   Ensure contrast over images and shader backgrounds.
-   Use responsive grids, not fixed desktop-only positioning.
-   Provide visible hover, focus and active states.

## 4. Information architecture

Build a polished single-page website with anchor navigation. Keep the
code modular so dedicated pages can be added later.

Recommended navigation:

1.  Home
2.  About
3.  Doctor
4.  Services
5.  Facilities
6.  Contact
7.  **Book Appointment** (primary CTA)

Recommended page order:

1.  Header/navigation
2.  Cinematic hero
3.  Factual trust strip
4.  About Bhagat Hospital
5.  Meet the Consultant Physician
6.  Medical services
7.  Patient journey
8.  Facilities/gallery
9.  Testimonials (only if genuine approved reviews exist)
10. Appointment/contact CTA
11. Contact details/map
12. Footer and developer signature

Do not add empty sections just to fill space. Hide sections until
accurate content is available.

## 5. Section-by-section requirements

### 5.1 Header and navigation

Create a refined transparent/floating header over the hero. On scroll,
transition it into a readable sticky surface.

Include hospital branding, anchor links, a Book Appointment CTA and an
accessible mobile menu.

Requirements: - Smooth-scroll while accounting for sticky-header
height. - Close mobile navigation after selecting a link. - Support
keyboard navigation and visible focus. - Use a replaceable text/icon
logo if the official logo is not supplied. - Keep the header compact and
usable.

### 5.2 Cinematic hero

This is the primary visual moment.

Desktop composition: - Left: hospital identifier, headline, supporting
copy and CTAs. - Right: genuine hospital/consultation-room imagery or an
abstract medical-inspired 3D composition. - Background: deep navy
atmosphere with a custom animated GLSL wave/light field. - Subtle cyan
highlights and particles.

Suggested copy:

**CARE THAT PUTS YOU FIRST.**

"Personalised healthcare. Professional medical guidance. A commitment to
your well-being."

Buttons: - Book Appointment - Explore Services

Visual rules: - Prefer actual Bhagat Hospital photographs when
supplied. - Until then, use licensed, replaceable healthcare imagery. -
Never present a stock hospital building as the actual Bhagat Hospital. -
The hero must remain understandable and usable without WebGL.

Motion: - Staggered headline entrance. - Gentle visual reveal. - Slow
shader movement. - Subtle desktop pointer response. - No flashing,
aggressive camera movement or distracting motion.

### 5.3 Trust information strip

A compact row of factual highlights may sit below the hero. Possible
items include official designation, consultation timings, location and
appointment contact---but only display verified information.

Do not invent years of experience, patient counts, success rates,
awards, certifications or ratings. Hide unknown items.

### 5.4 About Bhagat Hospital

Use a split layout with a strong image and concise content. Explain: -
Hospital introduction. - Patient-care approach. - Personal attention and
communication. - What patients can expect during consultation.

Do not claim emergency care, inpatient facilities, advanced diagnostics
or specialist departments unless confirmed.

### 5.5 Doctor profile --- central credibility section

This is a single-doctor hospital. Do not create a multi-doctor directory
or fake doctor cards.

Create one prominent profile with editable fields for: - Doctor's full
name. - Exact official designation. - Verified qualifications. -
Verified experience. - Medical registration details, if supplied and
approved for publication. - Confirmed areas of clinical practice. -
Professional portrait. - Short biography.

Visual treatment: - Large professional portrait. - Elegant navy/white
information panel. - Restrained cyan circular/line accents. - Clear
credential hierarchy. - Appointment/contact CTA.

Use placeholders such as `[Doctor Full Name]` and
`[Verified Qualification]`. Never invent degrees, registration numbers,
awards or experience.

### 5.6 Medical services

Create a responsive grid of service cards. Each card has a relevant
icon, service title and concise description.

Potential service labels to confirm with the doctor: - General Physician
Consultation - Preventive Health Guidance - Fever and Common Illness
Consultation - Diabetes Care - Blood Pressure Management - Chronic
Condition Follow-up

These are examples, not confirmed services. Store the final list in one
editable configuration file. Do not publish a service unless the
hospital confirms it. Do not imply specialist status, procedures,
diagnostics, emergency treatment or guaranteed outcomes without
confirmation.

### 5.7 Patient journey

Explain the expected process in four steps:

1.  Contact the hospital/request an appointment.
2.  Visit for consultation.
3.  Discuss concerns and undergo appropriate assessment.
4.  Receive medical advice and follow-up guidance where appropriate.

Use a scroll-revealed timeline or connected steps. Keep it
understandable without animation.

### 5.8 Facilities and gallery

Create a responsive gallery for verified photographs of: -
Exterior/entrance. - Consultation room. - Waiting area. - Examination
area. - Available equipment/facilities.

Only show facilities that actually exist. Do not use generic stock
images to imply unverified equipment or amenities.

Requirements: - Responsive grid or horizontal gallery. - Accessible
image descriptions. - Optimised images. - Optional lightbox with
keyboard and close controls. - Clear development placeholders if actual
photographs are missing.

### 5.9 Testimonials

Only show genuine patient feedback supplied with permission.

A testimonial may contain approved feedback text, an approved display
name/anonymous label and a rating only when sourced from a real,
verifiable place.

Never fabricate patient names, feedback, ratings or review counts. If
there are no approved testimonials, omit this section or replace it with
a factual patient-care statement.

### 5.10 Appointment and contact conversion

Make contacting the hospital easy throughout the page.

Provide a prominent appointment/contact section and phone/WhatsApp
shortcuts only after the real number is supplied. An appointment request
form may be implemented when a real destination is configured.

Suggested fields: - Patient name. - Mobile number. - Preferred date
(optional, subject to the real scheduling process). - Brief reason for
visit (optional). - Consent/privacy notice.

Form behaviour: - Client-side validation and clear field errors. -
Loading, success and error states. - Prevent duplicate submissions. -
Validate Indian mobile numbers sensibly. - Never show success unless the
request was actually delivered. - Do not collect unnecessary medical
history or sensitive health details. - Do not expose patient details in
URLs, analytics events or browser logs.

Integration modes:

**Mode A --- WhatsApp** - Use a verified hospital number from
configuration. - Safely encode a prefilled message. - Avoid including
sensitive medical details in the message. - Explain that the patient
must press Send in WhatsApp. - Do not claim that sending the message
confirms an appointment.

**Mode B --- Phone** - Use a `tel:` link with the verified number.

**Mode C --- Backend** - Submit to a real API endpoint. - Validate
server-side. - Add basic spam protection/rate limiting. - Keep secrets
out of frontend code. - Show status based on the actual server response.

If no number or backend exists, keep the workflow clearly marked as not
configured. Never simulate successful delivery.

### 5.11 Contact and location

Include only verified address, phone, WhatsApp, consultation
days/timings, email, map link and social profiles.

Do not guess the address or embed a random map. Hide missing details or
keep them clearly marked as placeholders.

### 5.12 Footer and developer signature

Include hospital branding, short factual description, quick navigation,
verified contact information, privacy link if available and copyright.

At the very bottom, add this small, discreet developer credit:

**Designed & Developed by Dipesh Patel**

Link the name to:

`https://dipesh-patel.vercel.app/`

Implementation: - Open in a new tab. - Use `target="_blank"` and
`rel="noopener noreferrer"`. - Use understated small typography. - Apply
a subtle cyan hover/focus effect. - Keep it visually secondary to
hospital branding. - No floating badge, promotional banner, watermark or
oversized logo. - Do not place the credit in the hero or appointment
section.

The credit should feel like a quiet creator's signature, not an
advertisement.

## 6. Cinematic WebGL, Three.js and GLSL

Use advanced visuals selectively. This is a healthcare website; clarity,
calmness and trust matter more than spectacle.

### Signature concept: Healthcare Energy Flow

Create a consistent visual language that evolves across the page: -
Hero: luminous cyan energy field/flowing wave. - About: wave becomes a
subtle light transition. - Doctor: restrained circular light accent
around the portrait. - Services: clean icon and card interactions. -
Appointment: calm, clean surface with reduced movement.

### Required shader

Create a custom GLSL fragment shader for an abstract flowing blue/cyan
background.

Desired qualities: - Organic, slow-moving waves. - Smooth gradients and
layered light. - Subtle noise texture. - Controlled cyan highlights. -
Responsive aspect ratio. - Time-based animation. - Optional gentle
pointer influence on desktop. - No distracting high-frequency motion.

Keep shader source in separate `.vert` and `.frag` files or a clearly
separated shader module.

### Optional 3D hero object

If it genuinely improves the composition and performs well, create a
restrained abstract energy sphere or translucent medical-inspired form
using Three.js/React Three Fiber.

It must be elegant, low complexity, responsive and secondary to the
hospital message. Simplify or remove it on low-power/mobile devices when
needed.

Do not add generic DNA helices, random holograms or unrelated 3D objects
merely to demonstrate Three.js.

### Particles and fallback

Use restrained particles only if they add depth. Avoid excessive bloom,
blur and expensive post-processing.

If WebGL is unavailable or fails: - Display a CSS gradient or
lightweight image background. - Preserve text, layout and buttons. - Do
not block page rendering or interaction. - Log actionable development
errors without exposing technical details to patients.

### Resource lifecycle

Dispose geometries, materials, textures and render targets correctly.
Clean up animation frames, observers and event listeners. Avoid
duplicate render loops and unnecessary React state updates on every
frame. Lazy-load expensive scenes where practical.

## 7. GSAP animation system

Use GSAP and ScrollTrigger for: - Hero text entrance. - Hero visual
reveal. - Section heading reveals. - Image mask/reveal transitions. -
Staggered service cards. - Doctor profile entrance. - Patient journey
timeline. - Subtle button interactions. - Navigation state transitions.

Motion principles: - Consistent easing and duration. - Do not animate
every element. - Do not hide essential content until animation
completes. - Content must remain visible if animation initialisation
fails. - Respect `prefers-reduced-motion`. - Simplify pointer effects on
touch devices. - Clean up ScrollTrigger instances and GSAP contexts on
unmount. - Never hijack native scrolling.

## 8. Responsive design

Design mobile intentionally; do not merely shrink desktop.

**Desktop** - Cinematic hero with shader and optional 3D. - Split
layouts and generous whitespace. - Sticky navigation. - Multi-column
service cards. - Large image compositions.

**Tablet** - Simplified hero. - Reduced shader complexity. - Two-column
grids where suitable. - Touch-friendly controls.

**Mobile** - Prioritise hospital name, headline and appointment CTA. -
Use static/lightweight hero visuals if needed. - No content may depend
on WebGL. - Stack doctor profile and text. - Use clear service cards. -
Make phone/WhatsApp actions easy to tap. - Avoid tiny footer links and
dense copy. - Prevent horizontal overflow.

Test narrow mobile, standard mobile, tablet, laptop and wide desktop.

## 9. Technology and dependency policy

Preferred stack: - React + Vite. - TypeScript for a new project if the
implementation agent can maintain it consistently; otherwise use the
repository's existing JavaScript convention. - Three.js. - React Three
Fiber. - Drei only when useful. - GSAP + ScrollTrigger. - Tailwind CSS
or a coherent CSS Modules/custom CSS approach. - Lucide React.

Use stable compatible releases. Check peer dependency compatibility
before installing. Do not use alpha/experimental releases in production
without a specific justification.

React Three Fiber must match the installed React major version.
Consult: - React Three Fiber:
https://r3f.docs.pmnd.rs/getting-started/introduction - Installation:
https://r3f.docs.pmnd.rs/getting-started/installation - Three.js:
https://threejs.org/docs/ - GSAP: https://gsap.com/docs/

Do not add a backend, database, authentication or admin panel unless
specifically required. The first deliverable is a polished hospital
portfolio and patient contact/appointment frontend.

## 10. Suggested project structure

Adapt this to the existing repository and chosen JS/TS setup.

``` text
bhagat-hospital/
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   └── App.jsx
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Container.jsx
│   │   └── AppointmentCTA.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── TrustStrip.jsx
│   │   ├── About.jsx
│   │   ├── DoctorProfile.jsx
│   │   ├── Services.jsx
│   │   ├── PatientJourney.jsx
│   │   ├── Facilities.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Appointment.jsx
│   │   └── Contact.jsx
│   ├── graphics/
│   │   ├── HeroScene.jsx
│   │   ├── ShaderBackground.jsx
│   │   └── ParticleField.jsx
│   ├── shaders/
│   │   ├── wave.vert
│   │   └── wave.frag
│   ├── animations/
│   │   ├── heroAnimations.js
│   │   ├── scrollAnimations.js
│   │   └── animationConfig.js
│   ├── config/
│   │   ├── hospital.js
│   │   ├── doctor.js
│   │   ├── services.js
│   │   └── navigation.js
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   │   ├── globals.css
│   │   └── tokens.css
│   └── main.jsx
├── .env.example
├── README.md
└── package.json
```

Keep content and business details in configuration files so placeholders
can be replaced without searching through every component.

## 11. Content checklist and missing information

Create central configuration for hospital, doctor, services, media and
contact information.

### Hospital information --- pending

-   Official logo.
-   Address.
-   Phone.
-   WhatsApp.
-   Email.
-   Consultation days and timings.
-   Google Maps URL/location.
-   Social links.

### Doctor information --- pending

-   Full name.
-   Exact official designation (Consultant Physician is provisional).
-   Verified qualifications.
-   Verified experience.
-   Registration details.
-   Biography.
-   Approved clinical services.
-   Professional portrait.

### Media --- pending

-   Actual hospital exterior.
-   Actual consultation room.
-   Actual facilities.
-   Doctor photograph.
-   Approved testimonials.

Use obvious placeholders, not fabricated sample facts. List missing
content in the README or a content checklist.

## 12. Appointment integration and privacy

Appointment functionality must be honest and safe.

For WhatsApp: - Read the verified number from
configuration/environment. - Format the number correctly. - Encode the
prefilled message safely. - Do not include sensitive medical details. -
Explain that the patient must press Send. - Do not mark an appointment
as confirmed.

For a backend: - Use a real API endpoint configured through environment
variables. - Validate on the server. - Add basic spam protection/rate
limiting. - Never expose secrets in frontend code. - Avoid unnecessary
logging of patient information. - Store only information required for
the appointment workflow. - Provide a privacy notice and appropriate
consent.

Create `.env.example` with variable names and safe placeholders only.
Never commit credentials or API keys.

## 13. SEO, accessibility and trust

Implement: - Semantic HTML landmarks. - One clear H1. - Descriptive page
title and meta description. - Open Graph metadata. - Favicon. -
Canonical URL placeholder if final domain is unknown. - Descriptive
image alt text. - Keyboard-accessible navigation and forms. - Visible
focus styles. - Proper labels and error messages. - Sufficient colour
contrast. - Reduced-motion support. - Useful link text. - Structured
data only for verified facts.

Do not add fake ratings, reviews, medical specialties or inaccurate
business details. Do not imply the website is an emergency service
unless confirmed. If appropriate, state that the website is not an
emergency service and urgent needs should be directed to local emergency
services.

## 14. Performance requirements

-   Optimise all images.
-   Prefer AVIF/WebP with suitable fallbacks.
-   Use responsive image sizes.
-   Lazy-load below-the-fold images and heavy scenes.
-   Control shader complexity.
-   Avoid unnecessary dependencies and re-renders.
-   Reserve media dimensions to prevent layout shifts.
-   Keep the main thread responsive.
-   Test WebGL fallback and reduced motion.
-   Avoid horizontal overflow.

Aim for strong Core Web Vitals and smooth mid-range-device performance.
Do not claim a Lighthouse score until measured.

## 15. Testing and acceptance criteria

### Visual

-   [ ] Website clearly identifies Bhagat Hospital.
-   [ ] It presents one doctor, not a multi-doctor hospital.
-   [ ] Navy/blue/cyan visual system is consistent.
-   [ ] Hero is cinematic but readable.
-   [ ] Spacing and typography are consistent.
-   [ ] No placeholder is presented as a verified fact.
-   [ ] Footer includes the subtle developer signature.

### Functionality

-   [ ] Navigation links work.
-   [ ] Mobile menu opens, closes and navigates correctly.
-   [ ] Appointment CTA reaches the correct section/workflow.
-   [ ] Phone/WhatsApp links work when configured.
-   [ ] Form validation works.
-   [ ] Success appears only after genuine delivery.
-   [ ] Gallery works with keyboard and touch.
-   [ ] Portfolio link opens safely in a new tab.

### Motion and graphics

-   [ ] GLSL shader works on supported devices.
-   [ ] WebGL fallback works.
-   [ ] 3D does not block core content.
-   [ ] GSAP does not cause layout jumps.
-   [ ] Reduced-motion preferences are respected.
-   [ ] Graphics resources are cleaned up.

### Responsive and accessibility

-   [ ] No mobile horizontal overflow.
-   [ ] Text is readable on all backgrounds.
-   [ ] Buttons have comfortable touch targets.
-   [ ] Keyboard navigation works.
-   [ ] Forms have labels and understandable errors.
-   [ ] Images have suitable alt text.
-   [ ] Page remains usable with animation disabled.

### Build and deployment

-   [ ] Production build completes.
-   [ ] No unresolved runtime errors.
-   [ ] No missing assets.
-   [ ] No secrets committed.
-   [ ] Environment variables are documented.
-   [ ] Deployment steps are documented.
-   [ ] Remaining owner-supplied content is listed.

## 16. End-to-end implementation phases

Keep the project runnable at every phase.

### Phase 1 --- Repository audit and setup

-   Inspect repository and package manager.
-   Confirm or create React/Vite setup.
-   Install compatible dependencies.
-   Establish design tokens and global styles.
-   Verify development server and initial build.

**Deliverable:** Clean, runnable foundation.

### Phase 2 --- Complete responsive structure

-   Build header and navigation.
-   Build all approved sections.
-   Build footer and developer credit.
-   Add content configuration.
-   Add responsive layouts and replaceable placeholder assets.

**Deliverable:** Complete website that works without WebGL.

### Phase 3 --- Visual refinement

-   Refine typography, spacing and hero composition.
-   Establish image and card styles.
-   Add hover/focus states.
-   Verify single-doctor positioning.

**Deliverable:** Polished visual website.

### Phase 4 --- GLSL and Three.js

-   Build hero shader.
-   Add optional 3D object only if justified.
-   Add restrained particles/lighting.
-   Add performance fallbacks.
-   Test desktop and mobile.

**Deliverable:** Distinctive cinematic hero with graceful fallback.

### Phase 5 --- GSAP motion

-   Add hero entrance and section reveals.
-   Add card/image transitions.
-   Add navigation transitions.
-   Add reduced-motion support and cleanup.

**Deliverable:** Coherent motion system.

### Phase 6 --- Contact and appointment

-   Configure phone/WhatsApp when details are supplied.
-   Implement the selected appointment workflow.
-   Add validation, loading and error states.
-   Add privacy notice.
-   Test real delivery if backend is configured.

**Deliverable:** Honest, working patient contact flow.

### Phase 7 --- SEO, accessibility and optimisation

-   Add metadata and accurate structured data.
-   Optimise assets.
-   Test keyboard access and contrast.
-   Test reduced-motion and WebGL fallback.
-   Measure performance and fix layout shifts/errors.

**Deliverable:** Production quality pass.

### Phase 8 --- Verification and handover

-   Run production build, lint and available tests.
-   Verify navigation and CTA destinations.
-   Verify portfolio link.
-   Document missing content and assets.
-   Document environment variables and deployment.
-   Provide a concise completion report.

**Deliverable:** Deployable website and handover instructions.

## 17. Required final handover report

When finished, report:

1.  Project structure and technology versions.
2.  Sections and interactions implemented.
3.  GLSL/Three.js effects and fallbacks.
4.  Appointment integration status.
5.  Build, lint and test results.
6.  Responsive and performance checks performed.
7.  Exact files where hospital/doctor content is updated.
8.  Missing information/assets required from the hospital.
9.  Required environment variables.
10. Local run and deployment instructions.
11. Confirmation that the footer contains:

**Designed & Developed by Dipesh Patel**\
`https://dipesh-patel.vercel.app/`

Do not mark incomplete integrations or missing information as completed.

## 18. Final direction

Build **Bhagat Hospital** as a premium, patient-focused, single-doctor
healthcare website.

The visual signature is a restrained cinematic blue/cyan GLSL energy
flow. The trust signature is the clear presentation of one Consultant
Physician. The usability signature is simple, honest appointment and
contact access.

Balance:

**Cinematic design + Medical trust + Clear information + Fast
performance + Patient accessibility.**

Do not sacrifice usability for effects. Do not sacrifice credibility for
marketing. Do not invent facts to fill empty sections.

**Start by auditing the repository, then execute the phases above and
deliver the complete working implementation.**
