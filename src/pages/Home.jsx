import React from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import { categories, jobs } from '../data/mockData';

const Home = () => {
  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Найди работу мечты <br className="hidden md:block" /> для старта карьеры
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Тысячи вакансий и стажировок от ведущих компаний для студентов и выпускников.
          </p>

          <div className="bg-white p-2 rounded-lg shadow-lg max-w-3xl mx-auto flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-md">
              <Search className="text-gray-400 h-5 w-5 mr-3" />
              <input 
                type="text" 
                placeholder="Должность или ключевые слова" 
                className="w-full bg-transparent py-3 focus:outline-none text-gray-800 placeholder-gray-500"
              />
            </div>
            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-md border-t md:border-t-0 md:border-l border-gray-200">
              <MapPin className="text-gray-400 h-5 w-5 mr-3" />
              <input 
                type="text" 
                placeholder="Город" 
                className="w-full bg-transparent py-3 focus:outline-none text-gray-800 placeholder-gray-500"
              />
            </div>
            <button className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors">
              Найти
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Популярные категории</h2>
              <p className="text-gray-500">Исследуйте вакансии по направлениям</p>
            </div>
            <Link to="/jobs" className="text-primary font-medium hover:underline flex items-center gap-1">
              Все категории <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link 
                key={cat.id} 
                to={`/jobs?category=${cat.id}`}
                className="group p-6 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all bg-white text-center"
              >
                <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                   {/* Icon placeholder logic or lucide import map needed if dynamic */}
                   <span className="font-bold text-lg">{cat.name[0]}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">{cat.name}</h3>
                <span className="text-sm text-gray-400">{cat.count} вакансий</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Свежие вакансии</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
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
              className="inline-flex items-center gap-2 border border-gray-300 bg-white px-6 py-3 rounded-lg font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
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
