const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  olKey:     { type: String, required: true, unique: true },
  title:     { type: String, required: true },
  authors:   { type: [String], default: [] },
  firstYear: Number,
  coverId:   Number,
  status:    { type: String, enum: ['want', 'reading', 'read'], default: 'want' },
  rating:    { type: Number, min: 1, max: 5, default: null },
  review:    { type: String, default: '' },
  addedAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Book', bookSchema);
