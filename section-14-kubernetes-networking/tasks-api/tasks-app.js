const path = require('path');
const fs = require('fs');

const express = require('express');

const filePath = path.join(__dirname, process.env.TASKS_FOLDER || 'tasks', 'tasks.txt');
const authAddress = process.env.AUTH_ADDRESS;

const app = express();

app.use(express.json());

// CORS — фронтенд у браузері звертається з іншого домену/порту
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// перевірка токена через Auth API (под -> под)
const extractAndVerifyToken = async (headers) => {
  if (!headers.authorization) {
    throw new Error('Токен не передано.');
  }
  const token = headers.authorization.split(' ')[1]; // формат: "Bearer TOKEN"

  const response = await fetch(`http://${authAddress}/verify-token/${token}`);
  if (!response.ok) {
    throw new Error('Токен недійсний.');
  }
  const data = await response.json();
  return data.uid;
};

app.get('/tasks', async (req, res) => {
  try {
    await extractAndVerifyToken(req.headers);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: 'Не вдалося завантажити завдання.' });
      }
      const strData = data.toString();
      const entries = strData.split('TASK_SPLIT');
      entries.pop(); // останній елемент — порожній рядок
      console.log(entries);
      const tasks = entries.map((json) => JSON.parse(json));
      res.status(200).json({ message: 'Завдання завантажено.', tasks: tasks });
    });
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: err.message || 'Не вдалося завантажити завдання.' });
  }
});

app.post('/tasks', async (req, res) => {
  try {
    await extractAndVerifyToken(req.headers);
    const { text, title } = req.body;
    const task = { title, text };
    const jsonTask = JSON.stringify(task);
    fs.appendFile(filePath, jsonTask + 'TASK_SPLIT', (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: 'Не вдалося зберегти завдання.' });
      }
      res.status(201).json({ message: 'Завдання збережено.', createdTask: task });
    });
  } catch (err) {
    return res.status(401).json({ message: 'Не вдалося перевірити токен.' });
  }
});

app.listen(8000);
