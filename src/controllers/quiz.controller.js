const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const quizService = require('../services/quiz.service');
const ApiResponse = require('../utils/response');

const createQuiz = catchAsync(async (req, res) => {
  const { topic, numQuestions } = req.body;
  const quiz = await quizService.generateQuiz(topic, numQuestions, req.user.id);
  return ApiResponse.success(res, quiz, 'Quiz generated successfully', httpStatus.CREATED);
});

const submitQuiz = catchAsync(async (req, res) => {
  const { quizId, answers } = req.body;
  const result = await quizService.submitQuiz(quizId, answers, req.user.id);
  return ApiResponse.success(res, result, 'Quiz submitted successfully');
});

const getQuizzes = catchAsync(async (req, res) => {
  const quizzes = await quizService.getUserQuizzes(req.user.id);
  return ApiResponse.success(res, quizzes, 'Quizzes retrieved successfully');
});

const getQuizDetails = catchAsync(async (req, res) => {
  const quiz = await quizService.getQuizById(req.params.quizId, req.user.id);
  return ApiResponse.success(res, quiz, 'Quiz details retrieved successfully');
});

module.exports = {
  createQuiz,
  submitQuiz,
  getQuizzes,
  getQuizDetails,
};
