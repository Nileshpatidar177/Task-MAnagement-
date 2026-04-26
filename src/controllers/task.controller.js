const taskModel = require("../models/task.model");
const Task = require("../models/task.model");


// ➤ ADD TASK
const addTask = async (req, res) => {
    try {
        const { task } = req.body;

        if (!task || task.trim() === "") {
            return res.status(400).json({
                message: "Task cannot be empty"
            });
        }

        await taskModel.create({ task });

        res.status(201).json({
            message: "Task added"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ➤ GET ALL TASKS
const getTasks = async (req, res) => {
    try {
        const tasks = await taskModel.find();

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ➤ DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await taskModel.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ✅ EXPORT
module.exports = {
    addTask,
    getTasks,
    deleteTask
};