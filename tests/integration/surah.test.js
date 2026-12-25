const request = require('supertest');
const app = require('../../src/app');

const reply = (count) => ({
  ok: true,
  json: async () => ({
    data: { ayahs: Array.from({ length: count }, (_, i) => ({ numberInSurah: i + 1, text: `ayah ${i + 1}` })) },
  }),
});

describe('Surah routes', () => {
  test('the dashboard lists Juz Amma', async () => {
    const { body } = await request(app).get('/v1/surah/dashboard').expect(200);
    expect(Object.keys(body.data)).toHaveLength(37);
    expect(body.data['112']).toEqual({ latin: 'Al-Ikhlas', english: 'Absoluteness' });
  });

  test('a surah comes with its text, which is fetched only once', async () => {
    const fetched = jest.spyOn(global, 'fetch').mockResolvedValue(reply(4));
    const first = await request(app).get('/v1/surah/get-surah/112').expect(200);
    await request(app).get('/v1/surah/get-surah/112').expect(200);
    expect(first.body.data).toMatchObject({ id: '112', numberOfAyahs: 4, revelationType: 'Meccan' });
    expect(first.body.data.ayahs[3]).toEqual({ number: 4, text: 'ayah 4' });
    expect(fetched.mock.calls).toEqual([
      // The Arabic text, and never a wait without an end.
      ['https://api.alquran.cloud/v1/surah/112/quran-uthmani', { signal: expect.any(AbortSignal) }],
    ]);
  });

  test('an incomplete text is not passed on, and not remembered', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue(reply(2));
    await request(app).get('/v1/surah/get-surah/113').expect(502);
    jest.spyOn(global, 'fetch').mockResolvedValue(reply(5));
    await request(app).get('/v1/surah/get-surah/113').expect(200);
  });

  test('the text service being away is a 502, not a crash', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ ...reply(6), ok: false, status: 500 });
    await request(app).get('/v1/surah/get-surah/114').expect(502);
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('no line'));
    await request(app).get('/v1/surah/get-surah/114').expect(502);
  });

  test.each(['0', '115', 'abc'])('there is no surah %s', async (id) => {
    await request(app).get(`/v1/surah/get-surah/${id}`).expect(400);
  });
});
