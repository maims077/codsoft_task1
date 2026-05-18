import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${search}`);
  };

  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0a0a0f 0%, #12102a 50%, #0a0a0f 100%)',
        padding: '6rem 0',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position:'absolute', inset:0,
          backgroundImage:'radial-gradient(circle at 20% 50%, rgba(108,99,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,101,132,0.08) 0%, transparent 50%)',
        }} />
        <div className="container" style={{ position:'relative' }}>
          <div style={{ display:'inline-block', background:'rgba(108,99,255,0.15)', border:'1px solid rgba(108,99,255,0.3)', borderRadius:'999px', padding:'0.4rem 1rem', marginBottom:'1.5rem' }}>
            <span style={{ color:'var(--accent)', fontSize:'0.8rem', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase' }}>🚀 1,200+ Jobs Available</span>
          </div>
          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(2.5rem, 6vw, 4.5rem)', fontWeight:800, lineHeight:1.1, marginBottom:'1.5rem' }}>
            Find Your Dream Job<br />
            <span style={{ color:'var(--accent)' }}>Without the Hassle</span>
          </h1>
          <p style={{ color:'var(--muted)', fontSize:'1.1rem', maxWidth:'500px', margin:'0 auto 2.5rem' }}>
            Connect with top employers and land your next opportunity. Browse thousands of jobs across all industries.
          </p>
          <form onSubmit={handleSearch} style={{ display:'flex', gap:'0.75rem', maxWidth:'560px', margin:'0 auto' }}>
            <input
              type="text"
              placeholder="Job title, company, or keyword..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ flex:1 }}
            />
            <button type="submit" className="btn-primary" style={{ whiteSpace:'nowrap', padding:'0.75rem 2rem' }}>
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Categories */}
      <div className="container" style={{ padding:'4rem 1.5rem', textAlign:'center' }}>
        <h2 style={{ fontFamily:'var(--font-head)', fontSize:'1.75rem', fontWeight:800, marginBottom:'0.5rem' }}>Browse by Type</h2>
        <p style={{ color:'var(--muted)', marginBottom:'2.5rem' }}>Find the right work arrangement for you</p>
        <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'center' }}>
          {['Full-time','Part-time','Remote','Contract','Internship'].map(type => (
            <button key={type} onClick={() => navigate(`/jobs?type=${type}`)}
              style={{ background:'var(--card)', border:'1px solid var(--border)', color:'var(--text)', borderRadius:'12px', padding:'1rem 2rem', fontSize:'0.95rem', fontWeight:500, cursor:'pointer', transition:'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.color='var(--accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text)'; }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}