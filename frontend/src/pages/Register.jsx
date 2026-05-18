import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'candidate', company:'' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('/api/auth/register', form);
      login(res.data);
      navigate(res.data.user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh', padding:'2rem' }}>
      <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'16px', padding:'2.5rem', width:'100%', maxWidth:'440px' }}>
        <h1 style={{ fontFamily:'var(--font-head)', fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Create Account</h1>
        <p style={{ color:'var(--muted)', marginBottom:'2rem' }}>Join HireHub today</p>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={form.name} onChange={e => setForm({...form, name:e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required minLength={6} />
          </div>
          <div className="form-group">
            <label>I am a...</label>
            <select value={form.role} onChange={e => setForm({...form, role:e.target.value})}>
              <option value="candidate">Job Seeker</option>
              <option value="employer">Employer</option>
            </select>
          </div>
          {form.role === 'employer' && (
            <div className="form-group">
              <label>Company Name</label>
              <input type="text" value={form.company} onChange={e => setForm({...form, company:e.target.value})} required />
            </div>
          )}
          <button type="submit" className="btn-primary" style={{ width:'100%', marginTop:'0.5rem' }}>Create Account</button>
        </form>
        <p style={{ textAlign:'center', marginTop:'1.5rem', color:'var(--muted)', fontSize:'0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color:'var(--accent)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}