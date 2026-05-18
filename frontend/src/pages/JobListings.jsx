import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import JobCard from '../components/JobCard';

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [location, setLocation] = useState('');

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (type) params.type = type;
      if (location) params.location = location;
      const res = await axios.get('/api/jobs', { params });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Browse Jobs</h1>
        <p className="page-sub">Find your next opportunity</p>

        <form onSubmit={handleSearch} style={{ display:'flex', gap:'0.75rem', marginBottom:'2rem', flexWrap:'wrap' }}>
          <input type="text" placeholder="Search jobs..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex:'1 1 200px' }} />
          <input type="text" placeholder="Location..." value={location} onChange={e => setLocation(e.target.value)} style={{ flex:'1 1 150px' }} />
          <select value={type} onChange={e => setType(e.target.value)} style={{ flex:'1 1 150px' }}>
            <option value="">All Types</option>
            {['Full-time','Part-time','Remote','Contract','Internship'].map(t => <option key={t}>{t}</option>)}
          </select>
          <button type="submit" className="btn-primary">Search</button>
        </form>

        {loading ? (
          <p style={{ color:'var(--muted)', textAlign:'center', padding:'3rem' }}>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p style={{ color:'var(--muted)', textAlign:'center', padding:'3rem' }}>No jobs found. Try a different search.</p>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(340px, 1fr))', gap:'1rem' }}>
            {jobs.map(job => <JobCard key={job._id} job={job} />)}
          </div>
        )}
      </div>
    </div>
  );
}