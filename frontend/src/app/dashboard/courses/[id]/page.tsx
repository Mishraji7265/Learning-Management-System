'use client';
import { useState } from 'react';
import { CheckCircle, PlayCircle, FileText, Bot, Loader2, Sparkles } from 'lucide-react';
import DiscussionRoom from '@/components/DiscussionRoom';
import AdaptiveQuizModal from '@/components/AdaptiveQuizModal';
import api from '@/lib/api';

export default function CoursePlayer({ params }: { params: { id: string } }) {
  const [summarizing, setSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const { data } = await api.post('/ai/tutor', { 
        message: 'Please summarize the current video module: Module 3: Server Actions & Mutations in 3 bullet points.',
        context: 'Course Player - Module 3'
      });
      setSummary(data.reply);
    } catch (err) {
      setSummary('Failed to generate summary. Please try again later.');
    } finally {
      setSummarizing(false);
    }
  };
  return (
    <div className="animate-fade-in course-player-layout">
      <div className="player-main">
        <header className="dashboard-header mb-4">
          <h2>Full-Stack Next.js Mastery</h2>
        </header>
        
        {/* Mock Video Player */}
        <div className="video-player-container glass-panel">
          <div className="video-placeholder flex-center justify-center">
            <PlayCircle size={64} className="text-primary" style={{ opacity: 0.8 }} />
          </div>
        </div>

        <div className="mt-4 flex-between">
          <div>
            <h3>Module 3: Server Actions & Mutations</h3>
            <p className="text-secondary mt-2">Learn how to seamlessly mutate data on the server without creating traditional API endpoints.</p>
          </div>
          <button 
            className="btn btn-secondary flex-center gap-2 text-xs" 
            onClick={handleSummarize}
            disabled={summarizing}
          >
            {summarizing ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            AI Summarize
          </button>
        </div>

        {summary && (
          <div className="dashboard-card glass-panel mt-4 p-4 border-accent/20 bg-accent/5">
            <div className="flex-center gap-2 mb-2 text-accent font-bold text-sm">
              <Bot size={16} /> AI Summary
            </div>
            <div className="text-sm text-secondary whitespace-pre-line leading-relaxed">
              {summary}
            </div>
          </div>
        )}

        <DiscussionRoom courseId={params.id} />
      </div>

      <div className="player-sidebar glass-panel p-4">
        <h3 className="mb-4">Course Content</h3>
        <ul className="module-list">
          <li className="module-item completed">
            <div className="flex-between">
              <span className="flex-center gap-2"><CheckCircle size={18} className="text-accent" /> 1. Introduction</span>
              <span className="text-xs text-secondary">10:00</span>
            </div>
          </li>
          <li className="module-item completed mt-2">
            <div className="flex-between">
              <span className="flex-center gap-2"><CheckCircle size={18} className="text-accent" /> 2. Routing Fundamentals</span>
              <span className="text-xs text-secondary">24:15</span>
            </div>
          </li>
          <li className="module-item active mt-2">
            <div className="flex-between">
              <span className="flex-center gap-2"><PlayCircle size={18} className="text-primary" /> 3. Server Actions</span>
              <span className="text-xs text-secondary">18:40</span>
            </div>
          </li>
          <li className="module-item mt-2 cursor-pointer hover:bg-white/5 transition-colors" onClick={() => setShowQuiz(true)}>
            <div className="flex-between">
              <span className="flex-center gap-2"><FileText size={18} /> 4. Module Quiz</span>
              <span className="text-xs text-secondary">Quiz</span>
            </div>
          </li>
        </ul>
      </div>

      {showQuiz && <AdaptiveQuizModal onClose={() => setShowQuiz(false)} />}
    </div>
  );
}
