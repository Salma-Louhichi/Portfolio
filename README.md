# Salma Louhichi — Portfolio

Personal portfolio of Salma Louhichi, Full-Stack Software Engineer (Next.js 16, React 19, Tailwind).

## Run locally

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build && yarn start
```

## Where the content lives

| What | File |
| --- | --- |
| Name, tagline, contact texts (EN/FR/DE/AR) | `src/utils/i18n/*.ts` |
| Work experience | `src/utils/experience.ts` |
| Projects list + tech tags | `src/utils/projects.tsx` |
| Featured projects carousel | `src/components/MostInterestingProjects.tsx` |
| Project case-study pages | `public/articles/<slug>.wordpress` |
| Tech stack + levels | `src/utils/marqueeTexts.tsx`, `src/utils/stackCategories.ts` |
| Q&A | `src/utils/FAQs.tsx` |
| Certificates | `src/utils/awardsAndCertifs.ts` |
| CV downloads | `public/Salma_Louhichi_CV_*.pdf`, `src/utils/resumes.ts` |
| Email / social links | `src/components/LetsTalk.tsx`, `AboutMe.tsx`, `MobileSlideAndContact.tsx`, `src/app/layout.tsx` |

## Environment variables

- `SITE_URL` — public URL of the site (used for SEO, sitemap). Defaults to the Vercel production URL.
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID` — optional Google Analytics / Tag Manager IDs.
- `IPINFO_TOKEN` — optional free token from ipinfo.io, used to suggest a language from the visitor's country.
