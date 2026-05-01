const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { prisma } = require('../db');
const { OpenAI } = require('openai');

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.get('/recommendations', authenticateToken, async (req, res) => {
  const userId = req.user.id;

  try {
    const enrollments = await prisma.enrollment.findMany({
      where: { userId },
      include: { course: true }
    });

    const quizResults = await prisma.quizResult.findMany({
      where: { userId },
      include: { quiz: true }
    });

    const prompt = `
      You are an AI learning assistant for an adaptive LMS. 
      Analyze the student data and generate a personalized learning recommendation in JSON format.
      
      Student Data:
      ${JSON.stringify({ enrollments, quizResults }, null, 2)}
      
      Output format:
      {
        "recommendation_summary": "Overall summary of progress",
        "suggested_topics": ["topic 1", "topic 2"],
        "areas_for_improvement": ["area 1", "area 2"],
        "difficulty_adjustment": "increase|decrease|maintain"
      }
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
      response_format: { type: 'json_object' }
    });

    const recommendation = JSON.parse(completion.choices[0].message.content);
    res.json(recommendation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'AI Service currently unavailable' });
  }
});

module.exports = router;
