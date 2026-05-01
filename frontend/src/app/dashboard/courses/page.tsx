'use client';
import Link from 'next/link';
import { useState } from 'react';
import { PlayCircle, Clock, Award, Lock, Search, Filter } from 'lucide-react';
import CheckoutModal from '@/components/CheckoutModal';

export default function CoursesPage() {
  const [checkoutCourse, setCheckoutCourse] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const courses = [
    { id: '1', title: 'Full-Stack Next.js Mastery', instructor: 'Sarah Drasner', modules: 12, duration: '18h', price: 49.99, isLocked: true },
    { id: '2', title: 'Advanced PostgreSQL', instructor: 'Wes Bos', modules: 8, duration: '10h', price: 29.99, isLocked: false },
    { id: '3', title: 'Machine Learning for Web Devs', instructor: 'Andrej Karpathy', modules: 15, duration: '24h', price: 99.99, isLocked: true },
  ];

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>My Courses</h1>
          <p className="text-secondary">Pick up right where you left off.</p>
        </div>
        <div className="flex gap-4">
          <div className="search-box glass-panel flex items-center px-4 py-2 gap-3 w-80">
            <Search size={18} className="text-secondary" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="bg-transparent border-none outline-none text-sm text-white w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="dashboard-grid">
        {filteredCourses.map(course => (
          <div key={course.id} className="dashboard-card glass-panel flex flex-col gap-4">
            <div className="course-thumbnail" style={{ height: '140px', background: 'rgba(79, 70, 229, 0.2)', borderRadius: '8px' }}></div>
            <h3>{course.title}</h3>
            <p className="text-secondary text-sm">Instructor: {course.instructor}</p>
            
            <div className="flex-between text-sm text-secondary mt-2">
              <span className="flex-center gap-2"><Award size={16}/> {course.modules} Modules</span>
              <span className="flex-center gap-2"><Clock size={16}/> {course.duration}</span>
            </div>

            {course.isLocked ? (
              <button 
                className="btn btn-secondary mt-4 w-full flex-center justify-center gap-2"
                onClick={() => setCheckoutCourse(course)}
              >
                <Lock size={18} /> Unlock for ${course.price}
              </button>
            ) : (
              <Link href={`/dashboard/courses/${course.id}`} className="mt-4">
                <button className="btn btn-primary w-full flex-center justify-center gap-2">
                  <PlayCircle size={18} /> Start Course
                </button>
              </Link>
            )}
          </div>
        ))}
      </div>

      {checkoutCourse && (
        <CheckoutModal course={checkoutCourse} onClose={() => setCheckoutCourse(null)} />
      )}
    </div>
  );
}
