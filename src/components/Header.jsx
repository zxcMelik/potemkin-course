import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Briefcase, User, Menu, Sun, Moon } from 'lucide-react';

const Header = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const [theme, setTheme] = useState('system');

  useEffect(() => {
    try {
      const raw = localStorage.getItem('studwork_user');
      setUser(raw ? JSON.parse(raw) : null);
    } catch {
      setUser(null);
    }
    const saved = localStorage.getItem('studwork_theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
      document.documentElement.classList.toggle('dark', saved === 'dark');
    } else {
      setTheme('system');
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.classList.toggle('dark', prefersDark);
    }
    const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e) => {
      if (theme === 'system') {
        document.documentElement.classList.toggle('dark', e.matches);
      }
    };
    if (mq && mq.addEventListener) mq.addEventListener('change', listener);
    return () => {
      if (mq && mq.removeEventListener) mq.removeEventListener('change', listener);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('studwork_user');
    setUser(null);
    navigate('/');
  };

  const toggleTheme = () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    setTheme(next);
    localStorage.setItem('studwork_theme', next);
  };

  return (
    <header className="bg-white/90 dark:bg-slate-900/80 backdrop-blur border-b border-gray-200 dark:border-slate-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <Briefcase className="h-6 w-6" />
          <span>StudWork</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink 
            to="/" 
            className={({ isActive }) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-gray-600'}`}
          >
            Главная
          </NavLink>
          <NavLink 
            to="/jobs" 
            className={({ isActive }) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-gray-600'}`}
          >
            Вакансии
          </NavLink>
          <NavLink 
            to="/companies" 
            className={({ isActive }) => `text-sm font-medium hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-gray-600'}`}
          >
            Компании
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/jobs" className="hidden md:flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </Link>
          <button onClick={toggleTheme} className="p-2 rounded text-gray-600 hover:text-primary" title="Сменить тему">
            {(theme === 'dark' || (theme === 'system' && document.documentElement.classList.contains('dark'))) ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-primary">
                <User className="h-5 w-5" />
                {user.name || 'Профиль'}
              </Link>
              <button onClick={handleLogout} className="text-sm font-medium text-gray-600 hover:text-primary px-3 py-2 rounded transition-colors">
                Выйти
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-primary px-3 py-2 rounded transition-colors">
                Вход
              </Link>
              <Link to="/register" className="text-sm font-medium bg-primary text-white px-4 py-2 rounded hover:opacity-90 transition-colors">
                Регистрация
              </Link>
            </div>
          )}

          <button className="md:hidden p-2 text-gray-600 hover:text-primary">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
