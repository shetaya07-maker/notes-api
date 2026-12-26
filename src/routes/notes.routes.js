const express = require("express");
const notesController = require("../controllers/notes.controller");

const router = express.Router();

router.post("/", notesController.createNote);
router.get("/:id", notesController.getNote);
router.delete("/:id", notesController.deleteNote);

module.exports = router;