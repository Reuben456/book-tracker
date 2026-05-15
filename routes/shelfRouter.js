const express = require('express');
const Book = require('../models/Book');

const router = express.Router();

const SHELVES = ['want', 'reading', 'read'];

router.post('/add', async (req, res) => {
  const { olKey, title, authors, firstYear, coverId, status } = req.body;
  const authorsArr = Array.isArray(authors)
    ? authors
    : (authors ? String(authors).split('|').filter(Boolean) : []);

  try {
    await Book.findOneAndUpdate(
      { olKey },
      {
        olKey,
        title,
        authors:   authorsArr,
        firstYear: firstYear ? Number(firstYear) : undefined,
        coverId:   coverId ? Number(coverId) : undefined,
        status:    SHELVES.includes(status) ? status : 'want'
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.render('confirm', { message: `Added "${title}" to your "${status}" shelf.` });
  } catch (err) {
    console.error('Add failed:', err);
    res.status(500).render('confirm', { message: 'Failed to add book.' });
  }
});

router.get('/book/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).render('confirm', { message: 'Book not found.' });
    }
    res.render('bookDetail', { book });
  } catch (err) {
    res.status(400).render('confirm', { message: 'Invalid book id.' });
  }
});

router.post('/book/:id/status', async (req, res) => {
  const { status } = req.body;
  if (!SHELVES.includes(status)) {
    return res.status(400).render('confirm', { message: 'Invalid status.' });
  }
  await Book.findByIdAndUpdate(req.params.id, { status });
  res.redirect(`/shelf/${status}`);
});

router.post('/book/:id/review', async (req, res) => {
  const { rating, review } = req.body;
  const ratingNum = Number(rating);
  await Book.findByIdAndUpdate(req.params.id, {
    rating: Number.isFinite(ratingNum) && ratingNum >= 1 && ratingNum <= 5 ? ratingNum : null,
    review: review || ''
  });
  res.redirect('/shelf/read');
});

router.post('/book/:id/delete', async (req, res) => {
  const book = await Book.findById(req.params.id);
  await Book.findByIdAndDelete(req.params.id);
  res.render('confirm', { message: book ? `Removed "${book.title}".` : 'Book removed.' });
});

router.get('/:status', async (req, res) => {
  const { status } = req.params;
  if (!SHELVES.includes(status)) {
    return res.status(404).render('confirm', { message: 'Unknown shelf.' });
  }
  const books = await Book.find({ status }).sort({ addedAt: -1 });
  res.render('shelf', { books, status });
});

module.exports = router;
