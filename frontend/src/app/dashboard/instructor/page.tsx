'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Plus, Video, FileText, BarChart, Settings, MoreVertical, Loader2 } from 'lucide-react';

export default function InstructorDashboard() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', description: '' });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data } = await api.get('/courses');
      setCourses(data);
    } catch (err) {
      console.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/courses', newCourse);
      setCourses([data, ...courses]);
      setShowModal(false);
      setNewCourse({ title: '', description: '' });
    } catch (err) {
      alert('Error creating course');
    }
  };

  return (
    <div className="instructor-dashboard animate-fade-in">
      <header className="dashboard-header">
        <div>
          <h1>Instructor Studio</h1>
          <p className="text-secondary">Manage your content and track student success.</p>
        </div>
        <button className="btn btn-primary flex-center gap-2" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Create New Course
        </button>
      </header>

      <div className="stats-grid mb-8">
        <div className="stats-card glass-panel">
          <p className="text-xs text-secondary uppercase">Total Revenue</p>
          <h2>$12,450.00</h2>
        </div>
        <div className="stats-card glass-panel">
          <p className="text-xs text-secondary uppercase">Active Students</p>
          <h2>842</h2>
        </div>
        <div className="stats-card glass-panel">
          <p className="text-xs text-secondary uppercase">Course Rating</p>
          <h2>4.8/5.0</h2>
        </div>
      </div>

      <div className="dashboard-card glass-panel">
        <h3 className="mb-6">Your Courses</h3>
        {loading ? (
          <div className="flex justify-center p-12"><Loader2 className="animate-spin text-primary" /></div>
        ) : (
          <div className="course-table">
            <div className="table-header text-secondary text-sm">
              <div>Course Title</div>
              <div>Modules</div>
              <div>Students</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            {courses.length === 0 ? (
              <p className="text-center p-8 text-secondary">No courses created yet. Click "Create New Course" to start.</p>
            ) : (
              courses.map(course => (
                <div key={course.id} className="table-row">
                  <div className="font-bold">{course.title}</div>
                  <div>{course.modules?.length || 0} Modules</div>
                  <div>245</div>
                  <div><span className="badge badge-medium">Published</span></div>
                  <div><button className="icon-btn"><MoreVertical size={16}/></button></div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Create Course Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel animate-fade-in">
            <h2>Create New Course</h2>
            <form onSubmit={handleCreateCourse} className="auth-form mt-6">
              <div className="form-group">
                <label>Course Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Mastering Next.js" 
                  value={newCourse.title}
                  onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  rows={4} 
                  placeholder="What will students learn?" 
                  className="auth-input"
                  value={newCourse.description}
                  onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                  style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '1rem', color: 'white' }}
                />
              </div>
              <div className="flex gap-4 mt-4">
                <button type="button" className="btn btn-secondary flex-1" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary flex-1">Create Course</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
