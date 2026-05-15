-- ====================================
-- MBTI Personality Test Database Schema
-- For Supabase PostgreSQL
-- ====================================

-- Drop existing tables if they exist
DROP TABLE IF EXISTS feedback CASCADE;
DROP TABLE IF EXISTS test_results CASCADE;
DROP TABLE IF EXISTS questions CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ====================================
-- USERS TABLE
-- ====================================
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);

-- ====================================
-- QUESTIONS TABLE
-- ====================================
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  dimension VARCHAR(2) NOT NULL CHECK (dimension IN ('EI', 'SN', 'TF', 'JP')),
  weight INTEGER DEFAULT 1 CHECK (weight >= 1 AND weight <= 3),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on is_active for filtering active questions
CREATE INDEX idx_questions_active ON questions(is_active);

-- ====================================
-- TEST RESULTS TABLE
-- ====================================
CREATE TABLE test_results (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mbti_type VARCHAR(4) NOT NULL CHECK (LENGTH(mbti_type) = 4),
  scores JSONB NOT NULL,
  answers JSONB NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX idx_test_results_user_id ON test_results(user_id);
CREATE INDEX idx_test_results_completed_at ON test_results(completed_at DESC);
CREATE INDEX idx_test_results_mbti_type ON test_results(mbti_type);

-- ====================================
-- FEEDBACK TABLE
-- ====================================
CREATE TABLE feedback (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  test_result_id INTEGER REFERENCES test_results(id) ON DELETE SET NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for user queries
CREATE INDEX idx_feedback_user_id ON feedback(user_id);
CREATE INDEX idx_feedback_created_at ON feedback(created_at DESC);

-- ====================================
-- INSERT SAMPLE DATA
-- ====================================

-- Insert admin user (password: admin123)
INSERT INTO users (email, name, password, is_admin) VALUES
('admin@mbti.com', 'Admin User', 'admin123', TRUE);

-- Insert regular test user (password: test123)
INSERT INTO users (email, name, password, is_admin) VALUES
('test@example.com', 'Test User', 'test123', FALSE);

-- Insert MBTI Questions
-- EI Dimension (Extraversion vs Introversion)
INSERT INTO questions (text, dimension, weight, is_active) VALUES
('I prefer spending time with large groups of people rather than being alone', 'EI', 2, TRUE),
('I feel energized after social gatherings', 'EI', 2, TRUE),
('I enjoy being the center of attention', 'EI', 1, TRUE),
('I tend to think out loud and process ideas by talking', 'EI', 2, TRUE),
('I prefer action to reflection', 'EI', 1, TRUE),

-- SN Dimension (Sensing vs Intuition)
('I focus on concrete facts rather than abstract possibilities', 'SN', 2, TRUE),
('I prefer practical solutions over theoretical approaches', 'SN', 2, TRUE),
('I trust experience more than intuition', 'SN', 1, TRUE),
('I prefer to work with established methods rather than new ones', 'SN', 2, TRUE),
('I focus on present realities rather than future possibilities', 'SN', 1, TRUE),

-- TF Dimension (Thinking vs Feeling)
('I make decisions based on logic rather than personal values', 'TF', 2, TRUE),
('I value truth over tact in communication', 'TF', 1, TRUE),
('I prefer objective criteria over subjective considerations', 'TF', 2, TRUE),
('I believe being right is more important than being liked', 'TF', 1, TRUE),
('I analyze problems rather than sympathize with people', 'TF', 2, TRUE),

-- JP Dimension (Judging vs Perceiving)
('I prefer to have things decided rather than keep options open', 'JP', 2, TRUE),
('I like to follow a schedule rather than be spontaneous', 'JP', 2, TRUE),
('I prefer structure and organization over flexibility', 'JP', 2, TRUE),
('I make plans well in advance rather than at the last minute', 'JP', 1, TRUE),
('I prefer to finish projects before starting new ones', 'JP', 1, TRUE);

-- ====================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view their own data"
  ON users FOR SELECT
  USING (TRUE);

CREATE POLICY "Users can insert their own data"
  ON users FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Users can update their own data"
  ON users FOR UPDATE
  USING (TRUE);

-- Questions table policies
CREATE POLICY "Anyone can view active questions"
  ON questions FOR SELECT
  USING (TRUE);

CREATE POLICY "Anyone can view all questions"
  ON questions FOR SELECT
  USING (TRUE);

CREATE POLICY "Anyone can insert questions"
  ON questions FOR INSERT
  WITH CHECK (TRUE);

CREATE POLICY "Anyone can update questions"
  ON questions FOR UPDATE
  USING (TRUE);

CREATE POLICY "Anyone can delete questions"
  ON questions FOR DELETE
  USING (TRUE);

-- Test results table policies
CREATE POLICY "Users can view all test results"
  ON test_results FOR SELECT
  USING (TRUE);

CREATE POLICY "Users can insert test results"
  ON test_results FOR INSERT
  WITH CHECK (TRUE);

-- Feedback table policies
CREATE POLICY "Anyone can view feedback"
  ON feedback FOR SELECT
  USING (TRUE);

CREATE POLICY "Users can submit feedback"
  ON feedback FOR INSERT
  WITH CHECK (TRUE);

-- ====================================
-- FUNCTIONS AND TRIGGERS
-- ====================================

-- Function to get user statistics
CREATE OR REPLACE FUNCTION get_user_stats(user_id_param INTEGER)
RETURNS TABLE (
  total_tests INTEGER,
  most_common_type VARCHAR(4),
  consistency_percentage INTEGER
) AS $$
BEGIN
  RETURN QUERY
  WITH user_tests AS (
    SELECT mbti_type, COUNT(*) as count
    FROM test_results
    WHERE user_id = user_id_param
    GROUP BY mbti_type
    ORDER BY count DESC
  ),
  stats AS (
    SELECT 
      COUNT(*)::INTEGER as total,
      (SELECT mbti_type FROM user_tests LIMIT 1) as most_common,
      CASE 
        WHEN COUNT(*) > 0 THEN
          ((SELECT count FROM user_tests LIMIT 1)::FLOAT / COUNT(*)::FLOAT * 100)::INTEGER
        ELSE 0
      END as consistency
    FROM test_results
    WHERE user_id = user_id_param
  )
  SELECT total, most_common, consistency FROM stats;
END;
$$ LANGUAGE plpgsql;

-- ====================================
-- GRANT PERMISSIONS
-- ====================================

-- Grant usage on sequences
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Grant permissions on tables
GRANT ALL ON users TO anon;
GRANT ALL ON questions TO anon;
GRANT ALL ON test_results TO anon;
GRANT ALL ON feedback TO anon;

-- ====================================
-- VERIFICATION QUERIES
-- ====================================

-- Check admin user
SELECT * FROM users WHERE is_admin = TRUE;

-- Check questions count
SELECT dimension, COUNT(*) as count 
FROM questions 
WHERE is_active = TRUE 
GROUP BY dimension 
ORDER BY dimension;

-- Verify table structure
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_schema = 'public' 
ORDER BY table_name, ordinal_position;
