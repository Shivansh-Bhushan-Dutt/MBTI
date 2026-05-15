const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage (replace with database in production)
const users = [];
const testResults = [];
let userIdCounter = 1;
let testIdCounter = 1;

// Routes

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'MBTI Test API is running!' });
});

// User Registration
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ error: 'User already exists' });
  }
  
  const newUser = {
    id: userIdCounter++,
    name,
    email,
    password, // In production, hash this!
    isAdmin: false,
    createdAt: new Date()
  };
  
  users.push(newUser);
  
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({ 
    message: 'User registered successfully',
    user: userWithoutPassword 
  });
});

// User Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const { password: _, ...userWithoutPassword } = user;
  res.json({ 
    message: 'Login successful',
    user: userWithoutPassword 
  });
});

// Calculate MBTI Type
function calculateMBTIType(answers) {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  
  answers.forEach(answer => {
    const { dimension, value } = answer;
    
    if (dimension === 'EI') {
      if (value <= 2) scores.E++;
      else if (value >= 4) scores.I++;
    } else if (dimension === 'SN') {
      if (value <= 2) scores.S++;
      else if (value >= 4) scores.N++;
    } else if (dimension === 'TF') {
      if (value <= 2) scores.T++;
      else if (value >= 4) scores.F++;
    } else if (dimension === 'JP') {
      if (value <= 2) scores.J++;
      else if (value >= 4) scores.P++;
    }
  });
  
  const type = 
    (scores.E > scores.I ? 'E' : 'I') +
    (scores.S > scores.N ? 'S' : 'N') +
    (scores.T > scores.F ? 'T' : 'F') +
    (scores.J > scores.P ? 'J' : 'P');
  
  return { type, scores };
}

// Submit Test Results
app.post('/api/test/submit', (req, res) => {
  const { userId, answers } = req.body;
  
  if (!userId || !answers || !Array.isArray(answers)) {
    return res.status(400).json({ error: 'Invalid request data' });
  }
  
  const { type, scores } = calculateMBTIType(answers);
  
  const testResult = {
    id: testIdCounter++,
    userId,
    mbtiType: type,
    scores,
    answers,
    completedAt: new Date()
  };
  
  testResults.push(testResult);
  
  res.status(201).json({
    message: 'Test submitted successfully',
    result: testResult
  });
});

// Get User's Test History
app.get('/api/test/history/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  
  const userTests = testResults.filter(t => t.userId === userId);
  
  res.json({
    tests: userTests
  });
});

// Get Specific Test Result
app.get('/api/test/result/:testId', (req, res) => {
  const testId = parseInt(req.params.testId);
  
  const result = testResults.find(t => t.id === testId);
  
  if (!result) {
    return res.status(404).json({ error: 'Test result not found' });
  }
  
  res.json({ result });
});

// Admin: Get All Users
app.get('/api/admin/users', (req, res) => {
  const usersWithoutPasswords = users.map(({ password, ...user }) => user);
  res.json({ users: usersWithoutPasswords });
});

// Admin: Get All Test Results
app.get('/api/admin/results', (req, res) => {
  res.json({ results: testResults });
});

// Admin: Get Statistics
app.get('/api/admin/stats', (req, res) => {
  const typeDistribution = {};
  testResults.forEach(result => {
    typeDistribution[result.mbtiType] = (typeDistribution[result.mbtiType] || 0) + 1;
  });
  
  const stats = {
    totalUsers: users.length,
    totalTests: testResults.length,
    typeDistribution,
    recentTests: testResults.slice(-10).reverse()
  };
  
  res.json({ stats });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 MBTI Backend server is running on port ${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}`);
});
