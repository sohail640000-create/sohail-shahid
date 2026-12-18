# M Sohail Shahid — portfolio

## Run locally

From this directory:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to validate the app.

## Content and assets

- Edit portfolio copy, skills, achievements, SEO text, and contact details in `data/portfolio.ts`.
- Add the real CV PDF at `public/M_Sohail_CV.pdf` for the Download CV link.
- Set `NEXT_PUBLIC_SITE_URL` to the deployed site origin so the sitemap and absolute metadata URLs use the correct host.

## Contact form setup

The API validates submissions but intentionally does not send email yet. Configure `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in the deployment environment, then implement the provider call at the TODO in `app/api/contact/route.ts`. Until then, the form explains that email delivery is unavailable and provides a `mailto:` fallback.

The data file also contains TODOs to confirm the DHU and historical efficiency figures before making additional numerical claims.
