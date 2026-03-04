import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Briefcase, Clock, DollarSign, CheckCircle, ArrowLeft } from 'lucide-react';
import { jobs } from '../data/mockData';

const JobDetails = () => {
  const { id } = useParams();
  const job = jobs.find(j => j.id === parseInt(id));
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('studwork_applied');
      const arr = raw ? JSON.parse(raw) : [];
      setApplied(arr.includes(job?.id));
    } catch {
      setApplied(false);
    }
  }, [job?.id]);

  const handleApply = () => {
    try {
      const raw = localStorage.getItem('studwork_applied');
      const arr = raw ? JSON.parse(raw) : [];
      const next = arr.includes(job.id) ? arr : [...arr, job.id];
      localStorage.setItem('studwork_applied', JSON.stringify(next));
      setApplied(true);
    } catch {}
  };

  if (!job) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Вакансия не найдена</h2>
        <Link to="/jobs" className="text-primary hover:underline mt-4 inline-block">Вернуться к списку</Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <Link to="/jobs" className="inline-flex items-center text-gray-500 hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Назад к вакансиям
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-2">{job.title}</h1>
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <span className="text-primary">{job.company}</span>
                    <span>•</span>
                    <span className="text-sm text-gray-500">{job.posted}</span>
                  </div>
                </div>
                <img 
                  src={job.logo} 
                  alt={job.company} 
                  className="w-16 h-16 rounded-lg object-cover border border-gray-100 dark:border-slate-700"
                />
              </div>

              <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-100 dark:border-slate-700 pb-8">
                <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-700 px-4 py-2 rounded-lg">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-700 px-4 py-2 rounded-lg">
                  <Briefcase className="h-5 w-5 text-gray-400" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-700 px-4 py-2 rounded-lg">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <div className="space-y-6">
                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Описание вакансии</h3>
                  <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                    {job.description}
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-4">Требования</h3>
                  <ul className="space-y-3">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-slate-300">
                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-6">Действия</h3>
              
              {!applied ? (
                <button onClick={handleApply} className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-colors mb-3 shadow-lg shadow-primary/20">
                  Откликнуться
                </button>
              ) : (
                <div className="w-full text-center font-semibold py-3 rounded-lg bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800 mb-3">
                  Вы откликнулись
                </div>
              )}
              
              <button className="w-full bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-100 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors">
                Сохранить
              </button>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="font-medium text-gray-900 mb-2">О компании</h4>
                <p className="text-sm text-gray-500 dark:text-slate-300 mb-4">
                  Ведущая компания в своей отрасли, предоставляющая отличные возможности для роста.
                </p>
                <Link to="#" className="text-primary text-sm hover:underline">
                  Посмотреть все вакансии компании
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
