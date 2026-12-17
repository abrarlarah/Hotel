# Irman Luxury Hotel — Website

Modern, responsive hospitality website for **Irman Luxury Hotel** (Humhama Heights, Airport Avenue, Budgam, Srinagar, Jammu & Kashmir, India).

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000. For the enquiry form to actually send email locally, copy `.env.example` to `.env.local` and fill in the values listed below.

Other scripts:

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm run optimize-images   # rebuild public/images from the originals in images/
```

## Production Build

```bash
npm run build
npm start
```

The home page and the 404 page are prerendered as static content. Only the enquiry endpoint runs on demand.

## Enquiry Form

The stay enquiry form in `src/components/Contact.tsx` posts to `src/app/api/enquiry/route.ts`. The server-side checks run in this order, cheapest first:

| Step | What it stops |
| --- | --- |
| Request shape | Non-JSON requests, malformed JSON, bodies over 16 KB |
| Honeypot | Bots that fill the hidden `website` field (they get a fake success) |
| Validation | Invalid names, emails, phone numbers, impossible dates, guest counts |
| Cloudflare Turnstile | Automated submissions (when configured) |
| Rate limiting | Floods from one address and from many addresses at once |
| Email delivery | Resend, with Mailjet as a backup |

The browser and the server share one set of validation rules (`validateEnquiryForm` in `src/services/enquiryService.ts`). The form never reports success unless an email provider accepted the message.

### Email (Resend)

```bash
RESEND_API_KEY=re_xxxxxx
CONTACT_TO_EMAIL=             # the inbox that receives enquiries; comma-separate for more than one
RESEND_FROM_EMAIL=            # optional
```

`CONTACT_TO_EMAIL` is the inbox that receives enquiries. Without a recipient or any provider key the endpoint answers `EMAIL_NOT_CONFIGURED` and the form falls back to a copyable summary and the phone number, rather than pretending to send.

`RESEND_FROM_EMAIL` defaults to `Irman Luxury Hotel <onboarding@resend.dev>`. Resend's onboarding sender only delivers to your own Resend account address until a sending domain is verified.

### Backup email provider (Mailjet, optional)

```bash
MAILJET_API_KEY=
MAILJET_SECRET_KEY=
MAILJET_FROM_EMAIL=           # optional
```

Mailjet is only used when Resend fails for any reason, such as an outage, a timeout, or a refused send. Each provider that has keys is tried in turn, and the enquiry is reported as sent as soon as one accepts it. Without Mailjet keys the form sends through Resend alone. Mailjet also works on its own if no Resend key is set.

The sender address must be validated in the Mailjet account (https://app.mailjet.com/account/sender) before Mailjet will deliver. `MAILJET_FROM_EMAIL` defaults to `RESEND_FROM_EMAIL`.

### Spam protection (Cloudflare Turnstile, optional)

```bash
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

Create a widget at https://dash.cloudflare.com/?to=/:account/turnstile for the site's domain and add both keys. The challenge then appears above the submit button and is verified on the server. Once the secret is set, a missing or invalid token is always rejected, including when Cloudflare cannot be reached. Without the keys the form relies on rate limiting and the honeypot.

`NEXT_PUBLIC_TURNSTILE_SITE_KEY` is compiled into the page, so a rebuild is needed after changing it.

#### Switching the captcha off

```bash
NEXT_PUBLIC_TURNSTILE_ENABLED=false
```

One variable, read by both the browser and the server. Set to `false` and the challenge is neither shown nor verified, which is useful when testing on a hostname the widget does not cover yet, such as `localhost` or a Netlify preview URL. The form still has rate limiting and the honeypot.

Leave it unset to keep the captcha on whenever both keys are set. On Netlify you can set the variable for the "Deploy Previews" context only, so previews run without the captcha while production keeps it. It is compiled into the page, so changing it needs a rebuild.

### Rate limiting

| Limit | Allowance | Purpose |
| --- | --- | --- |
| Per IP | 5 enquiries per 10 minutes | Stops one source from flooding the inbox |
| Site-wide | 100 enquiries per hour | Bounds the damage when many IPs are used at once |

Limits are applied after the Turnstile check, so blocked bots never use up the quota real guests depend on. Both values are constants at the top of `src/lib/server/rateLimit.ts`.

By default the counters live in the server's memory, which is per instance on serverless hosts. For limits that are shared across every instance and deployment, add an Upstash Redis database (https://upstash.com, the free tier is enough):

```bash
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

If Redis is unreachable the in-memory limiter takes over for that instance and the failure is logged.

### Site URL

```bash
NEXT_PUBLIC_SITE_URL=https://the-hotel-domain
```

Used for social preview images and structured data. On Vercel it falls back to the project's production URL automatically.

## Image Optimization

Original photographs live in `images/`. Optimized WebP and progressive JPEG variants live in `public/images/` and are served through `next/image`, so phones receive a size appropriate to their screen. Regenerate them with:

```bash
npm run optimize-images
```

The image optimizer only accepts files under `/images/` (`images.localPatterns` in `next.config.ts`). Photos keep stable filenames and are cached for a year, so rename a photo if it is ever replaced.

## Deploying

The repository includes `vercel.json` with the Next.js framework preset. Add the environment variables above in the hosting dashboard, then deploy. If the project was originally created with the Vite preset, switch its framework preset to Next.js and clear any custom output directory.

### Netlify's "Powered by Netlify" badge

Netlify injects this badge into public projects on its Free plan that were created on or after 19 August 2026. `src/index.css` hides it for all visitors with a stylesheet rule. That is an unofficial workaround: if Netlify changes the badge's element ids, it will reappear. The supported way to remove it is Project configuration → General → "Powered by Netlify badge", which is locked on the Free plan and available on Personal and Pro.
