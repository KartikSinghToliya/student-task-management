const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

router.post("/add", async (req, res) => {
    const newTask = new Task(req.body);
    await newTask.save();
    res.send("Task Added");
});

router.get("/", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

router.delete("/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send("Task Deleted");
});

module.exports = router;
