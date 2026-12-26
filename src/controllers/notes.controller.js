const noteStorage = require("../storage/notes");

function createNote(req, res) {
  const { content, expiresInSeconds, burnAfterRead = false } = req.body || {};

  if (typeof content !== "string" || content.trim().length === 0) {
    return res.status(400).json({ error: "content must be a non-empty string" });
  }

  if (
    !Number.isInteger(expiresInSeconds) ||
    expiresInSeconds <= 0 ||
    expiresInSeconds > 604800
  ) {
    return res.status(400).json({
      error: "expiresInSeconds should be from 1 to 604800"
    });
  }

  if (typeof burnAfterRead !== "boolean") {
    return res.status(400).json({ error: "burnAfterRead must be a boolean" });
  }

  const note = noteStorage.create({
    content,
    expiresInSeconds,
    burnAfterRead
  });

  return res.status(201).json({
    id: note.id,
    expiresAt: note.expiresAt
  });
}

function getNote(req, res) {
  const result = noteStorage.get(req.params.id);

  if (result.status !== "found") {
    return res.status(404).json({
      error: result.status === "expired" ? "Note has expired" : "Note not found"
    });
  }

  return res.status(200).json({
    id: result.note.id,
    content: result.note.content,
    expiresAt: result.note.expiresAt,
    remainingSeconds: result.remainingSeconds
  });
}

function deleteNote(req, res) {
  const deleted = noteStorage.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "Note not found" });
  }

  return res.status(200).json({ message: "Note deleted successfully" });
}

module.exports = { createNote, getNote, deleteNote };
