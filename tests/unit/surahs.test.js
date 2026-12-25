const surahs = require('../../src/components/surahs');

test('all 114 surahs, with 6236 ayahs, 28 of them from Medina', () => {
  const all = Object.values(surahs);
  expect(all).toHaveLength(114);
  expect(all.reduce((sum, { ayah }) => sum + ayah, 0)).toBe(6236);
  expect(all.filter(({ location }) => location === 1)).toHaveLength(86);
  expect(all.filter(({ location }) => location === 2)).toHaveLength(28);
  // A text with another number of ayahs is refused, so a wrong number here hides the surah.
  expect(surahs[84]).toMatchObject({ ayah: 25, location: 1 });
});
