import React from 'react';
import { Search, MapPin, ArrowRight, Code, Palette, Megaphone, TrendingUp, DollarSign, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import { categories, jobs } from '../data/mockData';

const Home = () => {
  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="bg-slate-100 dark:bg-slate-900 py-16 text-slate-900 dark:text-white">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Стажировки и джуниор‑вакансии для студентов
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Находите предложения по вашему направлению и городу. Фильтруйте по занятости, зарплате, удалёнке и избранному.
          </p>

          <div className="bg-white dark:bg-slate-800 p-2 rounded-md shadow max-w-3xl mx-auto flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 bg-gray-50 dark:bg-slate-700 rounded">
              <Search className="text-gray-400 h-5 w-5 mr-3" />
              <input 
                type="text" 
                placeholder="Должность или ключевые слова" 
                className="w-full bg-transparent py-3 focus:outline-none text-gray-800 dark:text-slate-100 placeholder-gray-500"
              />
            </div>
            <div className="flex-1 flex items-center px-4 bg-gray-50 dark:bg-slate-700 rounded md:rounded-none md:rounded-r border-t md:border-t-0 md:border-l border-gray-200 dark:border-slate-600">
              <MapPin className="text-gray-400 h-5 w-5 mr-3" />
              <input 
                type="text" 
                placeholder="Город" 
                className="w-full bg-transparent py-3 focus:outline-none text-gray-800 dark:text-slate-100 placeholder-gray-500"
              />
            </div>
            <button className="bg-primary text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition-colors">
              Найти
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">Популярные категории</h2>
              <p className="text-gray-500 dark:text-slate-400">Исследуйте вакансии по направлениям</p>
            </div>
            <Link to="/jobs" className="text-primary font-medium hover:underline flex items-center gap-1">
              Все категории <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => {
              const iconMap = {
                Code: <Code className="h-6 w-6" />,
                Palette: <Palette className="h-6 w-6" />,
                Megaphone: <Megaphone className="h-6 w-6" />,
                TrendingUp: <TrendingUp className="h-6 w-6" />,
                DollarSign: <DollarSign className="h-6 w-6" />,
                BookOpen: <BookOpen className="h-6 w-6" />,
              };
              return (
              <Link 
                key={cat.id} 
                to={`/jobs?category=${cat.id}`}
                className="group p-6 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all bg-white text-center"
              >
                <div className="w-12 h-12 bg-emerald-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                   {iconMap[cat.icon] ?? <Code className="h-6 w-6" />}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-1 group-hover:text-primary transition-colors">{cat.name}</h3>
                <span className="text-sm text-gray-400 dark:text-slate-400">{cat.count} вакансий</span>
              </Link>
            )})}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">Свежие вакансии</h2>
            <p className="text-gray-500 dark:text-slate-400 max-w-2xl mx-auto">
              Мы отобрали лучшие предложения для вас. Начните свой путь в карьере с проверенных компаний.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.slice(0, 6).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/jobs" 
              className="inline-flex items-center gap-2 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-6 py-3 rounded-lg font-medium text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Показать все вакансии
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
