import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Заполните email и пароль');
      return;
    }
    const payload = { email };
    localStorage.setItem('studwork_user', JSON.stringify(payload));
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-10">
      <div className="container mx-auto px-4 max-w-md">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-2">Вход</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 mb-6">
            Введите свои учетные данные, чтобы продолжить.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Email</label>
              <div className="flex items-center bg-gray-50 dark:bg-slate-700 px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-600 focus-within:border-primary transition-colors">
                <Mail className="h-5 w-5 text-gray-400 mr-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-transparent focus:outline-none text-gray-800 dark:text-slate-100 placeholder-gray-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2">Пароль</label>
              <div className="flex items-center bg-gray-50 dark:bg-slate-700 px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-600 focus-within:border-primary transition-colors">
                <Lock className="h-5 w-5 text-gray-400 mr-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent focus:outline-none text-gray-800 dark:text-slate-100 placeholder-gray-400"
                />
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-colors"
            >
              Войти
            </button>
          </form>

          <p className="text-sm text-gray-600 dark:text-slate-300 mt-6 text-center">
            Нет аккаунта?{' '}
            <Link to="/register" className="text-primary hover:underline">Зарегистрироваться</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
