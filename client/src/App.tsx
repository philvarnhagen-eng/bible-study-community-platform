import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import './App.css';

import { AdminProvider } from './contexts/AdminContext.tsx';
import Navigation from './components/Navigation.tsx';
import HomePage from './pages/HomePage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import RegisterPage from './pages/RegisterPage.tsx';
import DashboardPage from './pages/DashboardPage.tsx';
import BibleReadingPage from './pages/BibleReadingPage.tsx';
import BlogPage from './pages/BlogPage.tsx';
import JournalPage from './pages/JournalPage.tsx';
import CommunityPage from './pages/CommunityPage.tsx';
import PrayerPage from './pages/PrayerPage.tsx';
import BeliefsPage from './pages/BeliefsPage.tsx';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AdminProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Toaster position="top-right" />
            <Navigation />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/bible-reading" element={<BibleReadingPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/prayer" element={<PrayerPage />} />
                <Route path="/beliefs" element={<BeliefsPage />} />
              </Routes>
            </main>
          </div>
        </Router>
      </AdminProvider>
    </QueryClientProvider>
  );
}

export default App;