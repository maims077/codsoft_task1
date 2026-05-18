import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('/api/auth/login', form);
      login(res.data);
      navigate(res.data.user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh', padding:'2rem' }}>
      <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'16px', padding:'2.5rem', width:'100%', maxWidth:'420px' }}>
        <h1 style={{ fontFamily:'var(--font-head)', fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Welcome back</h1>
        <p style={{ color:'var(--muted)', marginBottom:'2rem' }}>Sign in to your account</p>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required />
          </div>
          <button type="submit" className="btn-primary" style={{ width:'100%', marginTop:'0.5rem' }}>Login</button>
        </form>
        <p style={{ textAlign:'center', marginTop:'1.5rem', color:'var(--muted)', fontSize:'0.9rem' }}>
          Don't have an account? <Link to="/register" style={{ color:'var(--accent)' }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}