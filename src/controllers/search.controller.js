const catchAsync = require('../utils/catchAsync');
const ApiResponse = require('../utils/response');
const { searchService } = require('../services/search.service');

const search = catchAsync(async (req, res) => {
  const results = searchService(req.query.query);
  return ApiResponse.success(res, results, results.length ? 'Search results retrieved successfully' : 'No results found');
});

module.exports = {
  search,
};
