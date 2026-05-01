'use client';
import { useState } from 'react';
import { X, CheckCircle, AlertCircle, ArrowRight, Trophy, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AdaptiveQuizModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const questions = [
    {
      q: "What is the primary benefit of Next.js Server Actions?",
      options: ["Client-side only execution", "Zero-API data mutations", "Faster CSS loading", "Manual Fetch calls"],
      correct: 1
    },
    {
      q: "Which hook is used to handle form state with Server Actions?",
      options: ["useFormStatus", "useServerEffect", "useActionState", "useMutation"],
      correct: 2
    }
  ];

  const handleAnswer = () => {
    if (selectedOption === null) return;
    
    const correct = selectedOption === questions[currentQuestion].correct;
    setIsCorrect(correct);
    if (correct) {
      setScore(score + 1);
      toast.success('Correct! Well done.');
    } else {
      toast.error('Incorrect. Keep learning!');
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setStep('result');
        toast.success('Quiz Completed! You earned +250 XP');
      }
    }, 1500);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel animate-fade-in p-8 max-w-2xl w-full">
        <button className="absolute top-4 right-4 text-secondary hover:text-white" onClick={onClose}>
          <X size={24} />
        </button>

        {step === 'intro' && (
          <div className="text-center py-8">
            <Trophy size={64} className="text-primary mb-4 mx-auto" />
            <h2 className="mb-2">Adaptive Module Quiz</h2>
            <p className="text-secondary mb-8">Test your knowledge on Server Actions. Difficulty will adjust based on your answers.</p>
            <button className="btn btn-primary px-12 py-3" onClick={() => setStep('quiz')}>Start Quiz</button>
          </div>
        )}

        {step === 'quiz' && (
          <div className="animate-fade-in">
            <div className="flex-between mb-8">
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Question {currentQuestion + 1} / {questions.length}</span>
              <span className="text-xs bg-white/5 py-1 px-3 rounded-full text-secondary">Difficulty: Medium</span>
            </div>
            
            <h3 className="mb-8 text-xl leading-relaxed">{questions[currentQuestion].q}</h3>
            
            <div className="grid gap-3">
              {questions[currentQuestion].options.map((opt, i) => (
                <button 
                  key={i} 
                  className={`option-btn ${selectedOption === i ? 'selected' : ''} ${
                    isCorrect !== null && i === questions[currentQuestion].correct ? 'correct' : ''
                  } ${
                    isCorrect === false && selectedOption === i ? 'wrong' : ''
                  }`}
                  onClick={() => isCorrect === null && setSelectedOption(i)}
                  disabled={isCorrect !== null}
                >
                  <div className="flex-between w-full">
                    <div className="flex items-center">
                      <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                    </div>
                    {isCorrect !== null && i === questions[currentQuestion].correct && <CheckCircle size={18} className="text-accent" />}
                    {isCorrect === false && selectedOption === i && <AlertCircle size={18} className="text-red-500" />}
                  </div>
                </button>
              ))}
            </div>

            <button 
              className="btn btn-primary w-full mt-8 py-4 flex-center justify-center gap-2"
              onClick={handleAnswer}
              disabled={selectedOption === null || isCorrect !== null}
            >
              Confirm Answer <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 'result' && (
          <div className="text-center py-8 animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="p-6 bg-primary/20 rounded-full text-primary">
                <Trophy size={64} />
              </div>
            </div>
            <h2 className="mb-2">Quiz Completed!</h2>
            <p className="text-secondary mb-6">You scored {score} out of {questions.length}</p>
            <div className="bg-white/5 p-4 rounded-xl mb-8 flex-between">
              <div className="text-left">
                <p className="text-xs text-secondary uppercase">XP Gained</p>
                <h4 className="text-accent">+250 XP</h4>
              </div>
              <div className="text-right">
                <p className="text-xs text-secondary uppercase">Accuracy</p>
                <h4 className="text-primary">{Math.round((score/questions.length)*100)}%</h4>
              </div>
            </div>
            <button className="btn btn-primary w-full py-3" onClick={onClose}>Continue Learning</button>
          </div>
        )}
      </div>
    </div>
  );
}
