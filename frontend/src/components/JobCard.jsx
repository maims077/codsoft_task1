import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  const typeColors = {
    'Full-time': 'badge-success',
    'Part-time': 'badge-warning',
    'Remote': 'badge-accent',
    'Contract': 'badge-danger',
    'Internship': 'badge-warning',
  };

  return (
    <Link to={`/jobs/${job._id}`} style={{ display:'block' }}>
      <div style={{
        background:'var(--card)',
        border:'1px solid var(--border)',
        borderRadius:'12px',
        padding:'1.5rem',
        transition:'all 0.2s',
        cursor:'pointer',
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.transform='translateY(-2px)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateY(0)'; }}
      >
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
          <div>
            <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:'1.1rem', marginBottom:'0.25rem' }}>{job.title}</h3>
            <p style={{ color:'var(--muted)', fontSize:'0.875rem' }}>{job.company} · {job.location}</p>
          </div>
          <span className={`badge ${typeColors[job.type] || 'badge-accent'}`}>{job.type}</span>
        </div>
        <p style={{ color:'var(--muted)', fontSize:'0.875rem', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {job.description}
        </p>
        {job.salary && <p style={{ marginTop:'0.75rem', color:'var(--accent)', fontSize:'0.875rem', fontWeight:600 }}>{job.salary}</p>}
        <p style={{ marginTop:'0.75rem', color:'var(--muted)', fontSize:'0.75rem' }}>
          {new Date(job.createdAt).toLocaleDateString()}
        </p>
      </div>
    </Link>
  );
}