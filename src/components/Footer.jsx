import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-slate-100">StudWork</h3>
            <p className="text-gray-500 dark:text-slate-400 text-sm">
              Платформа поиска работы для студентов. Начните свою карьеру уже сегодня.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 dark:text-slate-300 mb-4">Студентам</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary">Поиск вакансий</a></li>
              <li><a href="#" className="hover:text-primary">Компании</a></li>
              <li><a href="#" className="hover:text-primary">Советы по карьере</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 dark:text-slate-300 mb-4">Работодателям</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary">Разместить вакансию</a></li>
              <li><a href="#" className="hover:text-primary">Поиск резюме</a></li>
              <li><a href="#" className="hover:text-primary">Тарифы</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 dark:text-slate-300 mb-4">О проекте</h4>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary">О платформе</a></li>
              <li><a href="#" className="hover:text-primary">Правила и политика</a></li>
              <li><a href="#" className="hover:text-primary">Поддержка</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 dark:border-slate-700 mt-8 pt-8 text-center text-sm text-gray-400 dark:text-slate-500">
          © {new Date().getFullYear()} StudWork. Все права защищены.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
