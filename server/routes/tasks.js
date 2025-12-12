import express from 'express';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// In-memory storage (replace with database in production)
let tasks = [];

// Get all tasks for user
router.get('/', (req, res) => {
  try {
    const userTasks = tasks.filter(task => task.userId === req.user.userId);
    
    // Check for overdue tasks
    const now = new Date();
    const tasksWithStatus = userTasks.map(task => ({
      ...task,
      isOverdue: task.dueDate && new Date(task.dueDate) < now && task.status !== 'completed'
    }));

    res.json(tasksWithStatus);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create task
router.post('/', [
  body('title').trim().isLength({ min: 1 }),
  body('description').optional().trim(),
  body('dueDate').optional().isISO8601(),
  body('priority').optional().isIn(['low', 'medium', 'high'])
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, dueDate, priority } = req.body;

    const task = {
      id: Date.now().toString(),
      userId: req.user.userId,
      title,
      description: description || '',
      dueDate: dueDate || null,
      priority: priority || 'medium',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    tasks.push(task);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update task
router.put('/:id', [
  body('title').optional().trim().isLength({ min: 1 }),
  body('description').optional().trim(),
  body('dueDate').optional().isISO8601(),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('status').optional().isIn(['pending', 'in-progress', 'completed'])
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const taskId = req.params.id;
    const taskIndex = tasks.findIndex(task => 
      task.id === taskId && task.userId === req.user.userId
    );

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const updatedTask = {
      ...tasks[taskIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };

    tasks[taskIndex] = updatedTask;
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete task
router.delete('/:id', (req, res) => {
  try {
    const taskId = req.params.id;
    const taskIndex = tasks.findIndex(task => 
      task.id === taskId && task.userId === req.user.userId
    );

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    tasks.splice(taskIndex, 1);
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Search tasks
router.get('/search', (req, res) => {
  try {
    const { q, status, priority } = req.query;
    let userTasks = tasks.filter(task => task.userId === req.user.userId);

    // Text search with regex
    if (q) {
      const regex = new RegExp(q, 'i');
      userTasks = userTasks.filter(task => 
        regex.test(task.title) || regex.test(task.description)
      );
    }

    // Filter by status
    if (status) {
      userTasks = userTasks.filter(task => task.status === status);
    }

    // Filter by priority
    if (priority) {
      userTasks = userTasks.filter(task => task.priority === priority);
    }

    // Check for overdue tasks
    const now = new Date();
    const tasksWithStatus = userTasks.map(task => ({
      ...task,
      isOverdue: task.dueDate && new Date(task.dueDate) < now && task.status !== 'completed'
    }));

    res.json(tasksWithStatus);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get overdue tasks
router.get('/overdue', (req, res) => {
  try {
    const now = new Date();
    const userTasks = tasks.filter(task => 
      task.userId === req.user.userId &&
      task.dueDate &&
      new Date(task.dueDate) < now &&
      task.status !== 'completed'
    );

    res.json(userTasks);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;