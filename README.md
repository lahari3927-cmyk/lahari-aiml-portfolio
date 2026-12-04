# Lahari — AI/ML Engineer Portfolio

A cinematic, streaming-inspired portfolio for Lahari, an aspiring AI/ML Engineer and CSE AI & ML student.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Portfolio content

Resume-backed content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts). The resume PDF is served from `public/assets/Lahari_Chapati_Resume_Updated.pdf`.

The featured projects are the AI-Based Voice Assistant and AI Interview Preparation Assistant. Project links, contact information, experience, education, skills, achievements, and certifications are listed only when supported by Lahari's resume or supplied by her.

## Profile photograph

No replacement photograph was included with the supplied materials. The site uses a Lahari monogram in place of a photo and does not display the previous portfolio owner's image.

To add a photograph, place it in the project root as `profile.jpeg`, run `npm run images`, and set the generated WebP paths in `profile.portrait` in `src/data/portfolio.ts`.
