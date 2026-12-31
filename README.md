# Bhasha AI

**Your Personal AI Communication Coach** — rewritten from the original Android (Kotlin / Jetpack Compose) app into a full-stack **React + Vite + Express** web application.

## Core Features
- **Translate**: Auto-Detect + 16 global languages (including Bangla, US/UK English, Spanish, Arabic, Hindi, French, German, Japanese, Urdu, Chinese, Korean, Portuguese, Italian, Turkish, and Russian) with Casual/Neutral/Formal tone control, context presets, literal breakdown, pronunciation, cultural notes, Web Speech TTS/dictation, copy/paste, sample phrases, translation history, offline starter packs, SOS phrases, and learner personas.
- **Practice Hub**:
  - **Roleplay**: 6 multi-turn communication scenarios with guided hints (`INDEPENDENT` vs `HINTED` evidence) and 8-dimension local evaluation.
  - **Listen**: Active listening lab with adjustable playback speed (`0.75x / 1.0x / 1.25x`), transcript toggle, comprehension quiz, paraphrase practice, plus Bangla news headlines.
  - **Questions**: 5 question-building exercises (Open-Ended, Clarification, Follow-Up, Reflective, Polite Embedded).
  - **Loops**: Grammar drill exercises (Past Simple regular verbs, Present Simple subject-verb agreement).
- **Vocabulary & Phrasebook**:
  - Oxford 3000 & 5000 word list with search, CEFR filters (`A1`–`C1`), custom word creation, external Oxford dictionary links, and SM-2 spaced repetition flashcards.
  - Contextual expression bundles and a 36-entry Bangla/Banglish/slang phrasebook with tone story vignettes.
- **AI Language Tutor**: Server-side Gemini coaching chat (`/api/tutor/chat`) with session setup controls, custom persona CRUD, recurring error tracking, feedback thumbs, and learner profile stats.
- **Coaching & Plans**: 7 coaching language tracks with difficulty-scaled pricing, BDT (`৳`) / USD (`$`) and Monthly / Annual toggles, 9 mentor profiles with session prep brief modal, live browser progress summary, and upcoming language voting.
- **Spoken Bangla Guide**: Searchable, category-filtered spoken grammar reference (honorifics, Sadhu vs Cholito, Dhaka vs Kolkata, emphatics, slang/idioms, SOV order) with copy/audio actions and practice handoffs.

## Local Setup & Environment Variables
1. Install dependencies: `npm install`
2. Configure `.env` from `.env.example` (never commit secrets):
   - `GEMINI_API_KEY`: Required on the server for live `/api/translate` and `/api/tutor/chat` responses. When omitted, the app transparently informs users and falls back only to verified matches in Offline Pack v2.4 for translation.
   - `ELEVENLABS_API_KEY`: Optional (audio currently uses Web Speech Synthesis).
3. Run development server: `npm run dev` (serves Express + Vite on port `3000`).
4. Build for production: `npm run build`
5. Start production server: `npm start`

## Scope Notes
- Progress, vocabulary saves, SM-2 intervals, translation history, custom personas, offline pack toggles, mentor prep briefs, and feedback notes are persisted locally in `localStorage`.
- Billing checkout, user accounts/cloud sync, live calendar booking, and offline pack downloads are simulated locally in this web rewrite.
