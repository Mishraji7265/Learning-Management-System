'use client';
import { useState } from 'react';
import { User, Mail, Shield, Camera, Save, Settings } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || 'Alex Johnson');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <header className="dashboard-header">
        <div>
          <h1>Profile Settings</h1>
          <p className="text-secondary">Manage your personal information and account security.</p>
        </div>
      </header>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 2fr' }}>
        {/* Profile Card */}
        <div className="dashboard-card glass-panel p-8 text-center">
          <div className="relative inline-block mb-6">
            <div className="avatar mx-auto" style={{ width: '120px', height: '120px', fontSize: '40px' }}>
              {name[0]}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-primary rounded-full text-white border-4 border-bg-color">
              <Camera size={18} />
            </button>
          </div>
          <h3>{name}</h3>
          <p className="text-secondary text-sm">{user?.role || 'Student'}</p>
          <div className="mt-6 pt-6 border-t border-white/5">
            <div className="flex-between text-sm mb-2">
              <span className="text-secondary">Member since</span>
              <span>May 2026</span>
            </div>
            <div className="flex-between text-sm">
              <span className="text-secondary">Account Status</span>
              <span className="text-accent font-bold">Verified</span>
            </div>
          </div>
        </div>

        {/* Edit Info */}
        <div className="dashboard-card glass-panel p-8">
          <div className="flex-between mb-8">
            <h3 className="flex-center gap-2"><Settings size={20} className="text-primary" /> Personal Information</h3>
            {!isEditing ? (
              <button className="btn btn-secondary py-1 px-4 text-xs" onClick={() => setIsEditing(true)}>Edit</button>
            ) : (
              <button className="btn btn-primary py-1 px-4 text-xs flex-center gap-2" onClick={handleSave}>
                <Save size={14} /> Save Changes
              </button>
            )}
          </div>

          <div className="auth-form">
            <div className="form-group mb-4">
              <label><User size={16} /> Full Name</label>
              <input 
                type="text" 
                value={name} 
                readOnly={!isEditing}
                onChange={(e) => setName(e.target.value)}
                className={!isEditing ? 'bg-transparent border-none' : ''}
              />
            </div>
            <div className="form-group mb-4">
              <label><Mail size={16} /> Email Address</label>
              <input type="email" value={user?.email || 'alex@example.com'} readOnly />
            </div>
            <div className="form-group mb-4">
              <label><Shield size={16} /> Current Role</label>
              <input type="text" value={user?.role || 'Student'} readOnly />
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5">
            <h4 className="mb-4">Danger Zone</h4>
            <button className="btn btn-secondary border-red-500/50 text-red-500 hover:bg-red-500/10 w-full">
              Deactivate Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
