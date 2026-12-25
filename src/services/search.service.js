const surahs = require('../components/surahs');

const all = Object.entries(surahs).map(([id, { arabic, latin, english, ayahs, place }]) => ({
  id: Number(id),
  arabicName: arabic,
  name: latin,
  englishName: english,
  numberOfAyahs: ayahs,
  revelationType: place,
}));

const searchService = (query = '') => {
  const wanted = query.trim().toLowerCase();
  return all.filter(({ arabicName, name, englishName }) =>
    [arabicName, name, englishName].some((text) => text.toLowerCase().includes(wanted)),
  );
};

module.exports = {
  searchService,
};
