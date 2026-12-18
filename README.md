# Healium Biotech

Premium official website and referral contact system for Healium Biotech.

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Enter the real MongoDB credentials into `MONGODB_URI`.
3. Keep `MONGODB_DB_NAME=healium_biotech`.
4. Run `npm install`.
5. Run `npm run dev`.

Never commit `.env.local` or any other file containing credentials.

## Commands

- `npm run dev` - start local development.
- `npm run lint` - run ESLint.
- `npm run build` - create a production build.
- `npm start` - serve the production build locally.

## Netlify

The repository uses `@netlify/plugin-nextjs` for the Next.js application and `netlify/functions` for server-side Netlify Functions.

## MongoDB Atlas setup

1. In Atlas, create or enable a database user whose role can read and write the `healium_biotech` database.
2. In Network Access, add the IP addresses that will run the site.
   - For local development, add the current public IP temporarily.
   - For Netlify, add the required Netlify runtime network range or temporarily use `0.0.0.0/0` for testing. Atlas IP allowlisting should be reviewed for production.
3. Copy the MongoDB connection string and replace placeholders with the database username and URL-encoded password.
4. Set these variables in Netlify:
   - `MONGODB_URI`
   - `MONGODB_DB_NAME=healium_biotech`
   - `MONGODB_COLLECTION_NAME=referral_submissions`
   - `SITE_URL=https://your-production-domain`
5. Set public contact variables from `.env.example` only if they differ from the supplied Healium Biotech values.

The database utility reuses a MongoDB client across warm serverless executions. The referral submission function creates the collection and indexes on first use.
