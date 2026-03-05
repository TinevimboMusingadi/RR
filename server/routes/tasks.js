import { Router } from 'express';
import prisma from '../db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        poster: {
          select: { id: true, email: true, name: true },
        },
      },
    });
    res.json({ tasks });
  } catch (err) {
    console.error('Tasks list error:', err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: req.params.id },
      include: {
        poster: {
          select: { id: true, email: true, name: true },
        },
      },
    });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (err) {
    console.error('Task fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'poster') {
      return res.status(403).json({ error: 'Only posters can create tasks' });
    }

    const { title, description, category, suburb, budget } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: 'Title and category required' });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description: description ?? null,
        category,
        suburb: suburb ?? null,
        budget: budget ?? null,
        posterId: req.user.id,
      },
      include: {
        poster: {
          select: { id: true, email: true, name: true },
        },
      },
    });

    res.status(201).json(task);
  } catch (err) {
    console.error('Task create error:', err);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

export default router;
