const express = require('express');

const router = express.Router();

router.get('/', async (req, res) => {
  const { q, type } = req.query;

  if (!q) {
    return res.render('index');
  }

  const field = type === 'author' ? 'author' : 'title';
  const url = `https://openlibrary.org/search.json?${field}=${encodeURIComponent(q)}&limit=20`;

  try {
    const apiRes = await fetch(url);
    const data = await apiRes.json();

    const docs = (data.docs || []).map(d => ({
      olKey:     d.key,
      title:     d.title || 'Untitled',
      authors:   d.author_name || [],
      firstYear: d.first_publish_year || null,
      coverId:   d.cover_i || null
    }));

    res.render('searchResults', { docs, query: q, type: field });
  } catch (err) {
    console.error('Open Library fetch failed:', err);
    res.status(502).render('confirm', { message: 'Search failed. Please try again.' });
  }
});

module.exports = router;
