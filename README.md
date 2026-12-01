# A Place for Grief

A compassionate, multi-page educational guide to loss and bereavement support by **HOPE Bereavement Care & Legacy Consulting, Inc.** (`https://hopeblc.com/`).

## Pages & Routes

- `/` — Home overview, reading-size control, and direct links to each section page.
- `/learn/:topicId` — Dedicated pages for each of the 8 grief education topics (`understanding`, `models`, `approaches`, `coping`, `meaning`, `brain`, `families`, `resources`) with Full Guide / Brief Summary mode and Previous / Next topic navigation.
- `/concerns` — Searchable, filterable library of 27 grief concerns across 14 categories with checkable daily micro-steps and private device-only notes.
- `/grounding` — 3-step grounding guide and optional 4–6 breath pacer.
- `/care-plan` — Dedicated private Care Plan page with saved concerns, saved topics, private notes, low-energy message templates, `.txt` download, and print support.
- `/safety` — Immediate safety support (`988` call/text, Crisis Text Line `741741`) and clinical scope boundaries.

## Project Structure

- `index.html`: Document shell, OpenGraph metadata, and typography (`Fraunces` + `DM Sans`).
- `metadata.json`: Application manifest and capabilities.
- `package.json`: Build, lint, preview, and distribution scripts (`vite build` outputs a static bundle to `dist/`).
- `src/types/grief.ts`: TypeScript interfaces for education topics, grief concerns, grounding steps, and care plans.
- `src/data/`:
  - `educationTopics.ts`: All 8 bereavement education modules with examples and starting points.
  - `griefConcerns.ts`: All 14 categories and 27 structured grief concerns, action plans, prompts, and clinical referral disclosures.
  - `groundingAndResources.ts`: 3-step grounding guide, low-energy message templates, and Nevada ministerial exemption disclosure.
- `src/utils/`:
  - `routing.ts` & `routing.test.ts`: Client-side multi-page route parser, path builder, and page-title helpers with unit tests.
  - `concernSearch.ts` & `concernSearch.test.ts`: Pure search, focus-group filtering, and local care-plan helpers with unit tests.
- `src/components/`:
  - `BrandMark.tsx`, `Header.tsx`, `HeroSection.tsx`, `SafetyBanner.tsx`, `EducationSection.tsx`, `ConcernsLibrary.tsx`, `GroundingSection.tsx`, `CarePlanPage.tsx`, `Footer.tsx`.

## Scripts

- `npm run dev` — Start local development server on port `3000`.
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`).
- `npm run build` — Build production distribution bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npx tsx --test src/utils/concernSearch.test.ts src/utils/routing.test.ts` — Run unit tests.
