const express = require('express');

const app = express();

app.use(express.json());

// Адреса Auth API: localhost (той самий под), IP сервісу або DNS-ім'я сервісу
const authAddress = process.env.AUTH_ADDRESS;

app.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!password || password.trim().length === 0 || !email || email.trim().length === 0) {
    return res.status(422).json({ message: 'Потрібно вказати email і пароль.' });
  }

  try {
    const response = await fetch(`http://${authAddress}/hashed-password/${password}`);
    const data = await response.json();
    // тут мав би бути запис користувача в базу даних
    console.log(data.hashedPassword, email);
    res.status(201).json({ message: 'Користувача створено!' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Не вдалося створити користувача — спробуйте пізніше.' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!password || password.trim().length === 0 || !email || email.trim().length === 0) {
    return res.status(422).json({ message: 'Потрібно вказати email і пароль.' });
  }

  // «збережений» хеш: у навчальному прикладі бази даних немає
  const hashedPassword = password + '_hash';

  try {
    const response = await fetch(`http://${authAddress}/token/${hashedPassword}/${password}`);
    const data = await response.json();
    if (response.status === 200) {
      return res.status(200).json({ token: data.token });
    }
    res.status(response.status).json({ message: 'Вхід не вдався.' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Сервіс автентифікації недоступний.' });
  }
});

app.listen(8080);
