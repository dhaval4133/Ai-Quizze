// Placeholder AI service. Replace with real AI API integration (e.g., Groq, OpenAI)
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

exports.generateQuestions = async ({ grade, subject, totalQuestions, easy = 0, medium = 0, hard = 0 }) => {
  // Simulate AI question generation with adaptive difficulty
  let questions = [];
  let idx = 1;
  for (let i = 0; i < easy; i++) {
    questions.push({
      questionId: uuidv4(),
      text: `Sample ${subject} question ${idx++} for grade ${grade} (EASY)`,
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      hint: `Hint for question ${idx - 1}`,
      difficulty: 'EASY'
    });
  }
  for (let i = 0; i < medium; i++) {
    questions.push({
      questionId: uuidv4(),
      text: `Sample ${subject} question ${idx++} for grade ${grade} (MEDIUM)`,
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      hint: `Hint for question ${idx - 1}`,
      difficulty: 'MEDIUM'
    });
  }
  for (let i = 0; i < hard; i++) {
    questions.push({
      questionId: uuidv4(),
      text: `Sample ${subject} question ${idx++} for grade ${grade} (HARD)`,
      options: ['A', 'B', 'C', 'D'],
      answer: 'A',
      hint: `Hint for question ${idx - 1}`,
      difficulty: 'HARD'
    });
  }
  // Shuffle questions
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  return questions;
};

exports.evaluateQuiz = async (quiz, responses) => {
  // Simulate AI evaluation
  let score = 0;
  const mistakes = [];
  quiz.questions.forEach((q, i) => {
    const userResp = responses.find(r => r.questionId === q.questionId);
    if (userResp && userResp.userResponse === q.answer) score++;
    else mistakes.push(q);
  });
  // Simulate AI improvement tips
  const improvementTips = mistakes.length
    ? [
        'Review the concepts for the questions you missed.',
        'Practice similar questions to improve your score.'
      ]
    : ['Great job!'];
  return { score, improvementTips };
};

exports.generateHint = async (question) => {
  // Simulate AI hint
  return question.hint || 'Think carefully about the options.';
};
