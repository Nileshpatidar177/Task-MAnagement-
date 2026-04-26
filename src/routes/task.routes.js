const express = require("express");
const router = express.Router();
const { addTask, getTasks, deleteTask } = require("../controllers/task.controller");

router.post("/", addTask);
router.get("/", getTasks);
router.delete("/:id", deleteTask);

module.exports = router;