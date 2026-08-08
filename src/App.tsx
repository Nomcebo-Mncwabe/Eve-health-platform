import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DemoViewMode } from './types';
import { DemoModeBanner } from './components/DemoModeBanner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { KnowledgeLibraryPage } from './pages/KnowledgeLibraryPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { MythBustersPage } from './pages/MythBustersPage';
import { KnowledgeAssessmentPage } from './pages/KnowledgeAssessmentPage';
import { CommunityPage } from './pages/CommunityPage';
import { CommunityChannelPage } from './pages/CommunityChannelPage';
import { ResearchQuestionnairePage } from './pages/ResearchQuestionnairePage';
import { OrgInsightsPage } from './pages/OrgInsightsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [demoMode, setDemoMode] = useState<DemoViewMode>('USER');

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C1820] font-sans antialiased selection:bg-[#C87D8E]/30 selection:text-[#3B1238]">
        
        {/* Top Hackathon Demo Mode Banner */}
        <DemoModeBanner
          currentMode={demoMode}
          onChangeMode={(mode) => setDemoMode(mode)}
        />

        {/* Primary Application Header */}
        <Navbar
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
          demoMode={demoMode}
          onSelectDemoMode={(mode) => setDemoMode(mode)}
        />

        {/* Main Route Content View Container */}
        <main className="flex-1">
          {demoMode === 'ADMIN' ? (
            <AdminDashboardPage />
          ) : demoMode === 'ORGANISATION' ? (
            <OrgInsightsPage />
          ) : (
            <Routes>
              {/* Public & Landing Pages */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<AuthPage onLoginSuccess={handleLoginSuccess} />} />
              <Route path="/about" element={<AboutPage />} />

              {/* Core Features */}
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/learn" element={<KnowledgeLibraryPage />} />
              <Route path="/article/:id" element={<ArticleDetailPage />} />
              <Route path="/mythbusters" element={<MythBustersPage />} />
              <Route path="/assessment" element={<KnowledgeAssessmentPage />} />

              {/* Community Routes */}
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/community/:channelId" element={<CommunityChannelPage />} />

              {/* Research & Insights */}
              <Route path="/research" element={<ResearchQuestionnairePage />} />
              <Route path="/insights" element={<OrgInsightsPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </main>

        {/* Global Footer */}
        <Footer />

      </div>
    </Router>
  );
}
