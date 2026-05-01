const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { prisma } = require('../db');

const router = express.Router();

// Enroll a user in a course
router.post('/:courseId', authenticateToken, async (req, res) => {
  const { courseId } = req.params;
  const userId = req.user.id;

  try {
    const enrollment = await prisma.enrollment.upsert({
      where: { userId_courseId: { userId, courseId } },
      update: {},
      create: { userId, courseId, status: 'ACTIVE' }
    });

    res.status(201).json(enrollment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update progress (e.g., when a module is completed)
router.put('/:courseId/progress', authenticateToken, async (req, res) => {
  const { courseId } = req.params;
  const userId = req.user.id;
  const { progress } = req.body; // e.g., 0.5 for 50%

  try {
    const status = progress >= 1.0 ? 'COMPLETED' : 'ACTIVE';
    
    const updated = await prisma.enrollment.update({
      where: { userId_courseId: { userId, courseId } },
      data: { progress, status }
    });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
