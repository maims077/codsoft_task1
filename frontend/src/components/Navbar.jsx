import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={{
      background: 'rgba(10,10,15,0.95)',
      borderBottom: '1px solid var(--border)',
      backdropFilter: 'blur(12px)',
      position: 'sticky', top: 0, zIndex: 100
    }}>
      <div className="container" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 1.5rem' }}>
        <Link to="/" style={{ fontFamily:'var(--font-head)', fontSize:'1.5rem', fontWeight:800, color:'var(--accent)' }}>
          Hire<span style={{color:'var(--accent2)'}}>Hub</span>
        </Link>
        <div style={{ display:'flex', gap:'1rem', alignItems:'center' }}>
          <Link to="/jobs" style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Browse Jobs</Link>
          {user ? (
            <>
              <Link to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'}
                style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Dashboard</Link>
              <button onClick={handleLogout} className="btn-secondary" style={{ padding:'0.5rem 1rem', fontSize:'0.85rem' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login"><button className="btn-secondary" style={{ padding:'0.5rem 1rem', fontSize:'0.85rem' }}>Login</button></Link>
              <Link to="/register"><button className="btn-primary" style={{ padding:'0.5rem 1rem', fontSize:'0.85rem' }}>Sign Up</button></Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}