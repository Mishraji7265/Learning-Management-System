'use client';
import { useState, useEffect } from 'react';
import { ChevronRight, Brain, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';

export default function QuizPage({ params }: { params: { id: string } }) {
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);

  // Mock initial question for demonstration (since backend DB might not be seeded)
  const mockQuestions = [
    {
      id: 'q1',
      questionText: 'What is the main benefit of Next.js Server Components?',
      options: ['Better SEO and performance', 'Client-side only rendering', 'No support for CSS', 'Only for mobile apps'],
      difficulty: 1
    }
  ];

  const startQuiz = () => {
    setStep('quiz');
    setCurrentQuestion(mockQuestions[0]);
    setQuestionCount(1);
  };

  const handleAnswer = () => {
    if (!selectedOption) return;
    
    // Logic for demo: first answer is always correct for "Better SEO..."
    const correct = selectedOption === currentQuestion.options[0];
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      // For demo purposes, we'll just show the result after 1 question
      // In real app, this would fetch the NEXT adaptive question from backend
      setStep('result');
    }, 1500);
  };

  return (
    <div className="quiz-container animate-fade-in">
      {step === 'intro' && (
        <div className="quiz-card glass-panel p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="feature-icon p-4 bg-primary/20 rounded-full">
              <Brain size={48} className="text-primary" />
            </div>
          </div>
          <h1 className="mb-4">Adaptive Assessment</h1>
          <p className="text-secondary mb-8">
            This quiz uses AI to adjust difficulty based on your performance. 
            Answer correctly to increase the challenge!
          </p>
          <div className="quiz-meta flex justify-center gap-8 mb-8">
            <div className="text-center">
              <p className="text-xs uppercase text-secondary">Questions</p>
              <p className="font-bold">Adaptive</p>
            </div>
            <div className="text-center">
              <p className="text-xs uppercase text-secondary">Passing Score</p>
              <p className="font-bold">80%</p>
            </div>
          </div>
          <button className="btn btn-primary w-full py-4" onClick={startQuiz}>
            Start Assessment
          </button>
        </div>
      )}

      {step === 'quiz' && currentQuestion && (
        <div className="quiz-card glass-panel p-8">
          <div className="flex-between mb-6">
            <span className="badge badge-medium">Question {questionCount}</span>
            <span className={`badge ${currentQuestion.difficulty === 3 ? 'badge-hard' : 'badge-medium'}`}>
              Difficulty: {currentQuestion.difficulty === 1 ? 'Easy' : currentQuestion.difficulty === 2 ? 'Medium' : 'Hard'}
            </span>
          </div>

          <h2 className="mb-8">{currentQuestion.questionText}</h2>

          <div className="options-grid">
            {currentQuestion.options.map((option: string, idx: number) => (
              <button
                key={idx}
                className={`option-btn ${selectedOption === option ? 'selected' : ''} ${
                  isCorrect !== null && option === currentQuestion.options[0] ? 'correct' : ''
                } ${
                  isCorrect === false && selectedOption === option ? 'wrong' : ''
                }`}
                onClick={() => isCorrect === null && setSelectedOption(option)}
                disabled={isCorrect !== null}
              >
                <div className="option-letter">{String.fromCharCode(65 + idx)}</div>
                <div className="option-text">{option}</div>
                {isCorrect !== null && option === currentQuestion.options[0] && <CheckCircle2 size={20} className="ml-auto text-accent" />}
                {isCorrect === false && selectedOption === option && <XCircle size={20} className="ml-auto text-red-400" />}
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button 
              className="btn btn-primary px-8" 
              onClick={handleAnswer}
              disabled={!selectedOption || isCorrect !== null}
            >
              Submit Answer <ChevronRight size={18} className="ml-2 inline" />
            </button>
          </div>
        </div>
      )}

      {step === 'result' && (
        <div className="quiz-card glass-panel p-8 text-center">
          <h2 className="mb-2">Assessment Complete!</h2>
          <div className="score-display my-8">
            <span className="text-6xl font-bold text-gradient">{Math.round((score/questionCount)*100)}%</span>
          </div>
          <div className="feedback-card bg-surface/30 p-6 rounded-xl mb-8">
            <div className="flex gap-4 items-start text-left">
              <Brain className="text-primary mt-1" />
              <div>
                <h4 className="mb-1">AI Insights</h4>
                <p className="text-sm text-secondary">
                  Great job! You mastered the basic concepts. The AI suggests you are ready for "Advanced Patterns".
                </p>
              </div>
            </div>
          </div>
          <button className="btn btn-secondary w-full" onClick={() => window.location.href = '/dashboard'}>
            Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}
