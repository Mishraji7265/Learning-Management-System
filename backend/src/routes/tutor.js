const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { OpenAI } = require('openai');

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/tutor', authenticateToken, async (req, res) => {
  const { message, context } = req.body;

  try {
    const prompt = `
      You are an expert AI Tutor for an enterprise LMS. 
      The student is currently looking at: ${context || 'General Dashboard'}.
      Answer their question concisely and professionally. If they ask about coding, provide high-quality snippets.
      
      Student Question: ${message}
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Tutor service currently busy' });
  }
});

module.exports = router;
