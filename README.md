# Recite Right

A backend API for a Quran recitation app: surah data, search, and quizzes written by a language model. Node.js, Express and MongoDB. A learning project from 2025, not deployed.

It is a fork of [hagopj13/node-express-boilerplate](https://github.com/hagopj13/node-express-boilerplate), which provides the sign-in flow, the user routes, roles, pagination and logging.

## What I added

- **Quizzes.** `POST /v1/quiz` asks Google's Gemini model for multiple-choice questions in a fixed JSON shape. The code still checks each one and drops any that does not have four different options and one valid answer.
- **No peeking.** The right answers are not in the reply. You get them with your score, and you can answer a quiz once, even if you send it four times at the same moment.
- **Surahs.** `GET /v1/surah/dashboard` lists the surahs of Juz Amma (78 to 114). `GET /v1/surah/get-surah/:surahId` returns one of the 114 with its text, from [Al Quran Cloud](https://alquran.cloud/api). An incomplete text is refused.
- **Search.** `GET /v1/search?query=...` finds a surah by its Arabic, Latin or English name.
- **Limits.** 20 quizzes an hour per user, because every quiz is a call to a paid service.

## What I fixed in December 2026

I came back to this and found that most of it had stopped working, while all the tests were green.

- Google had switched off the model it asked for. It now uses the name that follows the newest Flash model.
- The reply to a new quiz included the answers.
- Search looked in a database table that nothing ever filled.
- The surah text came from a file that is no longer public.
- Surah 84 could not be opened, because my table had the wrong number of ayahs for it. Nine surahs named the wrong place of revelation.
- It did not start in production, and Docker had to kill it to stop it.
- It had 37 known vulnerabilities in its packages, five of them critical. Now it has none in the packages it runs with.

## Known limits

- The model can get a fact wrong. The code checks the shape of a question, not whether its answer is true, so don't use it to study without checking.
- The tests replace the model. I have not run the new version with a real Gemini key yet.
- There is no app or page, only the API.

## Run it

You need Node.js 22 or newer, a MongoDB server and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/fardanahmed/recite-right.git
cd recite-right
npm install
cp .env.example .env   # set MONGODB_URL, JWT_SECRET and GEMINI_API_KEY
npm run dev
```

Or with Docker, which brings its own MongoDB: `docker compose up`.

The API documentation is at `http://localhost:3000/v1/docs` in development.

## Tests

```bash
npm test
```

152 tests, unit and integration, against a real MongoDB. The model and the text service are replaced, so they need no key and no internet. The sign-in and user tests come from the boilerplate; the quiz, search and surah tests are mine.

## License

MIT. The original copyright notice is in [LICENSE](LICENSE).
