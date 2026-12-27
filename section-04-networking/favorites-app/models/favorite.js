const { Schema, model } = require('mongoose');

const favoriteSchema = new Schema({
  type: String, // 'movie' | 'character'
  name: String,
  url: String,
});

module.exports = model('Favorite', favoriteSchema);
