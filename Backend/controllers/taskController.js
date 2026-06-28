const Task = require('../models/Task')

// GET all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    res.json(tasks)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST create a task
const createTask = async (req, res) => {
  try {
    const { title, description, status, important } = req.body
    const task = new Task({ title, description, status, important })
    const savedTask = await task.save()
    res.status(201).json(savedTask)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// PUT update a task
const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' })
    }
    res.json(updatedTask)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
}

// DELETE a task
const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id)
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' })
    }
    res.json({ message: 'Task deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
}