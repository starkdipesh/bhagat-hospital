# Bhagat Hospital Website

A responsive single-doctor hospital website for **Bhagat Hospital** in Bhuj, Gujarat, lead by **Dr. Ramesh Bhagat (Consultant Physician)**. Built with React 18, TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, Lenis, and Three.js (procedural anatomical heart, medical particle system, and custom GLSL fluid-wave background).

**Live site:** [bhagathospital.vercel.app](https://bhagathospital.vercel.app/)

## Features

- Single-doctor hospital positioning focused on Consultant Physician care.
- Central configuration in `src/config/hospitalConfig.ts` for hospital details, doctor profile, services, 4-step patient journey, facilities gallery, and approved testimonials.
- Custom GLSL fluid-wave shader (`src/webgl/FluidWaveShader.ts`) layered behind the procedural Three.js anatomical heart (`src/webgl/CardiacVisualizer.ts`) with static SVG fallback and reduced-motion support.
- Configurable appointment request modal (`src/components/sections/AppointmentModal.tsx`) supporting WhatsApp prefilled requests or a real backend API (`VITE_APPOINTMENT_API_URL`).
- Dedicated prerendered legal routes: `/privacy-policy`, `/terms-and-conditions`, and `/medical-disclaimer`.

## Getting Started

```bash
npm install
npm run dev
```

### Production Build & Type Check

```bash
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env`:

- `VITE_WHATSAPP_NUMBER`: Verified WhatsApp number with country code (default `917069232432`).
- `VITE_APPOINTMENT_API_URL`: Optional backend API endpoint for appointment requests.
- `VITE_HOSPITAL_EMAIL`: Optional verified hospital email address.

## Remaining Owner-Supplied Placeholders

Update `src/config/hospitalConfig.ts` once verified details are provided:

- Doctor portrait photograph (`doctor.imageSrc`)
- Doctor verified qualifications, years of experience, and medical registration number
- Confirmed consultation days and timings (`contact.timings`)
- Verified hospital email (`VITE_HOSPITAL_EMAIL`)
- Genuine Bhagat Hospital facility photographs (`facilities[].imageSrc`)
- Authorised patient testimonials (`testimonials`)
