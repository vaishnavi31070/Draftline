# Draftline resume builder

## Run
    npm install
    npm run dev

## Where to change things
- Colours and fonts: src/index.css
- Screens: src/pages
- Resume layouts: src/components/Paper.tsx
- Form sections: SECTIONS in src/data/sample.ts
- Saving data: src/lib/storage.ts

## Supabase setup
1. Run supabase/schema.sql in the SQL Editor.
2. Copy .env.example to .env.local and fill in both values.
3. In Authentication > URL Configuration, set the Site URL to http://localhost:5173

## Not built yet
URL routing and deployment.
