import React from 'react';
import { MapPin, Briefcase, Clock, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow relative group">
      <button className="absolute top-4 right-4 text-gray-400 hover:text-primary transition-colors">
        <Bookmark className="h-5 w-5" />
      </button>
      
      <div className="flex items-start gap-4">
        <img 
          src={job.logo} 
          alt={job.company} 
          className="w-12 h-12 rounded-lg object-cover"
        />
        <div className="flex-1">
          <Link to={`/jobs/${job.id}`} className="block group-hover:text-primary transition-colors">
            <h3 className="font-bold text-lg text-gray-900 mb-1">{job.title}</h3>
          </Link>
          <p className="text-gray-600 font-medium text-sm mb-3">{job.company}</p>
          
          <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-500 mb-4">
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

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
            <span className="font-bold text-gray-900">{job.salary}</span>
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
