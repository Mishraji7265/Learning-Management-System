'use client';
import { ReactNode } from 'react';
import Link from 'next/link';
import { Home, Book, Award, BarChart2, Settings, User, LogOut, Layout, Trophy } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import AITutor from '@/components/AITutor';
import ThemeToggle from '@/components/ThemeToggle';
import PageTransition from '@/components/PageTransition';
import '../globals.css';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div className="sidebar-brand text-gradient">AI LMS</div>
        <nav className="sidebar-nav">
          <Link href="/dashboard" className="nav-item"><Home size={20} /> Dashboard</Link>
          <Link href="/dashboard/courses" className="nav-item"><Book size={20} /> My Courses</Link>
          <Link href="/dashboard/leaderboard" className="nav-item"><Trophy size={20} /> Leaderboard</Link>
          <Link href="/dashboard/analytics" className="nav-item"><BarChart2 size={20} /> Performance</Link>
          {user?.role === 'INSTRUCTOR' && (
            <Link href="/dashboard/instructor" className="nav-item text-primary font-bold">
              <Layout size={20} /> Instructor Studio
            </Link>
          )}
          <Link href="/dashboard/achievements" className="nav-item"><Award size={20} /> Achievements</Link>
        </nav>
        <div className="sidebar-footer">
          <ThemeToggle />
          <button onClick={logout} className="nav-item w-full bg-transparent border-none text-left" style={{cursor: 'pointer'}}>
            <LogOut size={20} /> Logout
          </button>
          <div className="user-profile cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors" onClick={() => window.location.href='/dashboard/profile'}>
            <div className="avatar"><User size={20} /></div>
            <span>{user?.name || 'Student'}</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-content">
        <PageTransition>
          {children}
        </PageTransition>
      </main>

      {/* AI Tutor Widget */}
      <AITutor />
    </div>
  );
}
