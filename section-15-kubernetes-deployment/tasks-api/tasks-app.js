const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

const authAddress = process.env.AUTH_API_ADDRESS;

const Task = mongoose.model(
  'Task',
  new mongoose.Schema({
    title: { type: String, required: true },
    text: { type: String, required: true },
    user: { type: String, required: true },
  })
);

// кожен запит має містити заголовок Authorization: Bearer <JWT>
const verifyUser = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ message: 'Потрібна автентифікація.' });
  }
  try {
    const response = await fetch(`http://${authAddress}/verify-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: header.split(' ')[1] }),
    });
    if (!response.ok) {
      return res.status(401).json({ message: 'Токен недійсний.' });
    }
    req.userId = (await response.json()).uid;
    next();
  } catch (err) {
    res.status(500).json({ message: 'Сервіс автентифікації недоступний.' });
  }
};

app.get('/tasks', verifyUser, async (req, res) => {
  const tasks = await Task.find({ user: req.userId });
  res.status(200).json({
    tasks: tasks.map((task) => ({ id: task.id, title: task.title, text: task.text })),
  });
});

app.post('/tasks', verifyUser, async (req, res) => {
  const { title, text } = req.body;
  try {
    const task = await new Task({ title, text, user: req.userId }).save();
    res.status(201).json({ task: { id: task.id, title, text } });
  } catch (err) {
    res.status(422).json({ message: 'Потрібно вказати title і text.' });
  }
});

app.delete('/tasks/:id', verifyUser, async (req, res) => {
  await Task.deleteOne({ _id: req.params.id, user: req.userId });
  res.status(200).json({ message: 'Завдання видалено.' });
});

mongoose
  .connect(process.env.MONGODB_CONNECTION_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('Tasks API: підключено до MongoDB');
    app.listen(3000);
  })
  .catch((err) => {
    console.log('Tasks API: помилка MongoDB:', err.message);
    process.exit(1);
  });
