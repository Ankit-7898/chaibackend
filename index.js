require('dotenv').config();
const express = require('express');
const app = express();
const port = 7000;

app.get('/node', (req, res) => {
  res.send('I am learning Node JS');
});

app.get('/', (req, res) => {
  res.send('<h2>lets start chai aur code</h2>');
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${port}`);
});

