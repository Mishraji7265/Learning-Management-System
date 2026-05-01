'use client';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';
import { BarChart2, Zap, Target, TrendingUp } from 'lucide-react';

export default function PerformancePage() {
  const skillData = [
    { subject: 'Frontend', A: 120, fullMark: 150 },
    { subject: 'Backend', A: 98, fullMark: 150 },
    { subject: 'Database', A: 86, fullMark: 150 },
    { subject: 'AI/ML', A: 65, fullMark: 150 },
    { subject: 'DevOps', A: 85, fullMark: 150 },
    { subject: 'Soft Skills', A: 110, fullMark: 150 },
  ];

  const weeklyProgress = [
    { day: 'Mon', xp: 400 },
    { day: 'Tue', xp: 300 },
    { day: 'Wed', xp: 600 },
    { day: 'Thu', xp: 800 },
    { day: 'Fri', xp: 500 },
    { day: 'Sat', xp: 900 },
    { day: 'Sun', xp: 700 },
  ];

  return (
    <div className="animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Your Performance</h1>
          <p className="text-secondary">Deep dive into your learning analytics and skill growth.</p>
        </div>
      </header>

      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
        {/* Skill Radar Chart */}
        <div className="dashboard-card glass-panel p-6">
          <div className="flex-center gap-2 mb-6">
            <Target className="text-primary" size={20} />
            <h3 className="text-lg">Skill Radar</h3>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Radar
                  name="Skill Level"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="dashboard-card glass-panel p-6">
          <div className="flex-center gap-2 mb-6">
            <TrendingUp className="text-accent" size={20} />
            <h3 className="text-lg">Weekly XP Activity</h3>
          </div>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#6366f1' }}
                />
                <Bar dataKey="xp" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="dashboard-grid mt-8">
        <div className="dashboard-card glass-panel p-8 text-center bg-primary/5 border-primary/20">
          <Zap className="text-yellow-500 mb-4 mx-auto" size={48} />
          <h2>AI Insight</h2>
          <p className="text-secondary mt-2 max-w-2xl mx-auto">
            Your "Backend" and "Database" skills are highly correlated. To reach the next level, focus on completing the "Advanced PostgreSQL" course to boost your technical depth in data modeling.
          </p>
        </div>
      </div>
    </div>
  );
}
