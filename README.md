# ScholarOS

A zero-cost-first student productivity website starter. Includes a responsive dark dashboard, task manager, planner, focus timer, notes, English/Hindi interface toggle, and an optional local AI doubt solver.

## Requirements

- Node.js 20.9 or newer
- npm
- Optional: Ollama for local AI doubt solving

## Run locally

1. Extract this project.
2. Open a terminal in the `scholaros` folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000

Tasks and notes are saved in the browser using localStorage. This starter does not require an account and does not send this data to a server.

## Enable free local AI

The AI endpoint is wired to Ollama. Ollama runs the language model on your own computer.

1. Install Ollama from https://ollama.com
2. In a terminal, run:

```bash
ollama pull qwen2.5:3b
```

3. Keep Ollama running.
4. Start ScholarOS with `npm run dev`.
5. Open the AI Doubt Solver page and ask a question.

The first model download requires internet and disk space. Model speed depends on your computer. A smaller model may be needed on low-memory computers.

**Important:** This local AI setup is for development on your own computer. It does not provide public AI service to visitors on a Vercel-hosted website. For public deployment, you need a separately hosted model or a server you control. Do not expose an Ollama server directly to the public internet.

## Database / cloud sync (optional next step)

The app works without Supabase. To add accounts and cloud sync later:

1. Create a free Supabase project.
2. Open its SQL Editor.
3. Run `supabase/schema.sql`.
4. Add Supabase URL and anon key to `.env.local`.
5. Implement Supabase Auth and replace localStorage persistence with user-scoped database calls.

The included schema enables Row Level Security and restricts each user to their own rows. Do not disable those policies.

## Free deployment

You can deploy the frontend to Vercel's free Hobby plan subject to its current usage limits and terms. The local Ollama endpoint will not work on Vercel unless you configure a separately reachable AI host.

## Current scope

Working now:
- Responsive dashboard and navigation
- English/Hindi interface toggle
- Tasks: create, complete, delete, local persistence
- Notes: create, delete, local persistence
- Focus/break timer
- Basic weekly planner view
- AI chat UI and local Ollama API route

Starter / next iteration:
- Full calendar scheduling
- Exam and syllabus CRUD
- Analytics based on persisted study sessions
- Supabase sign-in and cloud sync
- Public AI hosting and abuse protection
- Community, moderation and admin console

## Privacy note

This starter stores tasks, notes and language preference in the current browser only. Anyone with access to the same browser profile may be able to see that local data. Avoid storing sensitive information on shared devices.
