const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  questionId: { type: String, required: true },
  text: { type: String, required: true },
  options: [String],
  answer: { type: String, required: true },
  hint: { type: String },
  difficulty: { type: String, enum: ['EASY', 'MEDIUM', 'HARD'], required: true }
});

const QuizSchema = new mongoose.Schema({
  quizId: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  grade: { type: Number, required: true },
  subject: { type: String, required: true },
  totalQuestions: { type: Number, required: true },
  maxScore: { type: Number, required: true },
  difficulty: { type: String, enum: ['EASY', 'MEDIUM', 'HARD'], required: true },
  questions: [QuestionSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quiz', QuizSchema);
