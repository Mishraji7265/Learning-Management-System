const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { prisma } = require('../db');

const router = express.Router();

// Get the next adaptive question
router.get('/:quizId/adaptive-question', authenticateToken, async (req, res) => {
  const { quizId } = req.params;
  const userId = req.user.id;

  try {
    const result = await prisma.quizResult.findFirst({
      where: { userId, quizId }
    });

    let currentDifficulty = 1;
    let answeredIds = [];

    if (result && result.responses) {
      const pastResponses = result.responses;
      answeredIds = pastResponses.map(r => r.question_id);
      
      let consecutiveCorrect = 0;
      for (let i = pastResponses.length - 1; i >= 0; i--) {
        if (pastResponses[i].is_correct) consecutiveCorrect++;
        else break;
      }

      const lastResponse = pastResponses[pastResponses.length - 1];
      if (consecutiveCorrect >= 2) {
        currentDifficulty = Math.min(3, lastResponse.difficulty + 1);
      } else if (!lastResponse.is_correct) {
        currentDifficulty = Math.max(1, lastResponse.difficulty - 1);
      } else {
        currentDifficulty = lastResponse.difficulty;
      }
    }

    // Try finding question at current difficulty
    let question = await prisma.question.findFirst({
      where: {
        quizId,
        difficultyLevel: currentDifficulty,
        id: { notIn: answeredIds }
      }
    });

    // Fallback to any available question if difficulty pool is exhausted
    if (!question) {
      question = await prisma.question.findFirst({
        where: {
          quizId,
          id: { notIn: answeredIds }
        }
      });
    }

    if (!question) return res.json({ message: 'Quiz completed', completed: true });

    // Hide correct answer from response
    delete question.correctAnswer;
    res.json({ question });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Submit answer and evaluate
router.post('/:quizId/submit', authenticateToken, async (req, res) => {
  const { quizId } = req.params;
  const userId = req.user.id;
  const { questionId, answer } = req.body;

  try {
    const question = await prisma.question.findUnique({ where: { id: questionId } });
    if (!question) return res.status(404).json({ error: 'Question not found' });

    const isCorrect = question.correctAnswer === answer;

    let qrResult = await prisma.quizResult.findFirst({
      where: { userId, quizId }
    });

    const newResponse = {
      question_id: questionId,
      is_correct: isCorrect,
      difficulty: question.difficultyLevel
    };

    if (!qrResult) {
      await prisma.quizResult.create({
        data: {
          userId,
          quizId,
          score: isCorrect ? 1 : 0,
          responses: [newResponse]
        }
      });
    } else {
      const responses = [...(qrResult.responses || []), newResponse];
      const score = responses.filter(r => r.is_correct).length;
      
      await prisma.quizResult.update({
        where: { id: qrResult.id },
        data: { score, responses }
      });
    }

    res.json({ isCorrect, correctAnswer: isCorrect ? null : question.correctAnswer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
