import { PlayCircle, Clock, Zap, Target } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="dashboard-page animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Welcome back, Alex! 👋</h1>
          <p className="text-secondary">Here's your AI-personalized learning summary for today.</p>
        </div>
        <Link href="/dashboard/quizzes/1">
          <button className="btn btn-primary"><PlayCircle size={18} style={{marginRight: '8px'}}/> Resume Learning</button>
        </Link>
      </header>

      {/* AI Recommendation Banner */}
      <div className="ai-banner glass-panel">
        <div className="ai-banner-icon"><Zap size={24} /></div>
        <div className="ai-banner-text">
          <h3>AI Recommendation</h3>
          <p>Based on your recent quiz on "React Hooks", we suggest reviewing "Advanced UseEffect Patterns" to improve your score.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Progress Overview */}
        <div className="dashboard-card glass-panel">
          <h3>Current Course Progress</h3>
          <div className="course-progress-item mt-4">
            <div className="flex-between">
              <span>Full-Stack Next.js Mastery</span>
              <span>65%</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '65%' }}></div></div>
          </div>
          <div className="course-progress-item mt-4">
            <div className="flex-between">
              <span>Advanced PostgreSQL</span>
              <span>30%</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: '30%' }}></div></div>
          </div>
        </div>

        {/* Adaptive Quizzes */}
        <div className="dashboard-card glass-panel">
          <h3>Upcoming Quizzes</h3>
          <ul className="quiz-list mt-4">
            <Link href="/dashboard/quizzes/1" className="no-underline">
              <li className="flex-between list-item cursor-pointer hover:bg-white/5 transition-colors">
                <div className="flex-center gap-2"><Target size={18} className="text-accent" /> <span>React State Management</span></div>
                <span className="badge badge-medium">Level 2</span>
              </li>
            </Link>
            <Link href="/dashboard/quizzes/1" className="no-underline">
              <li className="flex-between list-item mt-2 cursor-pointer hover:bg-white/5 transition-colors">
                <div className="flex-center gap-2"><Target size={18} className="text-accent" /> <span>Docker Basics</span></div>
                <span className="badge badge-hard">Level 3</span>
              </li>
            </Link>
          </ul>
        </div>

        {/* Learning Heatmap (Mock) */}
        <div className="dashboard-card glass-panel span-2">
          <h3>Learning Activity (Heatmap)</h3>
          <div className="heatmap-placeholder mt-4">
            {/* Generating some mock squares for heatmap */}
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className={`heatmap-cell ${i % 7 === 0 ? 'level-3' : i % 3 === 0 ? 'level-2' : 'level-1'}`}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
