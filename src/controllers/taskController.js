import { Task } from '../models/Task.js';

// Create
export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// Read all with query: ?q=&completed=&priority=&page=&limit=
export const getTasks = async (req, res, next) => {
  try {
    const { q, completed, priority, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (typeof completed !== 'undefined') filter.completed = completed === 'true';
    if (priority) filter.priority = priority;
    if (q) filter.$text = { $search: q };

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Task.countDocuments(filter),
    ]);
    res.json({
      success: true,
      data: items,
      meta: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / Number(limit) || 1) },
    });
  } catch (err) {
    next(err);
  }
};

// Read single
export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// Update
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

// Delete
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};

// Toggle complete
export const toggleComplete = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    task.completed = !task.completed;
    await task.save();
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};
