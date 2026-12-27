const fs = require('fs').promises;
const path = require('path');

const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use(express.static('public'));
// збережені відгуки доступні як статичні файли: /feedback/<назва>.txt
app.use('/feedback', express.static('feedback'));

app.get('/', (req, res) => {
  const filePath = path.join(__dirname, 'pages', 'feedback.html');
  res.sendFile(filePath);
});

app.get('/exists', (req, res) => {
  const filePath = path.join(__dirname, 'pages', 'exists.html');
  res.sendFile(filePath);
});

app.post('/create', async (req, res) => {
  const title = req.body.title;
  const content = req.body.text;

  const adjTitle = title.toLowerCase();

  // тимчасовий файл (temp) -> постійний файл (feedback)
  const tempFilePath = path.join(__dirname, 'temp', adjTitle + '.txt');
  const finalFilePath = path.join(__dirname, 'feedback', adjTitle + '.txt');

  await fs.writeFile(tempFilePath, content);

  try {
    await fs.access(finalFilePath);
    // файл із такою назвою вже існує
    res.redirect('/exists');
  } catch {
    // rename не працює між різними файловими системами (томами),
    // тому копіюємо файл і видаляємо тимчасовий
    await fs.copyFile(tempFilePath, finalFilePath);
    await fs.unlink(tempFilePath);
    res.redirect('/');
  }
});

// порт задається змінною оточення PORT (див. ENV у Dockerfile)
app.listen(process.env.PORT);
