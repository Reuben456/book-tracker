# Book Reading Tracker

Submitted by: Reuben Puthumana (rputhum4)

Group Members: Reuben Puthumana (rputhum4)

App Description: A single-user web app to search books via the Open Library API and track them on want-to-read / reading / read shelves with ratings and reviews.

YouTube Video Link: https://youtu.be/BKt-JDn27Lw

APIs: Open Library Search API (https://openlibrary.org/dev/docs/api/search)

Contact Email: rputhum4@umd.edu

Deployed App Link: https://book-tracker-7vx4.onrender.com

AI Use: 1. Claude Code

---

## Local development

1. `npm install`
2. Edit `.env` and replace the placeholder with your real MongoDB Atlas URI
3. `npm start`
4. Open http://localhost:3000

## Deployment (Render)

1. Push this repo to GitHub
2. render.com → New → Web Service → connect repo
3. Build command: `npm install` · Start command: `npm start`
4. Environment → add `MONGO_URI` with your Atlas connection string
5. Wait for build to finish, open the live URL
