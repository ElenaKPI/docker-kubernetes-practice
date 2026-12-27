const fs = require('fs');
const path = require('path');

const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');

const Goal = require('./models/goal');

const app = express();

// журнал запитів пишеться у файл logs/access.log (іменований том «logs»)
const accessLogStream = fs.createWriteStream(
  path.join(__dirname, 'logs', 'access.log'),
  { flags: 'a' }
);

app.use(morgan('combined', { stream: accessLogStream }));

app.use(express.json());

// CORS: фронтенд працює в браузері на іншому порту
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.get('/goals', async (req, res) => {
  console.log('ОТРИМАННЯ ЦІЛЕЙ');
  try {
    const goals = await Goal.find();
    res.status(200).json({
      goals: goals.map((goal) => ({ id: goal.id, text: goal.text })),
    });
    console.log('ЦІЛІ ОТРИМАНО');
  } catch (err) {
    console.error('ПОМИЛКА ОТРИМАННЯ ЦІЛЕЙ');
    console.error(err.message);
    res.status(500).json({ message: 'Не вдалося завантажити цілі.' });
  }
});

app.post('/goals', async (req, res) => {
  console.log('ЗБЕРЕЖЕННЯ ЦІЛІ');
  const goalText = req.body.text;

  if (!goalText || goalText.trim().length === 0) {
    console.log('НЕКОРЕКТНІ ДАНІ — ПОРОЖНІЙ ТЕКСТ');
    return res.status(422).json({ message: 'Некоректний текст цілі.' });
  }

  const goal = new Goal({ text: goalText });

  try {
    await goal.save();
    res.status(201).json({ message: 'Ціль збережено', goal: { id: goal.id, text: goalText } });
    console.log('НОВУ ЦІЛЬ ЗБЕРЕЖЕНО');
  } catch (err) {
    console.error('ПОМИЛКА ЗБЕРЕЖЕННЯ ЦІЛІ');
    console.error(err.message);
    res.status(500).json({ message: 'Не вдалося зберегти ціль.' });
  }
});

app.delete('/goals/:id', async (req, res) => {
  console.log('ВИДАЛЕННЯ ЦІЛІ');
  try {
    await Goal.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: 'Ціль видалено!' });
    console.log('ЦІЛЬ ВИДАЛЕНО');
  } catch (err) {
    console.error('ПОМИЛКА ВИДАЛЕННЯ ЦІЛІ');
    console.error(err.message);
    res.status(500).json({ message: 'Не вдалося видалити ціль.' });
  }
});

// Облікові дані й адреса бази передаються змінними оточення
const mongoUser = process.env.MONGODB_USERNAME;
const mongoPassword = process.env.MONGODB_PASSWORD;
const mongoHost = process.env.MONGODB_HOST || 'mongodb';

mongoose
  .connect(
    `mongodb://${mongoUser}:${mongoPassword}@${mongoHost}:27017/course-goals?authSource=admin`,
    { serverSelectionTimeoutMS: 10000 }
  )
  .then(() => {
    console.log('ПІДКЛЮЧЕНО ДО MONGODB');
    app.listen(80);
  })
  .catch((err) => {
    console.error('НЕ ВДАЛОСЯ ПІДКЛЮЧИТИСЯ ДО MONGODB');
    console.error(err.message);
    process.exit(1);
  });
