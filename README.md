# Book Reading Tracker

Submitted by: TODO (your name + directory ID)
Group Members: TODO (your name + directory ID — solo)
App Description: A single-user web app to search books via the Open Library API and track them on want-to-read / reading / read shelves with ratings and reviews.
YouTube Video Link: TODO (record after deployment)
APIs: Open Library Search API (https://openlibrary.org/dev/docs/api/search)
Contact Email: TODO (your email)
Deployed App Link: TODO (your Render URL)
AI Use: 1. Claude Code

---

## Local development

1. `npm install`
2. Edit `.env` and replace placeholders with your real MongoDB Atlas URI
3. `npm start`
4. Open http://localhost:3000

## Deployment (Render)

1. Push this repo to GitHub
2. render.com → New → Web Service → connect repo
3. Build command: `npm install` · Start command: `npm start`
4. Environment → add `MONGO_URI` with your Atlas connection string
5. Wait for build to finish, open the live URL

## View contract (what each EJS template receives)

Templates live in `templates/` and are passed these locals from the routers:

| Template | Locals |
|---|---|
| `index.ejs` | none — render a search form `<form action="/search" method="GET">` with `<input name="q">` and a radio/select `name="type"` (values `title` or `author`) |
| `searchResults.ejs` | `docs` (array of `{olKey, title, authors[], firstYear, coverId}`), `query`, `type` |
| `shelf.ejs` | `books` (array of Book documents), `status` (one of `want`/`reading`/`read`) |
| `bookDetail.ejs` | `book` (Book document) |
| `confirm.ejs` | `message` (string) |

Cover image URL: `https://covers.openlibrary.org/b/id/{coverId}-M.jpg` (handle `coverId` being null with a placeholder).

## Add-to-shelf form (used in `searchResults.ejs`)

Each result needs its own form posting to `/shelf/add`:

```html
<form action="/shelf/add" method="POST">
  <input type="hidden" name="olKey"     value="<%= doc.olKey %>">
  <input type="hidden" name="title"     value="<%= doc.title %>">
  <input type="hidden" name="authors"   value="<%= doc.authors.join('|') %>">
  <input type="hidden" name="firstYear" value="<%= doc.firstYear %>">
  <input type="hidden" name="coverId"   value="<%= doc.coverId %>">
  <select name="status">
    <option value="want">Want to read</option>
    <option value="reading">Reading</option>
    <option value="read">Read</option>
  </select>
  <button type="submit">Add</button>
</form>
```

The router splits `authors` on `|` back into an array.

## CSS file

Create `public/styles.css` with at minimum:
- a Google Font `@import` (e.g. Lora, Inter, Merriweather)
- `body { background-color, color, font-size, font-family }`
- one more selector with `background-color`/`color`/`font-size`

Link it in each EJS view with `<link rel="stylesheet" href="/styles.css">`.
