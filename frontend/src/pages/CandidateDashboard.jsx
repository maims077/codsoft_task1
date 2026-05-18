import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function CandidateDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState({ bio:'', skills:'' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    axios.get('/api/applications/my').then(r => setApplications(r.data));
    setProfile({ bio: user?.bio || '', skills: (user?.skills || []).join(', ') });
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    await axios.put('/api/auth/profile', { bio: profile.bio, skills: profile.skills.split(',').map(s=>s.trim()) });
    setMsg('Profile updated!');
    setTimeout(() => setMsg(''), 3000);
  };

  const statusColor = { pending:'badge-warning', reviewed:'badge-accent', accepted:'badge-success', rejected:'badge-danger' };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">My Dashboard</h1>
        <p className="page-sub">Welcome, {user?.name}</p>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap:'1.5rem', alignItems:'flex-start' }}>
          {/* Profile */}
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'16px', padding:'1.5rem' }}>
            <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'1.5rem' }}>My Profile</h2>
            {msg && <div className="success-msg">{msg}</div>}
            <form onSubmit={saveProfile}>
              <div className="form-group">
                <label>Bio</label>
                <textarea rows={3} value={profile.bio} onChange={e => setProfile({...profile,bio:e.target.value})} placeholder="Tell employers about yourself..." />
              </div>
              <div className="form-group">
                <label>Skills (comma separated)</label>
                <input value={profile.skills} onChange={e => setProfile({...profile,skills:e.target.value})} placeholder="React, Node.js, Python..." />
              </div>
              <button type="submit" className="btn-primary" style={{ width:'100%' }}>Save Profile</button>
            </form>
          </div>

          {/* Applications */}
          <div>
            <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'1rem' }}>My Applications ({applications.length})</h2>
            {applications.length === 0 ? (
              <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'12px', padding:'2rem', textAlign:'center' }}>
                <p style={{ color:'var(--muted)', marginBottom:'1rem' }}>You haven't applied to any jobs yet.</p>
                <Link to="/jobs"><button className="btn-primary">Browse Jobs</button></Link>
              </div>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                {applications.map(app => (
                  <div key={app._id} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'12px', padding:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
                    <div>
                      <Link to={`/jobs/${app.job?._id}`}><h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, color:'var(--accent)' }}>{app.job?.title}</h3></Link>
                      <p style={{ color:'var(--muted)', fontSize:'0.875rem' }}>{app.job?.company} · {app.job?.location}</p>
                      <p style={{ color:'var(--muted)', fontSize:'0.75rem', marginTop:'0.25rem' }}>Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`badge ${statusColor[app.status]}`}>{app.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}