const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
  submissionId: { type: String, required: true, unique: true },
  quizId: { type: String, required: true },
  username: { type: String, required: true },
  email: { type: String },
  responses: [
    {
      questionId: String,
      userResponse: String
    }
  ],
  score: { type: Number, required: true },
  completedDate: { type: Date, default: Date.now },
  improvementTips: [String],
  attempt: { type: Number, default: 1 }
});

module.exports = mongoose.model('Submission', SubmissionSchema);
