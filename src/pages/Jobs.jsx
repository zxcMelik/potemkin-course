import React, { useEffect, useMemo, useState } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import JobCard from '../components/JobCard';
import { jobs, categories } from '../data/mockData';
import { useSearchParams } from 'react-router-dom';

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [locationQuery, setLocationQuery] = useState('');
  const [minSalary, setMinSalary] = useState(0);

  useEffect(() => {
    const cp = searchParams.get('category');
    if (cp && !Number.isNaN(Number(cp))) {
      setSelectedCategory(Number(cp));
    }
  }, [searchParams]);

  const filteredJobs = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const loc = locationQuery.trim().toLowerCase();
    return jobs.filter(job => {
      const matchesSearch =
        term.length === 0 ||
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term) ||
        (job.tags?.some(t => t.toLowerCase().includes(term)) ?? false);
      const matchesCategory =
        selectedCategory === 'All' || job.categoryId === selectedCategory;
      const matchesType = selectedType === 'All' || job.type === selectedType;
      const matchesLocation = loc.length === 0 || job.location.toLowerCase().includes(loc);
      const salaryFrom = job.salaryFrom ?? 0;
      const matchesSalary = salaryFrom >= minSalary;
      return matchesSearch && matchesCategory && matchesType && matchesLocation && matchesSalary;
    });
  }, [searchTerm, selectedCategory, selectedType, locationQuery, minSalary]);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Поиск вакансий</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-1/4 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="h-4 w-4" /> Фильтры
                </h3>
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedType('All');
                    setSearchTerm('');
                    setLocationQuery('');
                    setMinSalary(0);
                    setSearchParams({});
                  }}
                  className="text-sm text-primary hover:underline"
                >
                  Сбросить
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Категория</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === 'All'}
                      onChange={() => setSelectedCategory('All')}
                      className="text-primary focus:ring-primary"
                    />
                    Все категории
                  </label>
                  {categories.map(cat => (
                    <label key={cat.id} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input 
                        type="radio" 
                        name="category" 
                        checked={selectedCategory === cat.id}
                        onChange={() => setSelectedCategory(cat.id)}
                        className="text-primary focus:ring-primary"
                      />
                      {cat.name}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-3">Тип занятости</h4>
                <div className="space-y-2">
                   <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'All'}
                      onChange={() => setSelectedType('All')}
                      className="text-primary focus:ring-primary"
                    />
                    Любой
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'Полная занятость'}
                      onChange={() => setSelectedType('Полная занятость')}
                      className="text-primary focus:ring-primary"
                    />
                    Полная занятость
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'Стажировка'}
                      onChange={() => setSelectedType('Стажировка')}
                      className="text-primary focus:ring-primary"
                    />
                    Стажировка
                  </label>
                   <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'Частичная занятость'}
                      onChange={() => setSelectedType('Частичная занятость')}
                      className="text-primary focus:ring-primary"
                    />
                    Частичная занятость
                  </label>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-3">Зарплата</h4>
                <div className="space-y-2">
                   <input
                     type="range"
                     min="0"
                     max="150000"
                     step="5000"
                     value={minSalary}
                     onChange={e => setMinSalary(Number(e.target.value))}
                     className="w-full"
                   />
                   <div className="flex justify-between text-xs text-gray-500">
                     <span>{minSalary.toLocaleString('ru-RU')} ₽+</span>
                     <span>150 000 ₽</span>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job List */}
          <div className="w-full lg:w-3/4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex gap-4">
              <div className="flex-1 flex items-center bg-gray-50 px-4 rounded-lg border border-transparent focus-within:border-primary transition-colors">
                <Search className="text-gray-400 h-5 w-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Поиск по названию или компании..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent py-3 focus:outline-none text-gray-800 placeholder-gray-400"
                />
              </div>
              <div className="w-1/3 hidden md:flex items-center bg-gray-50 px-4 rounded-lg border border-transparent focus-within:border-primary transition-colors">
                <MapPin className="text-gray-400 h-5 w-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Город" 
                  value={locationQuery}
                  onChange={e => setLocationQuery(e.target.value)}
                  className="w-full bg-transparent py-3 focus:outline-none text-gray-800 placeholder-gray-400"
                />
              </div>
            </div>

            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                  <p className="text-gray-500 text-lg">Вакансии не найдены</p>
                  <button 
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                      setSelectedType('All');
                      setLocationQuery('');
                      setMinSalary(0);
                      setSearchParams({});
                    }}
                    className="text-primary mt-2 hover:underline"
                  >
                    Сбросить фильтры
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
