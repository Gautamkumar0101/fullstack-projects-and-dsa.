# Notes App

Write, search and delete notes.

**Stack:** Node.js, Express, HTML, CSS, JavaScript. Data is stored in a JSON file.

## Run

```bash
npm install
npm start      # http://localhost:3000
npm test
```

## API

- `GET /api/notes?q=text`
- `POST /api/notes`
- `DELETE /api/notes/:id`
