const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { prisma, redisClient } = require('../db');

const router = express.Router();

// Get all courses with Redis caching
router.get('/', async (req, res) => {
  try {
    const cacheKey = 'courses:all';
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    const courses = await prisma.course.findMany({
      include: {
        instructor: { select: { id: true, name: true } },
        modules: true
      },
      orderBy: { createdAt: 'desc' }
    });

    await redisClient.setEx(cacheKey, 3600, JSON.stringify(courses));
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create a new course (Only Instructors & Admins)
router.post('/', authenticateToken, requireRole(['INSTRUCTOR', 'ADMIN']), async (req, res) => {
  const { title, description } = req.body;
  const instructorId = req.user.id;

  try {
    const course = await prisma.course.create({
      data: { title, description, instructorId }
    });

    await redisClient.del('courses:all'); // Invalidate cache
    res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add a module to a course
router.post('/:id/modules', authenticateToken, requireRole(['INSTRUCTOR', 'ADMIN']), async (req, res) => {
  const courseId = req.params.id;
  const { title, content, order } = req.body;

  try {
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) return res.status(404).json({ error: 'Course not found' });
    
    if (req.user.role === 'INSTRUCTOR' && course.instructorId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden: You do not own this course' });
    }

    const module = await prisma.module.create({
      data: { title, content, order, courseId }
    });

    res.status(201).json(module);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
