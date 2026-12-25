const surahs = require('../../src/components/surahs');

test('all 114 surahs, with 6236 ayahs, 28 of them from Medina', () => {
  const all = Object.values(surahs);
  expect(all).toHaveLength(114);
  expect(all.reduce((sum, { ayahs }) => sum + ayahs, 0)).toBe(6236);
  expect(all.filter(({ place }) => place === 'Meccan')).toHaveLength(86);
  expect(all.filter(({ place }) => place === 'Medinan')).toHaveLength(28);
  // A text with another number of ayahs is refused, so a wrong number here hides the surah.
  expect(surahs[84]).toMatchObject({ ayahs: 25, place: 'Meccan' });
});
