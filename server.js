const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());

app.get('/api/user', (req, res) => {
  res.json({
    name: "Sadas",
    referralCode: "sadas2025",
    donationsRaised: 1500
  });
});

app.get('/api/leaderboard', (req, res) => {
  res.json([
    { rank: 1, name: "Alice", donations: 3000 },
    { rank: 2, name: "Bob", donations: 2500 },
    { rank: 3, name: "Sadas", donations: 1500 }
  ]);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
