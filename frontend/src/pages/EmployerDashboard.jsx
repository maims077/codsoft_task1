import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const emptyJob = { title:'', company:'', location:'', type:'Full-time', salary:'', description:'', requirements:'' };

export default function EmployerDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ ...emptyJob, company: user?.company || '' });
  const [showForm, setShowForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const fetchJobs = () => axios.get('/api/jobs/employer/myjobs').then(r => setJobs(r.data));

  useEffect(() => { fetchJobs(); }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      await axios.post('/api/jobs', form);
      setMsg('Job posted successfully!');
      setShowForm(false);
      setForm({ ...emptyJob, company: user?.company || '' });
      fetchJobs();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post job');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job?')) return;
    await axios.delete(`/api/jobs/${id}`);
    fetchJobs();
  };

  const viewApplicants = async (job) => {
    setSelectedJob(job);
    const res = await axios.get(`/api/applications/job/${job._id}`);
    setApplications(res.data);
  };

  const updateStatus = async (appId, status) => {
    await axios.put(`/api/applications/${appId}/status`, { status });
    viewApplicants(selectedJob);
  };

  return (
    <div className="page">
      <div className="container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem' }}>
          <div>
            <h1 className="page-title">Employer Dashboard</h1>
            <p className="page-sub">Welcome, {user?.name}</p>
          </div>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ Post a Job'}
          </button>
        </div>

        {msg && <div className="success-msg">{msg}</div>}
        {error && <div className="error-msg">{error}</div>}

        {showForm && (
          <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'16px', padding:'2rem', marginBottom:'2rem' }}>
            <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'1.5rem' }}>Post a New Job</h2>
            <form onSubmit={handlePost}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                {[['title','Job Title'],['company','Company'],['location','Location'],['salary','Salary (optional)']].map(([k,l]) => (
                  <div className="form-group" key={k}>
                    <label>{l}</label>
                    <input value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} required={k!=='salary'} />
                  </div>
                ))}
              </div>
              <div className="form-group">
                <label>Job Type</label>
                <select value={form.type} onChange={e => setForm({...form,type:e.target.value})}>
                  {['Full-time','Part-time','Remote','Contract','Internship'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows={4} value={form.description} onChange={e => setForm({...form,description:e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Requirements</label>
                <textarea rows={3} value={form.requirements} onChange={e => setForm({...form,requirements:e.target.value})} />
              </div>
              <button type="submit" className="btn-primary">Post Job</button>
            </form>
          </div>
        )}

        <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'1rem' }}>Your Job Postings ({jobs.length})</h2>
        {jobs.length === 0 ? <p style={{ color:'var(--muted)' }}>No jobs posted yet.</p> : (
          <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
            {jobs.map(job => (
              <div key={job._id} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'12px', padding:'1.5rem', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem' }}>
                <div>
                  <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700 }}>{job.title}</h3>
                  <p style={{ color:'var(--muted)', fontSize:'0.875rem' }}>{job.location} · {job.type}</p>
                </div>
                <div style={{ display:'flex', gap:'0.75rem' }}>
                  <button className="btn-secondary" style={{ fontSize:'0.85rem', padding:'0.5rem 1rem' }} onClick={() => viewApplicants(job)}>View Applicants</button>
                  <button className="btn-danger" style={{ fontSize:'0.85rem', padding:'0.5rem 1rem' }} onClick={() => handleDelete(job._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedJob && (
          <div style={{ marginTop:'2rem' }}>
            <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, marginBottom:'1rem' }}>
              Applicants for: {selectedJob.title} ({applications.length})
              <button onClick={() => setSelectedJob(null)} style={{ marginLeft:'1rem', background:'transparent', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'0.85rem' }}>✕ Close</button>
            </h2>
            {applications.length === 0 ? <p style={{ color:'var(--muted)' }}>No applications yet.</p> : (
              <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                {applications.map(app => (
                  <div key={app._id} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'12px', padding:'1.5rem' }}>
                    <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'0.5rem', marginBottom:'0.75rem' }}>
                      <div>
                        <strong>{app.candidate?.name}</strong>
                        <p style={{ color:'var(--muted)', fontSize:'0.875rem' }}>{app.candidate?.email}</p>
                      </div>
                      <span className={`badge ${app.status==='accepted'?'badge-success':app.status==='rejected'?'badge-danger':'badge-warning'}`}>
                        {app.status}
                      </span>
                    </div>
                    {app.coverLetter && <p style={{ color:'var(--muted)', fontSize:'0.875rem', marginBottom:'0.75rem' }}>{app.coverLetter}</p>}
                    {app.resumeUrl && <a href={app.resumeUrl} target="_blank" style={{ color:'var(--accent)', fontSize:'0.875rem' }}>📄 View Resume</a>}
                    <div style={{ display:'flex', gap:'0.5rem', marginTop:'1rem' }}>
                      {['pending','reviewed','accepted','rejected'].map(s => (
                        <button key={s} onClick={() => updateStatus(app._id, s)}
                          style={{ padding:'0.4rem 0.75rem', fontSize:'0.8rem', background: app.status===s ? 'var(--accent)' : 'transparent', border:'1px solid var(--border)', color: app.status===s ? '#fff' : 'var(--muted)', borderRadius:'6px', cursor:'pointer', textTransform:'capitalize' }}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}