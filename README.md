# Irman Luxury Hotel — Website

Modern, responsive hospitality website for **Irman Luxury Hotel** (Humhama Heights, Airport Avenue, Budgam, Srinagar, Jammu & Kashmir, India).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Enquiry Form Integration

The stay enquiry form in `src/components/Contact.tsx` validates inputs client-side and submits JSON payloads via `src/services/enquiryService.ts` when `VITE_ENQUIRY_ENDPOINT` is configured (e.g., Formspree, Web3Forms, or a booking API endpoint).

1. Copy `.env.example` to `.env` (or add `VITE_ENQUIRY_ENDPOINT` in your Vercel project Environment Variables).
2. Set `VITE_ENQUIRY_ENDPOINT=https://your-endpoint-url`.
3. Rebuild or redeploy. When unconfigured, the form never fakes delivery and instead prepares a copyable enquiry summary alongside direct click-to-call (`0194-3518887`).

## Image Optimization

Original photographs live in `images/`. Optimized WebP and progressive JPEG variants served by the site live in `public/images/` and can be regenerated anytime with:

```bash
npm run optimize-images
```

## Deploying to Vercel

This project includes `vercel.json` preconfigured for Vite static deployment:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js:** `>= 20.0.0`
