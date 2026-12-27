import express from 'express';

import connectToDatabase from './helpers.mjs';

const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h2>Привіт із Docker-контейнера!</h2>
    <p>Версія Node.js усередині контейнера: ${process.version}</p>
  `);
});

// top-level await працює лише в сучасних версіях Node.js —
// саме тому зручно, що версія Node зафіксована в образі
await connectToDatabase();

app.listen(3000, () => console.log('Сервер слухає порт 3000'));
