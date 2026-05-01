import { BookOpen, Brain, LineChart, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="app">
      <header className="hero">
        <div className="hero-content animate-fade-in">
          <h1 className="hero-title">
            Enterprise Grade <br/>
            <span className="text-gradient">AI-Powered LMS</span>
          </h1>
          <p className="hero-subtitle">
            Scalable architecture, personalized AI paths, and real-time analytics. Built for modern learners and top-tier recruiters.
          </p>
          <div className="hero-actions">
            <Link href="/auth/signup">
              <button className="btn btn-primary">Start Learning Now</button>
            </Link>
            <button className="btn btn-secondary">Explore Architecture</button>
          </div>
        </div>
      </header>

      <section className="features glass-panel animate-fade-in" style={{ animationDelay: '0.2s', marginTop: '-50px', marginBottom: '4rem' }}>
        <h2 className="section-title">Scalable Advanced Features</h2>
        <div className="feature-grid">
          
          <div className="feature-card glass-panel">
            <div className="feature-icon">
              <ShieldCheck size={28} />
            </div>
            <h3 className="feature-title">Microservices Architecture</h3>
            <p className="feature-desc">
              Decoupled Node.js services communicating securely, ensuring massive scale and role-based access control.
            </p>
          </div>

          <div className="feature-card glass-panel">
            <div className="feature-icon">
              <BookOpen size={28} />
            </div>
            <h3 className="feature-title">Adaptive Quiz Engine</h3>
            <p className="feature-desc">
              Quizzes automatically adjust difficulty level via intelligent algorithms monitoring your response patterns.
            </p>
          </div>

          <div className="feature-card glass-panel">
            <div className="feature-icon">
              <Brain size={28} />
            </div>
            <h3 className="feature-title">OpenAI Recommendations</h3>
            <p className="feature-desc">
              Netflix-style tailored learning paths synthesized by analyzing progress across thousands of data points.
            </p>
          </div>

          <div className="feature-card glass-panel">
            <div className="feature-icon">
              <LineChart size={28} />
            </div>
            <h3 className="feature-title">Performance Heatmaps</h3>
            <p className="feature-desc">
              Advanced analytics showing exactly where students drop off or engage most through redis-cached aggregations.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}
