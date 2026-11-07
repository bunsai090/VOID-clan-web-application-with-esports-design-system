import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './components/admin/AdminLayout';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { PublicLayout } from './components/layout/PublicLayout';
import { ThemedToaster } from './components/layout/ThemedToaster';
import { Analytics } from '@vercel/analytics/react';
import { AuthProvider } from './contexts/AuthContext';
import { ClanDataProvider } from './contexts/ClanDataContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { About } from './pages/About';
import { Achievements } from './pages/Achievements';
import { Gallery } from './pages/Gallery';
import { History } from './pages/History';
import { Home } from './pages/Home';
import { Leadership } from './pages/Leadership';
import { Members } from './pages/Members';
import { NotFound } from './pages/NotFound';
import { PlayerProfile } from './pages/PlayerProfile';
import { Recruitment } from './pages/Recruitment';
import { Squads } from './pages/Squads';
import { AdminAchievements } from './pages/admin/AdminAchievements';
import { AdminApplications } from './pages/admin/AdminApplications';
import { AdminGallery } from './pages/admin/AdminGallery';
import { AdminHistory } from './pages/admin/AdminHistory';
import { AdminLeadership } from './pages/admin/AdminLeadership';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminMembers } from './pages/admin/AdminMembers';
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminSquads } from './pages/admin/AdminSquads';

interface AppProps {
  defaultTheme?: 'dark' | 'light';
}

export function App({ defaultTheme = 'dark' }: AppProps) {
  return (
    <ThemeProvider defaultTheme={defaultTheme}>
      <ClanDataProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<Navigate to="/" replace />} />
                <Route path="/leadership" element={<Leadership />} />
                <Route path="/members" element={<Members />} />
                <Route path="/members/:memberId" element={<PlayerProfile />} />
                <Route path="/squads" element={<Squads />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/history" element={<History />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/recruitment" element={<Recruitment />} />
                <Route path="*" element={<NotFound />} />
              </Route>
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                <ProtectedRoute>
                    <AdminLayout />
                  </ProtectedRoute>
                }>
                
                <Route index element={<AdminOverview />} />
                <Route path="members" element={<AdminMembers />} />
                <Route path="leadership" element={<AdminLeadership />} />
                <Route path="squads" element={<AdminSquads />} />
                <Route path="achievements" element={<AdminAchievements />} />
                <Route path="history" element={<AdminHistory />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="applications" element={<AdminApplications />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Routes>
          </BrowserRouter>
          <ThemedToaster />
          <Analytics />
        </AuthProvider>
      </ClanDataProvider>
    </ThemeProvider>);

}