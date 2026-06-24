const taskModel = require("../model/tasks.model");

// API Logics

// GET api
const allTasks = async (req, res) => {
    try {
        const tasks = await taskModel.find();
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: "Task Fetching failed" });
    }
};



// POST api
const createTask = async (req, res) => {
    try {

        const { title, category, amount, status } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }


        const task = await taskModel.create({ title, category, amount, status });
        console.log("Created Task ID:", task._id);

        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: "Task Creation Failed" });
    }
};

// PUT api
const updateTask = async (req, res) => {
    try {
        const updatedTask = await taskModel.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        res.status(200).json(updatedTask);
    } catch (err) {
        res.status(500).json({ message: "Task Updation Failed" });
    }
};

// DELETE api
const deleteTask = async (req, res) => {
    try {
        await taskModel.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Task Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Task Deletion Failed" });
    }
};

module.exports = { allTasks, createTask, updateTask, deleteTask }