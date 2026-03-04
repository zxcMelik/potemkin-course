import React from 'react';
import { Building, MapPin, Users, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const companies = [
  {
    id: 1,
    name: 'TechCorp',
    industry: 'IT & Software',
    location: 'Москва',
    employees: '1000+',
    jobs: 12,
    logo: 'https://ui-avatars.com/api/?name=TC&background=0D8ABC&color=fff',
    description: 'Крупнейшая IT-компания, разрабатывающая решения для бизнеса.'
  },
  {
    id: 2,
    name: 'CreativeStudio',
    industry: 'Design & Marketing',
    location: 'Санкт-Петербург',
    employees: '50-100',
    jobs: 5,
    logo: 'https://ui-avatars.com/api/?name=CS&background=ff5722&color=fff',
    description: 'Креативное агентство полного цикла.'
  },
  {
    id: 3,
    name: 'BankInvest',
    industry: 'Finance',
    location: 'Москва',
    employees: '5000+',
    jobs: 24,
    logo: 'https://ui-avatars.com/api/?name=BI&background=2196f3&color=fff',
    description: 'Ведущий инвестиционный банк.'
  },
  {
    id: 4,
    name: 'RetailGroup',
    industry: 'Retail',
    location: 'Казань',
    employees: '2000+',
    jobs: 8,
    logo: 'https://ui-avatars.com/api/?name=RG&background=ffc107&color=fff',
    description: 'Федеральная розничная сеть.'
  },
];

const Companies = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-8">Компании</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map(company => (
            <div key={company.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={company.logo} 
                  alt={company.name} 
                  className="w-16 h-16 rounded-lg object-cover border border-gray-100 dark:border-slate-700"
                />
                <div>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-slate-100">{company.name}</h3>
                  <span className="text-sm text-gray-500 dark:text-slate-400">{company.industry}</span>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-slate-300 text-sm mb-6 line-clamp-2">
                {company.description}
              </p>

              <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-gray-500 dark:text-slate-400 mb-6">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{company.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{company.employees}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-slate-700">
                <span className="text-sm font-medium text-primary bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                  {company.jobs} вакансий
                </span>
                <Link to="#" className="text-sm font-medium text-gray-600 dark:text-slate-300 hover:text-primary">
                  Подробнее &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;
