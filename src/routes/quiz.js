const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/auth');
const quizController = require('../controllers/quizController');


/**
 * @swagger
 * /api/quiz/generate:
 *   post:
 *     summary: Generate a new quiz (AI-powered)
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               grade:
 *                 type: integer
 *               subject:
 *                 type: string
 *               totalQuestions:
 *                 type: integer
 *               maxScore:
 *                 type: integer
 *               difficulty:
 *                 type: string
 *                 enum: [EASY, MEDIUM, HARD]
 *     responses:
 *       200:
 *         description: Quiz generated
 *
 * /api/quiz/submit:
 *   post:
 *     summary: Submit quiz answers and get evaluated score
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quizId:
 *                 type: string
 *               responses:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     questionId:
 *                       type: string
 *                     userResponse:
 *                       type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Quiz evaluated
 *
 * /api/quiz/history:
 *   get:
 *     summary: Get quiz history and scores with filters
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: grade
 *         schema:
 *           type: integer
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *       - in: query
 *         name: marks
 *         schema:
 *           type: integer
 *       - in: query
 *         name: from
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: to
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Quiz history
 *
 * /api/quiz/retry:
 *   post:
 *     summary: Retry a quiz and re-evaluate scores
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quizId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Quiz for retry
 *
 * /api/quiz/hint/{quizId}/{questionId}:
 *   get:
 *     summary: Get AI-generated hint for a question
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Hint generated
 *
 * /api/quiz/leaderboard:
 *   get:
 *     summary: Get leaderboard for top scores
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: grade
 *         schema:
 *           type: integer
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Leaderboard data
 */

// All quiz endpoints require authentication
router.post('/generate', authenticateToken, quizController.generateQuiz);
router.post('/submit', authenticateToken, quizController.submitQuiz);
router.get('/history', authenticateToken, quizController.getQuizHistory);
router.post('/retry', authenticateToken, quizController.retryQuiz);
router.get('/hint/:quizId/:questionId', authenticateToken, quizController.getHint);
router.get('/leaderboard', authenticateToken, quizController.getLeaderboard);

module.exports = router;
