import { useState } from 'react';
import { LandingPage } from '@/app/components/LandingPage';
import { LoginPage } from '@/app/components/LoginPage';
import { RegisterPage } from '@/app/components/RegisterPage';
import { TestPage, TestResults } from '@/app/components/TestPage';
import { ResultsPage } from '@/app/components/ResultsPage';
import { DashboardPage } from '@/app/components/DashboardPage';
import { AdminPanel } from '@/app/components/AdminPanel';
import { authAPI } from '@/app/services/api';
import { isSupabaseConfigured } from '@/lib/supabase';

console.log('App component loaded');

interface User {
  name: string;
  email: string;
  isAdmin?: boolean;
  id?: number;
}

export default function App() {
  console.log('App component rendering');
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'register' | 'test' | 'dashboard' | 'results' | 'admin'>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [testResults, setTestResults] = useState<TestResults | null>(null);

  const handleLogin = async (email: string, password: string) => {
    try {
      const response = await authAPI.login(email, password);
      setUser({ 
        id: response.user.id,
        name: response.user.name, 
        email: response.user.email, 
        isAdmin: response.user.is_admin 
      });
      setCurrentPage('dashboard');
    } catch (error) {
      alert('Login failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  const handleRegister = async (name: string, email: string, password: string) => {
    try {
      const response = await authAPI.register(name, email, password);
      setUser({ 
        id: response.user.id,
        name: response.user.name, 
        email: response.user.email, 
        isAdmin: false 
      });
      setCurrentPage('dashboard');
    } catch (error) {
      alert('Registration failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const handleTestComplete = (results: TestResults) => {
    setTestResults(results);
    setCurrentPage('results');
  };

  const handleViewPreviousResults = (testId: number) => {
    // In a real app, this would fetch the results for the given test ID
    // For now, we'll just show the current results or navigate to results page
    if (testResults) {
      setCurrentPage('results');
    }
  };

  return (
    <div className="min-h-screen">
      {!isSupabaseConfigured && (
        <div className="bg-amber-100 border-b border-amber-200 text-amber-900 px-4 py-3 text-sm">
          Frontend is running without Supabase environment variables. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable login, registration, and test saving.
        </div>
      )}
      {currentPage === 'landing' && (
        <LandingPage
          onStartTest={() => setCurrentPage('test')}
          onLogin={() => setCurrentPage('login')}
          onRegister={() => setCurrentPage('register')}
        />
      )}
      {currentPage === 'login' && (
        <LoginPage
          onLogin={handleLogin}
          onBackToHome={() => setCurrentPage('landing')}
          onGoToRegister={() => setCurrentPage('register')}
        />
      )}
      {currentPage === 'register' && (
        <RegisterPage
          onRegister={handleRegister}
          onBackToHome={() => setCurrentPage('landing')}
          onGoToLogin={() => setCurrentPage('login')}
        />
      )}
      {currentPage === 'test' && (
        <TestPage
          onComplete={handleTestComplete}
          onCancel={() => setCurrentPage(user ? 'dashboard' : 'landing')}
        />
      )}
      {currentPage === 'results' && testResults && (
        <ResultsPage
          results={testResults}
          onRetakeTest={() => setCurrentPage('test')}
          onGoToDashboard={() => setCurrentPage('dashboard')}
          onGoHome={() => setCurrentPage('landing')}
        />
      )}
      {currentPage === 'dashboard' && user && (
        <DashboardPage
          user={user}
          onTakeTest={() => setCurrentPage('test')}
          onViewResults={handleViewPreviousResults}
          onLogout={handleLogout}
          onGoToAdmin={() => setCurrentPage('admin')}
          isAdmin={user.isAdmin}
        />
      )}
      {currentPage === 'admin' && user?.isAdmin && (
        <AdminPanel onBack={() => setCurrentPage('dashboard')} />
      )}
    </div>
  );
}