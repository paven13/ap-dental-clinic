# AP Dental Care

A responsive website for **AP Dental Care**, built with Next.js, React, TypeScript, and Tailwind CSS.

**Live Site:** https://ap-dental-clinic.vercel.app

## Features

- **Editorial Clinic Overview**: Clean typographic hierarchy pairing `Newsreader` and `Plus Jakarta Sans` via `next/font/google`.
- **Treatments Index**: Filterable clinical treatments (`Preventive`, `Restorative`, `Cosmetic & Orthodontics`) with an in-depth details modal and direct appointment pre-selection.
- **About & Patient Care**: Clinic philosophy, core values, and step-by-step appointment expectations.
- **Appointment Request Form**: Interactive booking enquiry form with treatment selection, time-of-day preferences, and optional WhatsApp/telephone integration.
- **Hours & Arrival Guide**: Operating hours schedule and accessibility details, with centralized clinic configuration.

## Tech Stack

- **Framework**: Next.js 16.4 (App Router, Turbopack)
- **UI**: React 19, TypeScript, Tailwind CSS v4
- **Icons**: `lucide-react`

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Create a production build
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

## Configuration

Clinic name, tagline, operating hours, treatments, and optional contact details (address, phone, WhatsApp, email, Google Maps link) are centralized in [`src/config/clinicData.ts`](src/config/clinicData.ts). Contact links in the UI automatically render once populated.
