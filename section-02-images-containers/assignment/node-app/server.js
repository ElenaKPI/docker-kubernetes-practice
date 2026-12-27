const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Привіт із цього NodeJS-застосунку!</h1>
    <p>Практичне завдання розділу 2: образ зібрано й запущено самостійно.</p>
  `);
});

app.listen(3000);
