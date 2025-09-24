// Leaderboard: top scores for a grade/subject
exports.getLeaderboard = async (req, res) => {
  try {
    const { grade, subject, limit = 10 } = req.query;
    const filter = {};
    if (grade) filter.grade = Number(grade);
    if (subject) filter.subject = subject;
    // Aggregate top scores by user for the given grade/subject
    const pipeline = [
      { $match: filter },
      {
        $group: {
          _id: { username: "$username" },
          maxScore: { $max: "$score" },
          lastSubmission: { $max: "$completedDate" }
        }
      },
      { $sort: { maxScore: -1, lastSubmission: 1 } },
      { $limit: Number(limit) }
    ];
    const results = await Submission.aggregate(pipeline);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch leaderboard', error: err.message });
  }
};
const Quiz = require('../models/Quiz');
const Submission = require('../models/Submission');

const { v4: uuidv4 } = require('uuid');
// Placeholder for AI integration
const aiService = require('../services/aiService');
const emailService = require('../services/emailService');

exports.generateQuiz = async (req, res) => {
  try {
    const { grade, subject, totalQuestions, maxScore, difficulty } = req.body;
    // Adaptive logic: fetch user history and adjust difficulty
    let easy = 0, medium = 0, hard = 0;
    // Fetch last 5 submissions for this user/grade/subject
    const history = await Submission.find({ username: req.user.username, grade, subject }).sort({ completedDate: -1 }).limit(5);
    if (history.length > 0) {
      // Calculate average score percentage
      const avgScore = history.reduce((sum, s) => sum + (s.score / (s.maxScore || totalQuestions)), 0) / history.length;
      // Adjust difficulty based on performance
      if (avgScore >= 0.8) {
        // User is strong: more hard questions
        hard = Math.ceil(totalQuestions * 0.5);
        medium = Math.floor(totalQuestions * 0.3);
        easy = totalQuestions - hard - medium;
      } else if (avgScore >= 0.5) {
        // User is average: balanced
        hard = Math.floor(totalQuestions * 0.2);
        medium = Math.ceil(totalQuestions * 0.5);
        easy = totalQuestions - hard - medium;
      } else {
        // User is weak: more easy questions
        easy = Math.ceil(totalQuestions * 0.6);
        medium = Math.floor(totalQuestions * 0.3);
        hard = totalQuestions - easy - medium;
      }
    } else {
      // No history: use requested difficulty or default to balanced
      if (difficulty === 'HARD') {
        hard = Math.ceil(totalQuestions * 0.5);
        medium = Math.floor(totalQuestions * 0.3);
        easy = totalQuestions - hard - medium;
      } else if (difficulty === 'EASY') {
        easy = Math.ceil(totalQuestions * 0.6);
        medium = Math.floor(totalQuestions * 0.3);
        hard = totalQuestions - easy - medium;
      } else {
        // MEDIUM or not specified
        hard = Math.floor(totalQuestions * 0.2);
        medium = Math.ceil(totalQuestions * 0.5);
        easy = totalQuestions - hard - medium;
      }
    }
    // Generate questions using AI with adaptive difficulty
    const questions = await aiService.generateQuestions({ grade, subject, totalQuestions, easy, medium, hard });
    const quiz = new Quiz({
      quizId: uuidv4(),
      username: req.user.username,
      grade,
      subject,
      totalQuestions,
      maxScore,
      difficulty,
      questions
    });
    await quiz.save();
    res.json({ quizId: quiz.quizId, questions: quiz.questions });
  } catch (err) {
    res.status(500).json({ message: 'Quiz generation failed', error: err.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { quizId, responses, email } = req.body;
    const quiz = await Quiz.findOne({ quizId });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    // Evaluate score using AI
    const { score, improvementTips } = await aiService.evaluateQuiz(quiz, responses);
    const attempt = await Submission.countDocuments({ quizId, username: req.user.username }) + 1;
    const submission = new Submission({
      submissionId: uuidv4(),
      quizId,
      username: req.user.username,
      email,
      responses,
      score,
      improvementTips,
      attempt
    });
    await submission.save();
    // Send result email if email provided
    if (email) {
      try {
        await emailService.sendResultEmail(
          email,
          `Quiz Result for ${quiz.subject}`,
          `You scored ${score} out of ${quiz.maxScore}.\n\nImprovement Tips:\n- ${improvementTips.join('\n- ')}`
        );
      } catch (e) {
        // Log but don't fail the request
        console.error('Email send error:', e.message);
      }
    }
    res.json({ score, improvementTips, attempt });
  } catch (err) {
    res.status(500).json({ message: 'Quiz submission failed', error: err.message });
  }
};

exports.getQuizHistory = async (req, res) => {
  try {
    const { grade, subject, marks, from, to } = req.query;
    const filter = { username: req.user.username };
    if (grade) filter.grade = Number(grade);
    if (subject) filter.subject = subject;
    if (marks) filter.score = { $gte: Number(marks) };
    if (from || to) {
      filter.completedDate = {};
      if (from) filter.completedDate.$gte = new Date(from);
      if (to) filter.completedDate.$lte = new Date(to);
    }
    // Join with quiz for grade/subject
    const submissions = await Submission.find(filter);
    res.json(submissions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch history', error: err.message });
  }
};

exports.retryQuiz = async (req, res) => {
  try {
    const { quizId } = req.body;
    const quiz = await Quiz.findOne({ quizId });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    // Return quiz questions for retry
    res.json({ quizId: quiz.quizId, questions: quiz.questions });
  } catch (err) {
    res.status(500).json({ message: 'Retry failed', error: err.message });
  }
};

exports.getHint = async (req, res) => {
  try {
    const { quizId, questionId } = req.params;
    const quiz = await Quiz.findOne({ quizId });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    const question = quiz.questions.find(q => q.questionId === questionId);
    if (!question) return res.status(404).json({ message: 'Question not found' });
    // Generate hint using AI
    const hint = await aiService.generateHint(question);
    res.json({ hint });
  } catch (err) {
    res.status(500).json({ message: 'Hint generation failed', error: err.message });
  }
};
