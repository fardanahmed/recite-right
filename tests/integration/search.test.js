const request = require('supertest');
const app = require('../../src/app');

const search = async (query) => (await request(app).get('/v1/search').query(query).expect(200)).body;

describe('GET /v1/search', () => {
  test.each(['fatiha', ' OPENING ', 'الفاتحة'])('finds a surah by its Latin, English or Arabic name: %s', async (query) => {
    const { data } = await search({ query });
    expect(data).toEqual([
      {
        id: 1,
        arabicName: 'الفاتحة',
        name: 'Al-Fatiha',
        englishName: 'The Opening',
        numberOfAyahs: 7,
        revelationType: 'Meccan',
      },
    ]);
  });

  test('returns all 114 without a query, or with an empty one', async () => {
    expect((await search({})).data).toHaveLength(114);
    expect((await search({ query: '' })).data).toHaveLength(114);
  });

  test('says so when nothing matches, also for signs that mean something in a pattern', async () => {
    expect(await search({ query: '(((' })).toEqual({ success: true, message: 'No results found', data: [], error: null });
  });

  test('takes out what would be an instruction for the database', async () => {
    expect((await search({ $where: '1' })).data).toHaveLength(114);
  });

  test('refuses a very long query', async () => {
    await request(app)
      .get('/v1/search')
      .query({ query: 'a'.repeat(51) })
      .expect(400);
  });
});
