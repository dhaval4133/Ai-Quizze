-- Create quizzes table
CREATE TABLE quizzes (
  id VARCHAR(36) PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  grade INT NOT NULL,
  subject VARCHAR(255) NOT NULL,
  total_questions INT NOT NULL,
  max_score INT NOT NULL,
  difficulty VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create questions table
CREATE TABLE questions (
  id VARCHAR(36) PRIMARY KEY,
  quiz_id VARCHAR(36) REFERENCES quizzes(id),
  text TEXT NOT NULL,
  options TEXT[],
  answer VARCHAR(10) NOT NULL,
  hint TEXT,
  difficulty VARCHAR(10) NOT NULL
);

-- Create submissions table
CREATE TABLE submissions (
  id VARCHAR(36) PRIMARY KEY,
  quiz_id VARCHAR(36) REFERENCES quizzes(id),
  username VARCHAR(255) NOT NULL,
  responses JSONB,
  score INT NOT NULL,
  completed_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  improvement_tips TEXT[],
  attempt INT DEFAULT 1
);
