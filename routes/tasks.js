// tasks.js
const express = require('express');
const router = express.Router();
const Task = require('../models/task');

// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/auth/login'); // redirect if not logged in
}

// Get all tasks for logged-in user
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id });
    res.render('dashboard', { user: req.user, tasks });
    // res.json(tasks); // return tasks as JSON (or render EJS if UI)
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Create a new task
router.post('/', isAuthenticated, async (req, res) => {
  const { title, description } = req.body;

  try {
    const newTask = new Task({
      title,
      description,
      userId: req.user._id
    });

    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Update a task
router.put('/:id', isAuthenticated, async (req, res) => {
  const { title, description, status } = req.body;

  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id }, // ensure user owns the task
      { title, description, status },
      { new: true }
    );

    if (!task) {
      return res.status(404).send('Task not found');
    }

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});



// Delete a task
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).send('Task not found');
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
