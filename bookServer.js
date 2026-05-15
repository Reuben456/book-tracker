require('dotenv').config();

const path = require('path');
const express = require('express');
const mongoose = require('mongoose');

const searchRouter = require('./routes/searchRouter');
const shelfRouter = require('./routes/shelfRouter');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'templates'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/search', searchRouter);
app.use('/shelf', shelfRouter);

app.get('/', (req, res) => {
  res.redirect('/search');
});

const PORT = process.env.PORT || process.argv[2] || 3000;

(async function start() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not set. Edit .env and add your Atlas connection string.');
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`Web server up at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Startup failed:', err.message);
    process.exit(1);
  }
})();
