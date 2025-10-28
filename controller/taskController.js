const Task = require("../models/Task");
const { validationResult } = require("express-validator");

exports.createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(422).json({ errors: errors.array() });

    const { title, description, completed } = req.body;
    const task = await Task.create({ title, description, completed, owner: req.user.id });
    res.status(201).json({message : "Task created" , task  : task});
  } catch (err) {
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    // admins see all tasks; users see only their tasks
    const filter = req.user.role === "admin" ? {} : { owner: req.user.id };
    const tasks = await Task.find(filter).populate("owner", "name email");
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (req.user.role !== "admin" && task.owner.toString() !== req.user.id)
      return res.status(403).json({ message: "Forbidden" });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (req.user.role !== "admin" && task.owner.toString() !== req.user.id)
      return res.status(403).json({ message: "Forbidden" });

    const { title, description, completed } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;

    await task.save();
    res.json(task);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (req.user.role !== "admin" && task.owner.toString() !== req.user.id)
      return res.status(403).json({ message: "Forbidden" });

    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};
