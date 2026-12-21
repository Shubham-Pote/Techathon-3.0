# Krishiculture (Techathon 3.0)

Krishiculture helps farmers in India discover agricultural schemes, subsidies, crop insurance, and welfare support using details such as state, crop, and farm size. The application combines a multilingual scheme directory, profile-based recommendations, scheme details, and a Gemini-powered question assistant.

[Visit the deployed application](https://krishiculture.onrender.com/)

## Project structure

- `Client/` - React 19, Vite, Tailwind CSS, i18next, and PWA support.
- `Server/` - Node.js 22, Express, TypeScript, Prisma 7, PostgreSQL, and Gemini.
- `PRODUCT.md` - product scope and design context.
- `DESIGN.md` - design system and interface guidelines.

## Local development

Prerequisites are Node.js 22, npm, and a new disposable PostgreSQL database.

1. In `Server/`, install the locked dependencies with `npm ci`.
2. Create `Server/.env` with the following variables:

   | Variable | Purpose |
   | --- | --- |
   | `DATABASE_URL` | PostgreSQL connection string for the local database. |
   | `JWT_SECRET` | Unique random signing secret. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. |
   | `PORT` | Optional. Defaults to `3000`. |
   | `GEMINI_API_KEY` | Optional key for the question assistant. |

3. For a **fresh disposable local database only**, run the following in `Server/`:

   ```sh
   npx prisma db push
   npm run dev
   ```

   The checked-in migration history is partial. It omits the current `Farmer.landSizeAcres` and `Farmer.crops` fields and the `Scheme` and `SchemeContent` models, and includes an older `Farmer.district` field that is absent from the current schema. Review and create the necessary migrations before deploying schema changes to a persistent database; avoid applying `db push` to production.

   Check the service at <http://localhost:3000/health>. A new development database starts without populated scheme records.

4. In `Client/`, create `Client/.env` containing `VITE_API_URL=http://localhost:3000`. Use the actual local API origin if you changed `PORT`.
5. In `Client/`, run:

   ```sh
   npm ci
   npm run dev
   ```

   Vite prints the local browser URL, typically <http://localhost:5173/>.

Use synthetic farmer, phone, and profile values during development. OTP delivery is simulated in this prototype. Confirm government scheme information and eligibility requirements with the official provider before applying.

## Build checks

Run `npm run build` from both `Client/` and `Server/` with the local environment configured. The server build generates Prisma Client and compiles TypeScript.
