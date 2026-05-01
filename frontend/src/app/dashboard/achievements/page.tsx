'use client';
import { Award, Star, Zap, Target, Trophy, Download, Loader2 } from 'lucide-react';
import { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function AchievementsPage() {
  const [downloading, setDownloading] = useState(false);

  const downloadCertificate = async () => {
    setDownloading(true);
    const element = document.getElementById('certificate-template');
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const width = pdf.internal.pageSize.getWidth();
      const height = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      pdf.save('LMS-Certificate.pdf');
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };
  const achievements = [
    { id: 1, title: 'Early Bird', description: 'Completed your first module on day one.', icon: <Zap size={24} />, date: 'May 1, 2026', color: '#eab308' },
    { id: 2, title: 'Quiz Master', description: 'Scored 100% on 5 consecutive quizzes.', icon: <Star size={24} />, date: 'May 10, 2026', color: '#8b5cf6' },
    { id: 3, title: 'Adaptive Learner', description: 'Successfully navigated Level 3 difficulty.', icon: <Target size={24} />, date: 'May 15, 2026', color: '#10b981' },
    { id: 4, title: 'Course Finisher', description: 'Completed the Next.js Mastery course.', icon: <Trophy size={24} />, date: 'May 20, 2026', color: '#4f46e5' },
  ];

  return (
    <div className="animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Your Achievements</h1>
          <p className="text-secondary">Track your milestones and earned badges.</p>
        </div>
        <div className="flex-center gap-4">
          <div className="stats-card glass-panel flex-row items-center gap-4 py-2 px-6">
            <Award className="text-primary" size={32} />
            <div>
              <p className="text-xs text-secondary uppercase">Total Points</p>
              <h2 className="text-xl">4,250</h2>
            </div>
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        {achievements.map((item) => (
          <div key={item.id} className="dashboard-card glass-panel text-center p-8 transition-transform hover:-translate-y-2">
            <div className="flex justify-center mb-4">
              <div className="badge-icon flex-center justify-center p-6 rounded-full" style={{ background: `${item.color}20`, color: item.color }}>
                {item.icon}
              </div>
            </div>
            <h3 className="mb-2">{item.title}</h3>
            <p className="text-sm text-secondary mb-4">{item.description}</p>
            <div className="text-xs font-bold py-1 px-3 rounded-full bg-white/5 inline-block text-secondary">
              Earned on {item.date}
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-card glass-panel mt-8 p-8 overflow-hidden relative">
        <div className="flex-between relative z-10">
          <div>
            <h3>Course Completed!</h3>
            <p className="text-secondary mt-2">Congratulations! You have successfully finished "Full-Stack Next.js Mastery".</p>
            <button 
              className="btn btn-primary mt-6 flex-center gap-2" 
              onClick={downloadCertificate}
              disabled={downloading}
            >
              {downloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
              Claim & Download Certificate
            </button>
          </div>
          <Trophy size={120} className="text-primary" style={{ opacity: 0.1, position: 'absolute', right: '-20px', top: '-20px' }} />
        </div>
      </div>

      {/* Hidden Certificate Template for PDF Generation */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        <div id="certificate-template" style={{
          width: '800px',
          height: '600px',
          padding: '40px',
          background: '#020617',
          color: 'white',
          border: '10px solid #4f46e5',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: 'sans-serif'
        }}>
          <Award size={80} style={{ color: '#4f46e5', marginBottom: '20px' }} />
          <h1 style={{ fontSize: '40px', marginBottom: '10px' }}>CERTIFICATE OF COMPLETION</h1>
          <p style={{ fontSize: '18px', color: '#94a3b8' }}>This is to certify that</p>
          <h2 style={{ fontSize: '32px', margin: '20px 0', color: 'white' }}>Alex Johnson</h2>
          <p style={{ fontSize: '18px', color: '#94a3b8' }}>has successfully completed the course</p>
          <h3 style={{ fontSize: '24px', margin: '10px 0', color: '#8b5cf6' }}>Full-Stack Next.js Mastery</h3>
          <p style={{ fontSize: '16px', marginTop: '40px', color: '#94a3b8' }}>Earned on May 1, 2026</p>
          <div style={{ marginTop: '40px', width: '100%', borderTop: '1px solid #1e293b', paddingTop: '20px' }}>
            <p style={{ fontSize: '14px' }}>Verified AI LMS Certificate ID: LMS-NX-2026-001</p>
          </div>
        </div>
      </div>
    </div>
  );
}
