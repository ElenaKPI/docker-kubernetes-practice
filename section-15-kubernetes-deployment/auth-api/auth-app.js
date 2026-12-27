const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

app.use(express.json());

const tokenKey = process.env.TOKEN_KEY;

// хеш пароля для збереження в базі
app.get('/hashed-pw/:password', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.params.password, 12);
    res.status(200).json({ hashed: hashedPassword });
  } catch (err) {
    res.status(500).json({ message: 'Не вдалося захешувати пароль.' });
  }
});

// перевірка пароля та видача JWT
app.post('/token', async (req, res) => {
  const { password, hashedPassword, uid } = req.body;
  try {
    const isValid = await bcrypt.compare(password, hashedPassword);
    if (!isValid) {
      return res.status(401).json({ message: 'Пароль неправильний.' });
    }
    const token = jwt.sign({ uid: uid }, tokenKey, { expiresIn: '1h' });
    res.status(200).json({ token: token });
  } catch (err) {
    res.status(500).json({ message: 'Не вдалося створити токен.' });
  }
});

// перевірка JWT
app.post('/verify-token', (req, res) => {
  try {
    const decoded = jwt.verify(req.body.token, tokenKey);
    res.status(200).json({ uid: decoded.uid });
  } catch (err) {
    res.status(401).json({ message: 'Токен недійсний.' });
  }
});

app.listen(3000, () => console.log('Auth API слухає порт 3000'));
