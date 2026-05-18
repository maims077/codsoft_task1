import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [applied, setApplied] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`/api/jobs/${id}`).then(res => setJob(res.data)).catch(() => navigate('/jobs'));
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      const formData = new FormData();
      formData.append('jobId', id);
      formData.append('coverLetter', coverLetter);
      if (resume) formData.append('resume', resume);
      await axios.post('/api/applications', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('✅ Application submitted successfully!');
      setApplied(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply');
    }
  };

  if (!job) return <div style={{textAlign:'center',padding:'4rem',color:'var(--muted)'}}>Loading...</div>;

  const typeColors = { 'Full-time':'badge-success','Part-time':'badge-warning','Remote':'badge-accent','Contract':'badge-danger','Internship':'badge-warning' };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth:'800px' }}>
        <button onClick={() => navigate('/jobs')} className="btn-secondary" style={{ marginBottom:'1.5rem', fontSize:'0.85rem' }}>← Back to Jobs</button>

        <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'16px', padding:'2rem', marginBottom:'1.5rem' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem' }}>
            <div>
              <h1 style={{ fontFamily:'var(--font-head)', fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>{job.title}</h1>
              <p style={{ color:'var(--muted)' }}>{job.company} · {job.location}</p>
            </div>
            <span className={`badge ${typeColors[job.type] || 'badge-accent'}`}>{job.type}</span>
          </div>
          {job.salary && <p style={{ color:'var(--accent)', fontWeight:600, marginBottom:'1.5rem' }}>{job.salary}</p>}
          <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'0.75rem' }}>Description</h3>
          <p style={{ color:'var(--muted)', whiteSpace:'pre-wrap', marginBottom:'1.5rem' }}>{job.description}</p>
          {job.requirements && <>
            <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'0.75rem' }}>Requirements</h3>
            <p style={{ color:'var(--muted)', whiteSpace:'pre-wrap' }}>{job.requirements}</p>
          </>}
        </div>

        {user?.role === 'candidate' && !applied && (
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'16px', padding:'2rem' }}>
            <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'1.5rem' }}>Apply for this Job</h2>
            {error && <div className="error-msg">{error}</div>}
            {msg && <div className="success-msg">{msg}</div>}
            <form onSubmit={handleApply}>
              <div className="form-group">
                <label>Cover Letter</label>
                <textarea rows={5} placeholder="Tell us why you're a great fit..." value={coverLetter} onChange={e => setCoverLetter(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Resume (PDF)</label>
                <input type="file" accept=".pdf,.doc,.docx" onChange={e => setResume(e.target.files[0])} style={{ padding:'0.5rem' }} />
              </div>
              <button type="submit" className="btn-primary">Submit Application</button>
            </form>
          </div>
        )}
        {!user && (
          <div style={{ textAlign:'center', padding:'2rem', background:'var(--card)', borderRadius:'16px', border:'1px solid var(--border)' }}>
            <p style={{ color:'var(--muted)', marginBottom:'1rem' }}>Sign in to apply for this job</p>
            <button onClick={() => navigate('/login')} className="btn-primary">Login to Apply</button>
          </div>
        )}
        {applied && <div className="success-msg">You have already applied for this job.</div>}
      </div>
    </div>
  );
}