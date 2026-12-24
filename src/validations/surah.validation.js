const Joi = require('joi');

const getSurahById = {
  params: Joi.object().keys({
    surahId: Joi.number().integer().min(1).max(114).required(),
  }),
};

const searchSurahs = {
  query: Joi.object().keys({
    query: Joi.string().allow('').max(50),
  }),
};

module.exports = {
  searchSurahs,
  getSurahById,
};
