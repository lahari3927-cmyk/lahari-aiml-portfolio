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

The responsive portrait WebP files in `public/assets/` are generated from Lahari's supplied photo. To replace the photo later, place the new image in the project root as `profile.jpeg` and run `npm run images`; the current paths in `profile.portrait` already point to the generated files.
