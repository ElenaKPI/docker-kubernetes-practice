const express = require('express');

const app = express();

let userGoal = 'Вивчити Docker!';

app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send(`
    <html lang="uk">
      <head>
        <meta charset="utf-8">
        <title>Моя навчальна ціль</title>
        <link rel="stylesheet" href="styles.css">
      </head>
      <body>
        <section>
          <h2>Моя навчальна ціль</h2>
          <h3>${userGoal}</h3>
        </section>
        <form action="/store-goal" method="POST">
          <div class="form-control">
            <label>Нова ціль</label>
            <input type="text" name="goal">
          </div>
          <button>Зберегти ціль</button>
        </form>
      </body>
    </html>
  `);
});

app.post('/store-goal', (req, res) => {
  const enteredGoal = req.body.goal;
  console.log(enteredGoal);
  userGoal = enteredGoal;
  res.redirect('/');
});

app.listen(80);
