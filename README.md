# Renegade Performance Quiz Funnel

A mobile-first React + TypeScript + Tailwind CSS + Framer Motion quiz landing page built for Renegade Performance.

## Features

- Interactive quiz funnel with one question per screen
- Progress bar, back button, and smooth transitions
- Branching quiz flow with soft qualification checks
- Personalized result screen with recommendation flow
- Lead capture form and thank-you screen
- Testimonials section with 5-star visuals
- Ready for Vercel / Netlify deployment

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal.

## Change quiz questions

Quiz content lives in `src/data/quizQuestions.ts`.

- Each question is defined with an `id`, `question`, optional `description`, `type` (`single` or `multi`), and `options`.
- `skillPriorities` supports `maxSelections: 3`.
- The quiz flow is driven by `src/components/QuizFunnel.tsx`.

## Update result copy

Result text is managed in `src/utils/resultLogic.ts`.

- `getResultCopy` returns headline, body, gap, and bridge copy for each result type.
- `buildPersonalizedSummary` creates the customized recommendation sentence.

## Connect to GoHighLevel

1. In your GoHighLevel account, go to Settings > Webhooks
2. Create a new webhook for lead/contact creation
3. Copy the webhook URL and replace `YOUR_GO_HIGH_LEVEL_WEBHOOK_URL_HERE` in `src/utils/submitLead.ts`

The form data will be sent to GoHighLevel with:
- Contact info (name, email, phone)
- Tags based on quiz result type (FAT LOSS, PERFORMANCE, MUSCLE)
- Custom fields containing all quiz answers

Do not expose API keys in frontend code.

## Deploy to Vercel or Netlify

### Vercel

1. Connect the repo in Vercel.
2. Use the default build command:

```bash
npm run build
```

3. Output directory: `dist`

### Netlify

1. Connect the repo in Netlify.
2. Set the build command to:

```bash
npm run build
```

3. Set the publish directory to `dist`.

## Project structure

- `src/App.tsx` — app shell and main layout
- `src/components/QuizFunnel.tsx` — quiz flow and screen navigation
- `src/components/*` — reusable UI screens and controls
- `src/data/quizQuestions.ts` — quiz question content
- `src/data/testimonials.ts` — testimonial content
- `src/utils/resultLogic.ts` — result mapping and personalized text
- `src/utils/submitLead.ts` — placeholder lead submission helper

## Notes

- This project is intentionally front-end only.
- Replace the placeholder `submitLead` function before using in production.
- Pricing is not shown anywhere in the funnel.
