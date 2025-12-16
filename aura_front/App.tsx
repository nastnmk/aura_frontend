import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { MoodFlow } from './pages/MoodFlow';
import { DiaryFlow } from './pages/DiaryFlow';
import { CalendarPage } from './pages/CalendarPage';
import { TasksPage } from './pages/TasksPage';
import { Profile } from './pages/Profile';
import { SettingsPage } from './pages/SettingsPage';
import { BottomNav } from './components/BottomNav';
import { User, DiaryEntry, Screen } from './types';
import { me, logout as apiLogout } from "./api/auth";
import { getDiaryByDate } from "./api/thoughts";

type AppScreen = Screen | 'tasks';


const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('onboarding');
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loadingDiary, setLoadingDiary] = useState(false);

  useEffect(() => {
  (async () => {
    try {
      const u = await me(); // запрос на бэк

      setUser({
        name: u.name,
        login: u.login,
        email: u.email,
        isOnboarded: true,
      });

      setCurrentScreen("home");
    } catch {
      setUser(null);
      setCurrentScreen("onboarding");
    }
  })();
}, []);

useEffect(() => {
  if (currentScreen === "calendar") {
    loadDiaryForDate(selectedDate);
  }
}, [currentScreen]);

  const handleOnboardingComplete = (userData: Partial<User>) => {
    const newUser: User = { 
      name: userData.name || 'User',
      login: userData.login,
      email: userData.email,
      password: userData.password,
      isOnboarded: true 
    };
    setUser(newUser);
    localStorage.setItem('aura_user', JSON.stringify(newUser));
    setCurrentScreen('home');
  };

  const handleSaveEntry = (partialEntry: Partial<DiaryEntry>) => {
    const newEntry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date(),
      type: partialEntry.type || 'cbt',
      ...partialEntry,
    } as DiaryEntry;

    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem('aura_entries', JSON.stringify(updatedEntries));
  };

  const handleLogout = async () => {
  await apiLogout(); // logout на бэке
  setUser(null);
  setCurrentScreen("onboarding");
};

const loadDiaryForDate = async (date: Date) => {
  setLoadingDiary(true);
  try {
    const ymd = date.toISOString().slice(0, 10); // YYYY-MM-DD
    const data = await getDiaryByDate(ymd);
    setEntries(data);
  } catch (e) {
    console.error(e);
    setEntries([]);
  } finally {
    setLoadingDiary(false);
  }
};

  const getStreak = () => {
    return entries.length; 
  };

  const showBottomNav = user && ['home', 'calendar', 'tasks'].includes(currentScreen);

  return (
    <Layout>
      {currentScreen === 'onboarding' && (
        <Onboarding onComplete={handleOnboardingComplete} />
      )}
      
      {currentScreen === 'home' && user && (
        <Home 
          user={user} 
          onNavigate={(screen) => setCurrentScreen(screen as AppScreen)} 
        />
      )}

      {currentScreen === 'calendar' && (
  <CalendarPage 
    entries={entries}
    selectedDate={selectedDate}
    loading={loadingDiary}
    onSelectDate={(d) => {
      setSelectedDate(d);
      loadDiaryForDate(d);
    }}
    onNewEntry={() => setCurrentScreen('diary-flow')}
    onBack={() => setCurrentScreen('home')}
  />
)}

      {currentScreen === 'tasks' && (
        <TasksPage onBack={() => setCurrentScreen('home')} />
      )}

      {currentScreen === 'profile' && user && (
        <Profile 
          user={user}
          entries={entries}
          onNavigate={(screen) => setCurrentScreen(screen as AppScreen)}
        />
      )}

      {currentScreen === 'settings' && (
        <SettingsPage 
          onBack={() => setCurrentScreen('home')}
          onLogout={handleLogout}
        />
      )}

      {/* OVERLAYS */}
      {currentScreen === 'mood-flow' && (
        <MoodFlow 
          onClose={() => setCurrentScreen('home')}
          onSave={handleSaveEntry}
          streak={getStreak()}
        />
      )}

      {currentScreen === 'diary-flow' && (
        <div className="absolute inset-0 z-50 bg-white">
          <DiaryFlow 
            onClose={() => setCurrentScreen('calendar')}
            onSave={handleSaveEntry}
          />
        </div>
      )}

      {/* Bottom Navigation */}
      {showBottomNav && (
        <BottomNav 
          currentScreen={currentScreen as Screen} 
          onNavigate={(screen) => setCurrentScreen(screen as AppScreen)} 
        />
      )}
    </Layout>
  );
};


export default App;