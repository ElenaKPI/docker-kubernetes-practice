const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Привіт із Kubernetes!</h1>
    <p>Спробуйте надіслати запит на /error і подивіться, що станеться.</p>
    <p>Це версія 2: застосунок оновлено без зупинки сервісу.</p>
    <p>Под, який відповів: ${process.env.HOSTNAME}</p>
  `);
});

// навмисне «падіння» контейнера: Kubernetes має перезапустити його
app.get('/error', (req, res) => {
  process.exit(1);
});

app.listen(8080);
