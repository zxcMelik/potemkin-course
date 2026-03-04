import React, { useEffect, useMemo, useState } from 'react';
import { Search, Filter, MapPin, Locate } from 'lucide-react';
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
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [favOnly, setFavOnly] = useState(false);
  const [favSet, setFavSet] = useState(new Set());
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [geoError, setGeoError] = useState('');
  const [showGeoPrompt, setShowGeoPrompt] = useState(false);

  useEffect(() => {
    const cp = searchParams.get('category');
    if (cp && !Number.isNaN(Number(cp))) {
      setSelectedCategory(Number(cp));
    }
    const q = searchParams.get('q') || '';
    const t = searchParams.get('type') || 'All';
    const loc = searchParams.get('location') || '';
    const minS = Number(searchParams.get('minSalary') || 0);
    const spec = searchParams.get('specialty') || 'All';
    const ro = searchParams.get('remote') === '1';
    const fo = searchParams.get('fav') === '1';
    setSearchTerm(q);
    setSelectedType(t);
    setLocationQuery(loc);
    setMinSalary(Number.isNaN(minS) ? 0 : minS);
    setSelectedSpecialty(spec);
    setRemoteOnly(ro);
    setFavOnly(fo);
  }, [searchParams]);

  useEffect(() => {
    const params = {};
    if (selectedCategory !== 'All') params.category = String(selectedCategory);
    if (searchTerm) params.q = searchTerm;
    if (selectedType !== 'All') params.type = selectedType;
    if (locationQuery) params.location = locationQuery;
    if (minSalary > 0) params.minSalary = String(minSalary);
    if (selectedSpecialty !== 'All') params.specialty = selectedSpecialty;
    if (remoteOnly) params.remote = '1';
    if (favOnly) params.fav = '1';
    if (page > 1) params.page = String(page);
    setSearchParams(params, { replace: true });
  }, [searchTerm, selectedCategory, selectedType, locationQuery, minSalary, selectedSpecialty, remoteOnly, favOnly, page, setSearchParams]);

  const specialties = Array.from(new Set(jobs.map(j => j.specialty))).sort();

  useEffect(() => {
    try {
      const raw = localStorage.getItem('studwork_favs');
      const arr = raw ? JSON.parse(raw) : [];
      setFavSet(new Set(arr));
    } catch {
      setFavSet(new Set());
    }
  }, []);

  useEffect(() => {
    try {
      const prompted = localStorage.getItem('studwork_geo_prompted') === '1';
      setShowGeoPrompt(!prompted);
    } catch {
      setShowGeoPrompt(true);
    }
  }, []);

  const handleGeolocate = async () => {
    setGeoError('');
    try {
      if (!('geolocation' in navigator)) {
        setGeoError('Геолокация не поддерживается браузером');
        return;
      }
      await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 8000 });
      }).then(async (pos) => {
        const { latitude, longitude } = pos.coords;
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;
        const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
        const data = await res.json();
        const city = data?.address?.city || data?.address?.town || data?.address?.village || data?.address?.state;
        if (city) setLocationQuery(city);
      }).catch((err) => {
        setGeoError('Не удалось определить геолокацию');
      });
    } catch {
      setGeoError('Произошла ошибка геолокации');
    } finally {
      try { localStorage.setItem('studwork_geo_prompted', '1'); } catch {}
      setShowGeoPrompt(false);
    }
  };
  useEffect(() => {
    setPage(1);
  }, [searchTerm, selectedCategory, selectedType, locationQuery, minSalary, selectedSpecialty, remoteOnly, favOnly]);

  const [debouncedTerm, setDebouncedTerm] = useState('');
  useEffect(() => {
    const t = setTimeout(() => setDebouncedTerm(searchTerm), 300);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const filteredJobs = useMemo(() => {
    const term = debouncedTerm.trim().toLowerCase();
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
      const matchesSpecialty = selectedSpecialty === 'All' || job.specialty === selectedSpecialty;
      const matchesRemote = !remoteOnly || job.location.toLowerCase().includes('удаленно');
      const matchesFav = !favOnly || favSet.has(job.id);
      return matchesSearch && matchesCategory && matchesType && matchesLocation && matchesSalary && matchesSpecialty && matchesRemote && matchesFav;
    });
  }, [debouncedTerm, selectedCategory, selectedType, locationQuery, minSalary, selectedSpecialty, remoteOnly, favOnly, favSet]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize));
  const pageJobs = filteredJobs.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-8">Поиск вакансий</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full lg:w-1/4 space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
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
                <h4 className="font-medium text-gray-700 dark:text-slate-300 mb-3">Категория</h4>
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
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
                    <label key={cat.id} className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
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
                <h4 className="font-medium text-gray-700 dark:text-slate-300 mb-3">Направление (специальность)</h4>
                <div>
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 text-sm text-gray-700 dark:text-slate-100"
                  >
                    <option value="All">Любое</option>
                    {specialties.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-gray-700 dark:text-slate-300 mb-3">Тип занятости</h4>
                <div className="space-y-2">
                   <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'All'}
                      onChange={() => setSelectedType('All')}
                      className="text-primary focus:ring-primary"
                    />
                    Любой
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'Полная занятость'}
                      onChange={() => setSelectedType('Полная занятость')}
                      className="text-primary focus:ring-primary"
                    />
                    Полная занятость
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
                    <input 
                      type="radio" 
                      name="type" 
                      checked={selectedType === 'Стажировка'}
                      onChange={() => setSelectedType('Стажировка')}
                      className="text-primary focus:ring-primary"
                    />
                    Стажировка
                  </label>
                   <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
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
                <h4 className="font-medium text-gray-700 dark:text-slate-300 mb-3">Зарплата</h4>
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
                    <div className="flex justify-between text-xs text-gray-500 dark:text-slate-400">
                      <span>{minSalary.toLocaleString('ru-RU')} ₽+</span>
                      <span>150 000 ₽</span>
                   </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 dark:border-slate-700 space-y-2">
                <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remoteOnly}
                    onChange={e => setRemoteOnly(e.target.checked)}
                    className="text-primary"
                  />
                  Только удалённые
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={favOnly}
                    onChange={e => setFavOnly(e.target.checked)}
                    className="text-primary"
                  />
                  Только избранные
                </label>
              </div>
            </div>
          </div>

          {/* Job List */}
          <div className="w-full lg:w-3/4">
            {showGeoPrompt && (
              <div className="mb-4 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 px-4 py-3 rounded-lg flex items-center justify-between">
                <span className="text-sm">Определить ваше местоположение для подстановки города?</span>
                <div className="flex items-center gap-2">
                  <button onClick={handleGeolocate} className="text-sm bg-primary text-white px-3 py-1.5 rounded hover:opacity-90">Определить</button>
                  <button onClick={() => { setShowGeoPrompt(false); try { localStorage.setItem('studwork_geo_prompted', '1'); } catch {} }} className="text-sm px-3 py-1.5 rounded border border-transparent hover:underline">Позже</button>
                </div>
              </div>
            )}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 mb-6 flex gap-4">
              <div className="flex-1 flex items-center bg-gray-50 dark:bg-slate-700 px-4 rounded-lg border border-transparent focus-within:border-primary transition-colors">
                <Search className="text-gray-400 h-5 w-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Поиск по названию или компании..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent py-3 focus:outline-none text-gray-800 dark:text-slate-100 placeholder-gray-400"
                />
              </div>
              <div className="w-1/3 hidden md:flex items-center bg-gray-50 dark:bg-slate-700 px-4 rounded-lg border border-transparent focus-within:border-primary transition-colors">
                <MapPin className="text-gray-400 h-5 w-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Город" 
                  value={locationQuery}
                  onChange={e => setLocationQuery(e.target.value)}
                  className="w-full bg-transparent py-3 focus:outline-none text-gray-800 dark:text-slate-100 placeholder-gray-400"
                />
              </div>
              <button
                onClick={handleGeolocate}
                className="hidden md:inline-flex items-center gap-2 bg-white dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-100 px-4 rounded-lg hover:bg-gray-50"
                title="Определить местоположение"
              >
                <Locate className="h-5 w-5" />
                Определить
              </button>
            </div>
            {geoError && <div className="text-sm text-red-600 mb-4">{geoError}</div>}

            <div className="space-y-4">
              {pageJobs.length > 0 ? (
                pageJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700">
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
            {filteredJobs.length > 0 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm disabled:opacity-50"
                >
                  Назад
                </button>
                <span className="text-sm text-gray-600">
                  Страница {page} из {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-2 rounded-md border border-gray-300 bg-white text-sm disabled:opacity-50"
                >
                  Вперед
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
