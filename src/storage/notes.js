const { randomUUID } = require("crypto");

const notes = new Map();
const timers = new Map();

function remove(id) {
  const timer = timers.get(id);

  if (timer) {
    clearTimeout(timer);
    timers.delete(id);
  }

  return notes.delete(id);
}

function create({ content, expiresInSeconds, burnAfterRead = false }) {
  const id = randomUUID();
  const endTime = Date.now() + expiresInSeconds * 1000;

  const note = {
    id,
    content,
    expiresAt: new Date(endTime).toISOString(),
    endTime,
    burnAfterRead
  };

  notes.set(id, note);

  const timer = setTimeout(() => remove(id), expiresInSeconds * 1000);
  timers.set(id, timer);

  return note;
}

function get(id) {
  const note = notes.get(id);

  if (!note) {
    return { status: "not_found" };
  }

  const leftMs = note.endTime - Date.now();

  if (leftMs <= 0) {
    remove(id);
    return { status: "expired" };
  }

  const remainingSeconds = Math.ceil(leftMs / 1000);

  if (note.burnAfterRead) {
    remove(id);
  }

  return { status: "found", note, remainingSeconds };
}

module.exports = { create, get, remove };
