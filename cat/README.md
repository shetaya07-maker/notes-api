# Expiring Notes API

A small REST API built with Node.js and Express for creating temporary notes. A note is removed when its time runs out, and it can also be set to disappear after its first read.

## Storage

The notes are stored in an in-memory JavaScript `Map`. This keeps the project simple, but notes are cleared when the server restarts. A timer removes each note when it expires.

## Run the project

Install the packages:

```bash
npm install
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`.

## Routes

### Create a note

`POST /notes`

```json
{
  "content": "Remember to submit the assignment",
  "expiresInSeconds": 60,
  "burnAfterRead": false
}
```

`burnAfterRead` is optional and defaults to `false`. The expiration time must be between 1 and 604800 seconds (7 days).

Successful response (`201 Created`):

```json
{
  "id": "generated-note-id",
  "expiresAt": "2026-12-26T18:30:00.000Z"
}
```

Invalid input returns `400 Bad Request`.

### Get a note

`GET /notes/:id`

Successful response (`200 OK`):

```json
{
  "id": "generated-note-id",
  "content": "Remember to submit the assignment",
  "expiresAt": "2026-12-26T18:30:00.000Z",
  "remainingSeconds": 42
}
```

A missing, expired, or already-read burn-after-read note returns `404 Not Found`.

### Delete a note

`DELETE /notes/:id`

Successful response (`200 OK`):

```json
{
  "message": "Note deleted successfully"
}
```

A note that does not exist returns `404 Not Found`.

## Example requests

Create:

```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"content":"Hello from my API","expiresInSeconds":60}'
```

Read (replace `NOTE_ID` with the returned ID):

```bash
curl http://localhost:3000/notes/NOTE_ID
```

Delete:

```bash
curl -X DELETE http://localhost:3000/notes/NOTE_ID
```

Create a note that can be read once:

```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d '{"content":"Read this only once","expiresInSeconds":120,"burnAfterRead":true}'
```
