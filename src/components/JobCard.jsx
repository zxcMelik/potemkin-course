import React, { useEffect, useState } from 'react';
import { MapPin, Briefcase, Clock, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('studwork_favs');
      const arr = raw ? JSON.parse(raw) : [];
      setFav(arr.includes(job.id));
    } catch {
      setFav(false);
    }
  }, [job.id]);

  const toggleFav = () => {
    try {
      const raw = localStorage.getItem('studwork_favs');
      const arr = raw ? JSON.parse(raw) : [];
      const next = arr.includes(job.id) ? arr.filter((i) => i !== job.id) : [...arr, job.id];
      localStorage.setItem('studwork_favs', JSON.stringify(next));
      setFav(next.includes(job.id));
    } catch {}
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-5 hover:shadow-md transition-shadow relative group">
      <button onClick={toggleFav} className={`absolute top-4 right-4 transition-colors ${fav ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}>
        <Bookmark className="h-5 w-5" />
      </button>
      
      <div className="flex items-start gap-4">
        <img 
          src={job.logo} 
          alt={job.company} 
          className="w-12 h-12 rounded-md object-cover border border-gray-200 dark:border-slate-600"
        />
        <div className="flex-1">
          <Link to={`/jobs/${job.id}`} className="block group-hover:text-primary transition-colors">
            <h3 className="font-bold text-lg text-gray-900 mb-1">{job.title}</h3>
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <p className="text-gray-600 dark:text-slate-300 font-medium text-sm">{job.company}</p>
            {typeof job.location === 'string' && job.location.toLowerCase().includes('удал') && (
              <span className="text-[10px] uppercase tracking-wide bg-emerald-50 dark:bg-emerald-900/30 text-primary px-2 py-0.5 rounded">
                Удалённо
              </span>
            )}
          </div>
          {job.tags && (
            <div className="flex flex-wrap gap-2 mb-3">
              {job.tags.slice(0, 3).map((t) => (
                <span key={t} className="text-xs bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-200 px-2 py-1 rounded-md">{t}</span>
              ))}
              {job.specialty && (
                <span className="text-xs bg-emerald-50 dark:bg-emerald-900/30 text-primary px-2 py-1 rounded-md">{job.specialty}</span>
              )}
            </div>
          )}
          
          <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-500 dark:text-slate-400 mb-4">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{job.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="h-4 w-4" />
              <span>{job.type}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{job.posted}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
            <span className="font-bold text-gray-900 dark:text-slate-100">{job.salary}</span>
            <Link 
              to={`/jobs/${job.id}`}
              className="text-sm font-medium text-primary hover:underline"
            >
              Подробнее &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
