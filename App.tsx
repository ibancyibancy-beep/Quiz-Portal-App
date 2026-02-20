
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import QuizRunner from './pages/QuizRunner';
import Results from './pages/Results';
import Leaderboard from './pages/Leaderboard';
import { User } from './types';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <div className="min-h-screen transition-colors duration-200">
        <Navbar 
          isDarkMode={isDarkMode} 
          toggleDarkMode={toggleDarkMode} 
          user={user} 
        />
        <main className="mx-auto">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login onLogin={setUser} />} />
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/quiz/:id" 
              element={user ? <QuizRunner /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/results" 
              element={user ? <Results /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/leaderboard" 
              element={user ? <Leaderboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/analytics" 
              element={user ? (
                <div className="max-w-4xl mx-auto py-20 text-center">
                  <h1 className="text-4xl font-bold mb-4">Detailed Analytics</h1>
                  <p className="text-gray-500">Analytics charts are currently being processed from your latest quizzes...</p>
                  <div className="mt-8 p-12 bg-gray-100 dark:bg-slate-800 rounded-3xl animate-pulse text-gray-300">
                    Charts Loading...
                  </div>
                </div>
              ) : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
        
        <footer className="py-12 px-4 border-t border-gray-100 dark:border-slate-800 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} QuizWise AI Portal. Built with Gemini 3 Intelligence.
          </p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
