# AI Quizzer Backend

## Setup Instructions

1. **Install dependencies:**
   ```sh
   cd backend
   npm install
   ```
2. **Configure environment:**
   - Edit `.env` for MongoDB URI and JWT secret if needed.
3. **Run locally:**
   ```sh
   npm run dev
   ```
4. **API Docs:**
   - Visit [http://localhost:4000/api-docs](http://localhost:4000/api-docs) for Swagger UI.

## AI Integration Details
- AI logic is mocked in `src/services/aiService.js`.
- Replace with real AI API (e.g., Groq, OpenAI) for production.

## Database
- MongoDB collections: `quizzes`, `submissions`.
- Models in `src/models/`.


## Known Issues
- AI features are mocked for demo.
- No email/notification or Redis caching yet.

---

## Endpoints
- **POST /api/auth/login**: Get JWT token
- **POST /api/quiz/generate**: Generate quiz (AI)
- **POST /api/quiz/submit**: Submit answers, get score (AI)
- **GET /api/quiz/history**: Get quiz history (filters)
- **POST /api/quiz/retry**: Retry quiz
- **GET /api/quiz/hint/:quizId/:questionId**: Get AI hint

See Swagger docs for details.
