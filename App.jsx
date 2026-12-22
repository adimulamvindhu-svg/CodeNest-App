import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import RoadmapPage from './pages/RoadmapPage';
import PracticePage from './pages/PracticePage';
import DashboardPage from './pages/DashboardPage';
import WorkspacePage from './pages/WorkspacePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppLayout() {
  const { pathname } = useLocation();
  const isWorkspace = pathname.startsWith('/learn/');

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:courseId" element={<CourseDetailPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/learn/:courseId/:lessonId" element={<WorkspacePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isWorkspace && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ProgressProvider>
  );
}
