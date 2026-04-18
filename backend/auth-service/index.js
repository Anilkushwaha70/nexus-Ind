const express = require('express');
const app = express();
const port = 3001;

// Middleware to parse JSON bodies
app.use(express.json());

// Dummy user data
const users = [
  { id: 1, username: 'admin', role: 'admin' },
  { id: 2, username: 'user', role: 'user' }
];

// GET endpoint to fetch users
app.get('/users', (req, res) => {
  res.json(users);
});

// POST endpoint for user login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // --- THIS IS A DUMMY AUTHENTICATION ---
  // In a real application, you would validate the password against a hashed version in a database.
  const user = users.find(u => u.username === username);

  if (user) {
    console.log(`Login successful for user: ${username}`);
    // In a real app, the token would be a signed JWT.
    res.json({
      message: 'Login successful',
      token: 'fake-jwt-token-for-' + user.username,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    });
  } else {
    console.log(`Login failed for user: ${username}`);
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.listen(port, () => {
  console.log(`Auth service listening at http://localhost:${port}`);
});
