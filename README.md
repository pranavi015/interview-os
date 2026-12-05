# InterviewOS

An interview practice app that questions you about your own code. Work in progress.

Live demo: [interview-os-platform.vercel.app](https://interview-os-platform.vercel.app)

## What it does

**Project Defense.** Pick one of your public GitHub repositories. The app reads the README, the file list and a few source files, then runs a five-question interview. Answers are scored, a score below 60 triggers a short lesson, and you get a written report at the end.

**Interview Blitz.** Timed voice practice (60s, 90s or 3 minutes) on preset questions in React, JavaScript, system design and DSA. Your answer is transcribed and scored for accuracy, clarity, conciseness and confidence.

**Crash Pack.** A short revision plan built from a job description, your diagnosed strengths and weaknesses, and your practice scores.

There is also a 6-step onboarding flow with a skill diagnostic, and a dashboard of your scores.

## How Project Defense works

```
Fetch repo context -> Ask question -> You answer -> Score
                          ^                          |
                          |      below 60: teach     |
                          +--------------------------+
                          after 5 answers: final report
```

The flow is a LangGraph state graph with five nodes. The conversation state is sent back and forth with each request.

## Tech stack

| Area | Tool |
| --- | --- |
| App and API | Next.js 16, React 19, TypeScript, Tailwind CSS |
| Interview flow | LangGraph |
| Language model | Groq (`openai/gpt-oss-120b` by default) |
| Speech to text | Whisper large v3 on Groq |
| Auth and database | Supabase (optional, see limitations) |

## Run it locally

```bash
git clone https://github.com/pranavi015/interview-os.git
git clone https://github.com/pranavi015/interview-os.git
cd interview-os
npm install
```

Create `.env.local`:

```
GROQ_API_KEY=your-groq-api-key
```
GROQ_API_KEY=your-groq-api-key

# Optional
GROQ_MODEL=openai/gpt-oss-120b
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Then run `npm run dev` and open http://localhost:3000.

## Known limitations and next steps

- Saving data to Supabase does not work with the row-level security policies yet; the app falls back to temporary local storage.
- Source files for Project Defense are picked by path pattern (six at most), so important files can be missed.
- A retrieval layer (`src/lib/vectorstore.ts`) is written but not connected to the app.
- The PDF text extractor handles simple PDFs only.
- No tests or per-user rate limiting yet.

## Author

**Pranavi Mathur**