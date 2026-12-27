const path = require('path');
const fs = require('fs');

const express = require('express');

const app = express();

// тека з даними задається змінною оточення (ConfigMap у Kubernetes)
const storyFolder = process.env.STORY_FOLDER || 'story';
const filePath = path.join(__dirname, storyFolder, 'text.txt');

app.use(express.json());

app.get('/story', (req, res) => {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      return res.status(500).json({ message: 'Не вдалося відкрити файл з історією.' });
    }
    res.status(200).json({ story: data.toString() });
  });
});

app.post('/story', (req, res) => {
  const newText = req.body.text;
  if (!newText || newText.trim().length === 0) {
    return res.status(422).json({ message: 'Текст не може бути порожнім!' });
  }
  fs.appendFile(filePath, newText + '\n', (err) => {
    if (err) {
      return res.status(500).json({ message: 'Не вдалося зберегти текст.' });
    }
    res.status(201).json({ message: 'Текст додано до історії!' });
  });
});

// навмисне «падіння» контейнера для перевірки збереження даних
app.get('/error', () => {
  process.exit(1);
});

app.listen(3000);
