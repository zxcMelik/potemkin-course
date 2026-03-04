import React from 'react';
import { User, Link as LinkIcon, Briefcase, Award, Folder } from 'lucide-react';

const Profile = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-8">Мой профиль</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar Info */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-emerald-500 to-emerald-600"></div>
              <div className="relative mt-12 mb-4">
                <img 
                  src="https://ui-avatars.com/api/?name=Student+One&background=random&size=128" 
                  alt="Avatar" 
                  className="w-24 h-24 rounded-full border-4 border-white mx-auto shadow-md"
                />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-slate-100 mb-1">Иван Иванов</h2>
              <p className="text-gray-500 text-sm mb-4">Студент 3 курса, МГУ</p>
              
              <div className="flex justify-center gap-2 mb-6">
                <span className="bg-emerald-50 text-primary text-xs font-semibold px-2 py-1 rounded-full">Frontend</span>
                <span className="bg-emerald-50 text-primary text-xs font-semibold px-2 py-1 rounded-full">React</span>
              </div>

              <button className="w-full bg-primary text-white font-medium py-2 rounded-lg hover:opacity-90 transition-colors text-sm">
                Редактировать
              </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-6">
              <h3 className="font-bold text-gray-900 dark:text-slate-100 mb-4 border-b border-gray-100 dark:border-slate-700 pb-2">Ссылки</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center justify-between text-gray-700 dark:text-slate-200">
                  <div className="flex items-center gap-3">
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                    <span>GitHub</span>
                  </div>
                  <a href="#" className="text-primary hover:underline">github.com/student</a>
                </li>
                <li className="flex items-center justify-between text-gray-700 dark:text-slate-200">
                  <div className="flex items-center gap-3">
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                    <span>Портфолио</span>
                  </div>
                  <a href="#" className="text-primary hover:underline">portfolio.example.com</a>
                </li>
                <li className="flex items-center justify-between text-gray-700 dark:text-slate-200">
                  <div className="flex items-center gap-3">
                    <LinkIcon className="h-4 w-4 text-gray-400" />
                    <span>Резюме (PDF)</span>
                  </div>
                  <a href="#" className="text-primary hover:underline">Скачать</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <User className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Обо мне</h3>
              </div>
              <p className="text-gray-600 dark:text-slate-300 leading-relaxed text-sm">
                Я студент 3 курса факультета ВМК МГУ. Увлекаюсь веб-разработкой, в частности React экосистемой. 
                Ищу стажировку на лето, чтобы получить опыт работы в реальных проектах. 
                В свободное время изучаю Next.js и TypeScript.
              </p>
            </div>

            {/* Experience */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Опыт работы</h3>
              </div>
              
              <div className="space-y-6 relative border-l-2 border-gray-100 dark:border-slate-700 ml-3 pl-8">
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-5 h-5 bg-white dark:bg-slate-800 border-2 border-primary rounded-full"></span>
                  <h4 className="font-bold text-gray-900 dark:text-slate-100">Фриланс / Pet-проекты</h4>
                  <p className="text-sm text-gray-500 dark:text-slate-400 mb-2">2023 - Настоящее время</p>
                  <p className="text-gray-600 dark:text-slate-300 text-sm">
                    Разработка лендингов и небольших веб-приложений на React.
                  </p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Навыки</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Git', 'Figma', 'English B2'].map((skill) => (
                  <span key={skill} className="bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-200 px-3 py-1 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Projects */}
             <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Folder className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-slate-100">Проекты</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer">
                    <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-1">Portfolio Site</h4>
                    <p className="text-xs text-gray-500 dark:text-slate-400">React, Tailwind</p>
                 </div>
                 <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer">
                    <h4 className="font-bold text-gray-900 dark:text-slate-100 mb-1">Todo App</h4>
                    <p className="text-xs text-gray-500 dark:text-slate-400">React, Redux</p>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
