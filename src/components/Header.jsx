import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Briefcase, User, Menu } from 'lucide-react';

const Header = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Force light mode cleanup
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('studwork_theme');
    localStorage.removeItem('studwork_theme_v2');

    try {
      const raw = localStorage.getItem('studwork_user');
      setUser(raw ? JSON.parse(raw) : null);
    } catch {
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('studwork_user');
    setUser(null);
    navigate('/');
  };

  return (
    <header className="bg-white/90 backdrop-blur border-b border-gray-200 sticky top-0 z-50">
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
