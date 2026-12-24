const httpStatus = require('http-status');
const ApiError = require('../utils/ApiError');
const surahs = require('../components/surahs');
const logger = require('../config/logger');

// Text from the Tanzil project (tanzil.net). It must be passed on exactly as it is.
const TEXT_URL = 'https://api.alquran.cloud/v1/surah';
const texts = new Map();

const dashboard = () =>
  Object.fromEntries(
    Object.entries(surahs)
      .filter(([id]) => id >= 78)
      .map(([id, { latin, english }]) => [id, { latin, english }]),
  );

const fetchAyahs = async (surahId) => {
  if (texts.has(surahId)) return texts.get(surahId);
  const response = await fetch(`${TEXT_URL}/${surahId}/quran-uthmani`, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`The text service answered ${response.status}`);
  const { data } = await response.json();
  const ayahs = data.ayahs.map(({ numberInSurah, text }) => ({ number: numberInSurah, text }));
  if (ayahs.length !== surahs[surahId].ayah) throw new Error(`Surah ${surahId} came with ${ayahs.length} ayahs`);
  texts.set(surahId, ayahs); // It never changes, so one request per surah is enough.
  return ayahs;
};

const getSurahById = async (surahId) => {
  const surah = surahs[surahId];
  let ayahs;
  try {
    ayahs = await fetchAyahs(surahId);
  } catch (error) {
    logger.error(error);
    throw new ApiError(httpStatus.BAD_GATEWAY, 'The surah text could not be loaded. Try again later.');
  }
  return {
    id: String(surahId),
    name: surah.arabic,
    nameTranslation: surah.english,
    numberOfAyahs: surah.ayah,
    revelationType: surah.location === 1 ? 'Meccan' : 'Medinan',
    ayahs,
  };
};

module.exports = {
  dashboard,
  getSurahById,
};
