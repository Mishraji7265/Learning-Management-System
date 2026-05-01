'use client';
import { useEffect, useState } from 'react';
import { Trophy, Medal, User, Zap, ArrowUp } from 'lucide-react';
import api from '@/lib/api';

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const { data } = await api.get('/analytics/leaderboard');
        setLeaders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaders();
  }, []);

  return (
    <div className="animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Global Leaderboard</h1>
          <p className="text-secondary">Top learners in the AI LMS ecosystem.</p>
        </div>
        <div className="flex-center gap-2 text-primary font-bold bg-primary/10 py-2 px-4 rounded-full">
          <Zap size={20} />
          <span>Earn XP to Rank Up</span>
        </div>
      </header>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="dashboard-card glass-panel p-0 overflow-hidden">
          <div className="bg-surface/30 p-4 border-bottom grid grid-cols-4 font-bold text-sm uppercase text-secondary">
            <span className="pl-4">Rank</span>
            <span>Student</span>
            <span className="text-center">Experience</span>
            <span className="text-right pr-4">Status</span>
          </div>

          <div className="leaderboard-list">
            {leaders.map((user, index) => (
              <div key={user.id} className="p-4 grid grid-cols-4 items-center border-bottom hover:bg-white/5 transition-colors">
                <div className="flex-center gap-4 pl-4">
                  <span className="text-lg font-bold w-8 text-secondary">#{index + 1}</span>
                  {index === 0 && <Trophy size={20} className="text-yellow-500" />}
                  {index === 1 && <Medal size={20} className="text-slate-400" />}
                  {index === 2 && <Medal size={20} className="text-amber-600" />}
                </div>
                <div className="flex-center gap-3">
                  <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '10px' }}>{user.name[0]}</div>
                  <span className="font-semibold">{user.name}</span>
                </div>
                <div className="text-center">
                  <span className="font-mono text-primary font-bold">{user.xp.toLocaleString()} XP</span>
                </div>
                <div className="text-right pr-4">
                  <span className="text-xs font-bold text-accent bg-accent/10 py-1 px-3 rounded-full flex-inline items-center gap-1">
                    <ArrowUp size={12} /> Rising
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
