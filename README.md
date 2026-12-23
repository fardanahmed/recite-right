# Recite Right

A backend API for a Quran recitation app: surah data, search, and quizzes written by a language model. Node.js, Express and MongoDB. A learning project from 2025, not deployed.

It is a fork of [hagopj13/node-express-boilerplate](https://github.com/hagopj13/node-express-boilerplate), which provides the sign-in flow, the user routes, roles, pagination, logging and the Docker setup.

## What I added

- **Quizzes.** `GET /v1/quiz?topic=...` asks Google's Gemini model for multiple-choice questions. The reply is plain text, so the code parses it and drops any question that does not have four options and a valid answer. `POST /v1/quiz/submit` scores the answers and saves the attempt.
- **Surahs.** `GET /v1/surah/dashboard` lists the surahs of Juz Amma (78 to 114) and `GET /v1/surah/get-surah/:surahId` returns one.
- **Search.** `GET /v1/search?query=...` finds a surah by its Arabic or English name.
- **One response format** for every success: `success`, `message`, `data`, `error`.

## Known limits

- The quiz reply includes the correct answers, so a client can read them before submitting.
- `get-surah` reads the text from a data file in another repository that is no longer public, so it fails at the moment. The list, the search and the quizzes do not use that file.
- The model's reply is parsed as text. Gemini's structured output would be safer.

## Run it

You need Node.js 20 or newer, a MongoDB server and a Gemini API key.

```bash
git clone https://github.com/fardanahmed/recite-right.git
cd recite-right
npm install
cp .env.example .env   # set MONGODB_URL, JWT_SECRET and GEMINI_API_KEY
npm run dev
```

The API documentation is at `http://localhost:3000/v1/docs` in development.

## Tests

```bash
npm test
```

133 tests, unit and integration, against a real MongoDB. The Gemini call is mocked, so they need no real key and no internet. Many of the tests come from the boilerplate; the quiz and search tests are mine.

## License

MIT. The original copyright notice is in [LICENSE](LICENSE).
