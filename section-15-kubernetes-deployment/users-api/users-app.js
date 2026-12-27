const path = require('path');
const fs = require('fs');

const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

const authAddress = process.env.AUTH_API_ADDRESS; // auth-service.default:3000
const logFile = path.join('/app', 'users', 'users-log.txt'); // змонтований том

const User = mongoose.model(
  'User',
  new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  })
);

app.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !email.includes('@') || !password || password.trim().length < 7) {
    return res.status(422).json({ message: 'Некоректний email або пароль (мінімум 7 символів).' });
  }
  try {
    if (await User.findOne({ email })) {
      return res.status(422).json({ message: 'Користувач із таким email уже існує.' });
    }
    const response = await fetch(`http://${authAddress}/hashed-pw/${encodeURIComponent(password)}`);
    const { hashed } = await response.json();
    const user = await new User({ email, password: hashed }).save();

    // журнал реєстрацій — у файлі на постійному томі
    fs.appendFileSync(logFile, `${new Date().toISOString()} - ${user.id} - ${email}\n`);

    res.status(201).json({ message: 'Користувача створено.', user: { id: user.id, email } });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Не вдалося створити користувача.' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Користувача не знайдено.' });
    }
    const response = await fetch(`http://${authAddress}/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, hashedPassword: user.password, uid: user.id }),
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(401).json({ message: data.message });
    }
    res.status(200).json({ token: data.token, userId: user.id });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Вхід не вдався.' });
  }
});

app.get('/logs', (req, res) => {
  fs.readFile(logFile, (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Не вдалося прочитати журнал.' });
    }
    res.status(200).json({ logs: data.toString().split('\n').filter(Boolean) });
  });
});

mongoose
  .connect(process.env.MONGODB_CONNECTION_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('Users API: підключено до MongoDB');
    app.listen(3000);
  })
  .catch((err) => {
    console.log('Users API: немає зв\'язку з MongoDB:', err.message);
    process.exit(1);
  });
