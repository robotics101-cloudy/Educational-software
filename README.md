# TypePath

TypePath is a calm, beginner-friendly touch-typing course. It teaches posture and home-row placement first, then builds through all keyboard rows, punctuation, common words, numbers, accuracy drills, and a 40 WPM assessment. The application stores each learner's account, settings, progress, key mastery, and typing attempts locally.

## Requirements

- Node.js 20.9 or newer (Node 22+ recommended)
- npm

## Local setup

The simplest option is to start the entire local app from the repository root with one command:

```bash
node start.js
```

`start.js` installs dependencies, creates `.env` from `.env.example` if needed, syncs and seeds SQLite, and starts the development server. Stop it with Ctrl+C.

Or run the setup steps separately:

```bash
npm install
cp .env.example .env
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `db:setup` creates/updates the SQLite schema and seeds the course and demo learner. The database is created at `prisma/dev.db`.

Seeded demo account:

- Email: `demo@typepath.app`
- Password: `TypePath123!`

To reset local data, remove `prisma/dev.db` and run `npm run db:setup` again. Copy `.env.example` to `.env` before first use; set a unique `SESSION_SECRET` for any deployment. The example secret is for local development only.

## Main commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate Prisma Client and build the production app |
| `npm start` | Serve the production build |
| `npm run db:push` | Apply the Prisma schema to the configured database |
| `npm run db:seed` | Seed course content and the demo learner |
| `npm run db:setup` | Push the schema and seed the database |
| `npm run typecheck` | Run TypeScript checks |
| `npm test` | Run Vitest unit tests |
| `npm run test:e2e` | Run the Playwright happy path |

Playwright uses Chromium and starts a development server on port 3100. Install the browser once if needed with `npx playwright install chromium`.

## Product flow

1. The landing page introduces the course and starts signup or login.
2. Onboarding asks about current experience and a comfortable speed goal. Experienced learners are placed later in the course; earlier lessons are marked as placement credit.
3. The dashboard shows lesson completion, streak, XP, recent attempts, and keys with the most errors.
4. The course map locks later lessons until the previous lesson meets its 95% accuracy threshold. Completed lessons can be replayed.
5. Lesson drills show live character feedback, elapsed time, WPM, accuracy, errors, a virtual keyboard, and finger guidance. Backspace is counted as an error. Pausing stops the timer; early finishes are saved but do not unlock lessons.
6. Results are saved and can be reopened while signed in. Passed lessons grant XP and unlock the next recommended lesson.
7. Independent practice accepts custom text or a generated prompt and stores its attempt without changing course completion.

## Architecture

- `src/app` contains the Next.js App Router pages and JSON route handlers.
- `src/components` contains the responsive React screens and typing session.
- `src/lib/typing.ts` holds shared WPM, accuracy, progression, and finger-mapping logic.
- `src/lib/course-content.ts` is the authored, typed source for all 10 units, 30 lessons, and 90 drills.
- `prisma/schema.prisma` defines the account, course, lesson, attempt, progress, key-stat, settings, and onboarding records.
- `prisma/seed.ts` upserts the full course and a demo account with sample progress.
- `src/lib/auth.ts` signs a seven-day, HTTP-only, same-site session cookie using `SESSION_SECRET`. Passwords are hashed with bcrypt; there is no verification email or external auth provider.

The schema currently targets SQLite for local development. To use PostgreSQL, change the Prisma datasource provider to `postgresql`, set `DATABASE_URL` to a PostgreSQL connection string, then run `npm run db:push` and `npm run db:seed`. The data models and route handlers are database-provider agnostic.

## Extending the course

Add a unit and its lesson/drill text to `courseContent` in `src/lib/course-content.ts`. Each lesson should include a concrete objective, teaching copy, finger guidance, lesson type, WPM target, and two or more progressively difficult drills. `prisma/seed.ts` derives stable IDs from unit, lesson, and drill order and upserts the authored content; run `npm run db:seed` after editing it.

## Testing

Vitest covers typing metrics, accuracy-gated progression, and finger mapping. The Playwright path signs up a new learner, completes onboarding and the first lesson, checks saved results, and confirms dashboard progress persists after reload.

