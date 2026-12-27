const express = require('express');
const mongoose = require('mongoose');

const Favorite = require('./models/favorite');

const app = express();

app.use(express.json());

// 1) Контейнер -> власна база даних (інший контейнер або хост-машина)
app.get('/favorites', async (req, res) => {
  const favorites = await Favorite.find();
  res.status(200).json({ favorites: favorites });
});

app.post('/favorites', async (req, res) => {
  const { name, type, url } = req.body;

  try {
    if (type !== 'movie' && type !== 'character') {
      throw new Error('"type" має бути "movie" або "character"!');
    }
    const existingFav = await Favorite.findOne({ name: name });
    if (existingFav) {
      throw new Error('Такий запис уже є в улюблених!');
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  const favorite = new Favorite({ name, type, url });

  try {
    await favorite.save();
    res.status(201).json({ message: 'Збережено!', favorite: favorite.toObject() });
  } catch (error) {
    res.status(500).json({ message: 'Щось пішло не так.' });
  }
});

// 2) Контейнер -> всесвітня мережа (зовнішній API)
app.get('/movies', async (req, res) => {
  try {
    const response = await fetch('https://swapi.dev/api/films');
    const data = await response.json();
    res.status(200).json({ movies: data });
  } catch (error) {
    res.status(500).json({ message: 'Не вдалося отримати дані з API.' });
  }
});

app.get('/people', async (req, res) => {
  try {
    const response = await fetch('https://swapi.dev/api/people');
    const data = await response.json();
    res.status(200).json({ people: data });
  } catch (error) {
    res.status(500).json({ message: 'Не вдалося отримати дані з API.' });
  }
});

// Адреса MongoDB:
//   localhost             — база на тій самій машині (без Docker)
//   host.docker.internal  — база на хост-машині, застосунок у контейнері
//   172.17.0.x            — IP-адреса контейнера з базою
//   mongodb               — ім'я контейнера в спільній мережі Docker
const mongoHost = process.env.MONGODB_HOST || 'localhost';

mongoose
  .connect(`mongodb://${mongoHost}:27017/swfavorites`, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log(`Підключено до MongoDB: ${mongoHost}`);
    app.listen(3000);
  })
  .catch((err) => {
    console.log(`Не вдалося підключитися до MongoDB (${mongoHost}):`, err.message);
    process.exit(1);
  });
