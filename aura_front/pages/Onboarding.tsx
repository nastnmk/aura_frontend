import React, { useState } from 'react';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';
import { User } from '../types';
import { login, register, me } from "../api/auth";

interface OnboardingProps {
  onComplete: (user: Partial<User>) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [view, setView] = useState<'welcome' | 'login' | 'register'>('welcome');
  const [formData, setFormData] = useState({
    name: '',
    login: '',
    email: '',
    password: ''
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
  if (!formData.name || !formData.login || !formData.email || !formData.password) return;

  await register({
    name: formData.name,
    login: formData.login,
    email: formData.email,
    password: formData.password,
  });

  await login({ email: formData.email, password: formData.password });
  const u = await me();

  onComplete({
    name: u.name,
    login: u.login,
    email: u.email,
  });
};

  const handleLogin = async () => {
  if (!formData.login || !formData.password) return;

  // ВАЖНО: у тебя поле называется "Логин или Email",
  // но бэк принимает email. Значит тестим через email.
  await login({ email: formData.login, password: formData.password });
  const u = await me();

  onComplete({
    name: u.name,
    login: u.login,
    email: u.email,
  });
};

  // 1. Welcome Screen
  if (view === 'welcome') {
    return (
      <div className="flex flex-col h-full p-8 relative overflow-hidden bg-white">
        {/* Decorative Blobs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-aura-blue opacity-20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 -right-20 w-72 h-72 bg-aura-pink opacity-20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="flex-1 flex flex-col items-center justify-center z-10">
          <h1 className="text-6xl font-extrabold tracking-tighter mb-4 text-aura-black">aura</h1>
          <p className="text-center text-gray-500 max-w-xs leading-relaxed mb-12">
            Твой личный тренер эмоционального интеллекта.
          </p>
        </div>
        
        <div className="z-10 w-full mb-8 space-y-3">
          <Button fullWidth onClick={() => setView('login')}>
            Войти
          </Button>
          <Button fullWidth variant="secondary" onClick={() => setView('register')}>
            Регистрация
          </Button>
        </div>
      </div>
    );
  }

  // 2. Registration Screen
  if (view === 'register') {
    return (
      <div className="flex flex-col h-full p-6 relative bg-white">
        <div className="mt-4 mb-4">
           <button onClick={() => setView('welcome')} className="p-2 -ml-2 text-gray-400 hover:text-gray-800">
             <ArrowLeft className="w-6 h-6" />
           </button>
        </div>

        <h1 className="text-3xl font-bold text-aura-black mb-2">Создать аккаунт</h1>
        <p className="text-gray-500 mb-8">Заполните данные для регистрации</p>

        <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar pb-4">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block mb-1">Имя</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Как к вам обращаться?"
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-aura-blue outline-none text-aura-black"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block mb-1">Логин</label>
            <input
              type="text"
              value={formData.login}
              onChange={(e) => handleChange('login', e.target.value)}
              placeholder="Придумайте логин"
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-aura-blue outline-none text-aura-black"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="example@mail.com"
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-aura-blue outline-none text-aura-black"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block mb-1">Пароль</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="••••••••"
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-aura-blue outline-none text-aura-black"
            />
          </div>
        </div>

        <div className="mt-4 mb-8">
          <Button 
            fullWidth 
            onClick={handleRegister}
            disabled={!formData.name || !formData.login || !formData.email || !formData.password}
            className={(!formData.name || !formData.login || !formData.email || !formData.password) ? 'opacity-50 cursor-not-allowed' : ''}
          >
            Создать
          </Button>
        </div>
      </div>
    );
  }

  // 3. Login Screen
  if (view === 'login') {
    return (
      <div className="flex flex-col h-full p-6 relative bg-white">
        <div className="mt-4 mb-4">
           <button onClick={() => setView('welcome')} className="p-2 -ml-2 text-gray-400 hover:text-gray-800">
             <ArrowLeft className="w-6 h-6" />
           </button>
        </div>

        <h1 className="text-3xl font-bold text-aura-black mb-2">С возвращением!</h1>
        <p className="text-gray-500 mb-8">Введите свои данные для входа</p>

        <div className="space-y-4 flex-1">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block mb-1">Логин или Email</label>
            <input
              type="text"
              value={formData.login}
              onChange={(e) => handleChange('login', e.target.value)}
              placeholder="Login / Email"
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-aura-blue outline-none text-aura-black"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase ml-1 block mb-1">Пароль</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="••••••••"
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-aura-blue outline-none text-aura-black"
            />
          </div>
        </div>

        <div className="mt-4 mb-8">
          <Button 
            fullWidth 
            onClick={handleLogin}
            disabled={!formData.login || !formData.password}
            className={(!formData.login || !formData.password) ? 'opacity-50 cursor-not-allowed' : ''}
          >
            Войти
          </Button>
        </div>
      </div>
    );
  }

  return null;
};