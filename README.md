# CampusConnect

AI-generated learning reference for the Next.js App Router. The event data is fictional. The footer identifies the requested demo profile. This is not an independently authored assignment submission.

## Run on Windows

Install Node.js 22 or 24 LTS. Extract the ZIP, open Command Prompt in the folder containing package.json and run:

    copy .env.example .env.local
    npm ci
    npm run dev

Open http://localhost:3000. On macOS or Linux use cp instead of copy. Stop the development server with Ctrl+C before testing a production build.

    npm run build
    npm start

## How it works

- The shared layout renders the header and footer. CAMPUS_NAME is read on the server during the build. Restart development or rebuild after changing it.
- The home page, /events, /events/[id] and /about use Server Components. The events page passes local JSON to the interactive Explorer Client Component.
- Search for "lab" and try category filters. Visit /events/night-sky for details or /events/unknown to check the custom 404.
- /api/events returns the six sample events as JSON.
- For a Vercel preview, import the GitHub repository and set CAMPUS_NAME in project settings before building. Keep .env.local out of Git.
