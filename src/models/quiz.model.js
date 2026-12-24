const mongoose = require('mongoose');

const { ObjectId } = mongoose.Schema.Types;

const quizSchema = mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    questions: {
      type: [
        {
          question: { type: String, required: true, trim: true },
          options: { type: [String], validate: [(options) => options.length === 4, 'A question needs 4 options'] },
          correctAnswer: { type: Number, required: true, min: 0, max: 3 },
        },
      ],
      validate: [(questions) => questions.length > 0, 'A quiz needs at least one question'],
    },
    createdBy: { type: ObjectId, ref: 'User', required: true, index: true },
    attempts: [
      {
        user: { type: ObjectId, ref: 'User', required: true, index: true },
        completedAt: { type: Date, required: true },
        answers: [
          {
            _id: false,
            questionId: { type: ObjectId, required: true },
            selectedOption: { type: Number, required: true, min: 0, max: 3 },
            isCorrect: { type: Boolean, required: true },
          },
        ],
        score: { type: Number, required: true, min: 0 },
      },
    ],
  },
  { timestamps: true },
);

module.exports = mongoose.model('Quiz', quizSchema);
