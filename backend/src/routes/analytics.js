const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { prisma, redisClient } = require('../db');

const router = express.Router();

// Real-time Analytics Dashboard for Instructors/Admins
router.get('/dashboard', authenticateToken, requireRole(['INSTRUCTOR', 'ADMIN']), async (req, res) => {
  try {
    const cacheKey = 'analytics:dashboard';
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    // Heavy aggregation queries
    const totalStudents = await prisma.user.count({ where: { role: 'STUDENT' } });
    const totalCourses = await prisma.course.count();
    
    // Aggregate enrollments completion rate
    const enrollments = await prisma.enrollment.findMany();
    const completed = enrollments.filter(e => e.status === 'COMPLETED').length;
    const completionRate = enrollments.length > 0 ? (completed / enrollments.length) * 100 : 0;

    const analytics = {
      totalStudents,
      totalCourses,
      totalEnrollments: enrollments.length,
      completionRate: completionRate.toFixed(2) + '%'
    };

    // Cache for 10 minutes
    await redisClient.setEx(cacheKey, 600, JSON.stringify(analytics));

    res.json(analytics);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/leaderboard', authenticateToken, async (req, res) => {
  try {
    const topUsers = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      orderBy: { xp: 'desc' },
      take: 10,
      select: { name: true, xp: true, id: true }
    });
    
    // Fallback mock data if DB is empty for demo
    if (topUsers.length < 3) {
      return res.json([
        { name: 'Alex Johnson', xp: 4250, id: '1' },
        { name: 'Maria Garcia', xp: 3800, id: '2' },
        { name: 'Shivam', xp: 3200, id: '3' },
        { name: 'David Smith', xp: 2900, id: '4' },
        { name: 'Emma Wilson', xp: 2500, id: '5' },
      ]);
    }
    
    res.json(topUsers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

module.exports = router;
