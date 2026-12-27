const express = require('express');

const app = express();

app.use(express.json());

// Навчальна «заглушка» сервісу автентифікації: справжнього хешування немає

app.get('/verify-token/:token', (req, res) => {
  const token = req.params.token;

  if (token === 'abc') {
    return res.status(200).json({ message: 'Токен дійсний.', uid: 'u1' });
  }
  res.status(401).json({ message: 'Токен недійсний.' });
});

app.get('/token/:hashedPassword/:enteredPassword', (req, res) => {
  const { hashedPassword, enteredPassword } = req.params;

  if (hashedPassword === enteredPassword + '_hash') {
    const token = 'abc';
    return res.status(200).json({ message: 'Токен створено.', token: token });
  }
  res.status(401).json({ message: 'Пароль неправильний.' });
});

app.get('/hashed-password/:password', (req, res) => {
  const hashedPassword = req.params.password + '_hash';
  res.status(200).json({ hashedPassword: hashedPassword });
});

app.listen(80);
