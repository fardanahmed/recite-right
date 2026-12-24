const catchAsync = require('../utils/catchAsync');
const ApiResponse = require('../utils/response');
const { dashboard, getSurahById } = require('../services/surah.service');

const dashboardSurah = catchAsync(async (req, res) => {
  const response = dashboard();
  return ApiResponse.success(res, response, 'Surahs retrieved successfully');
});

const SurahById = catchAsync(async (req, res) => {
  const { surahId } = req.params;
  const surah = await getSurahById(surahId);
  return ApiResponse.success(res, surah, 'Surah retrieved successfully');
});

module.exports = {
  dashboardSurah,
  SurahById,
};
