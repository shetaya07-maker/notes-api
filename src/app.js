const express = require("express");
const notesRoutes = require("./routes/notes.routes");
const requestLogger = require("./middleware/requestLogger");

const app = express();

app.use(requestLogger);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Expiring Notes API" });
});

app.use("/notes", notesRoutes);

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;