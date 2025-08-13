const Task = require('../models/Task');

exports.getAllTasks = async (req, res) => {
  try {
    const Tasks = await Task.findAll();
    res.json(Tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching Tasks' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({ title: title, description: description });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error creating Task', details: error.message });
  }
};
