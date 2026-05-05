import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingMenu from './components/FloatingMenu';
import ScrollTopButton from './components/ScrollTopButton';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import { pageData, organizationsData } from './data/siteData';
import { lazy, Suspense } from 'react';

// Code-split route components so initial bundle is smaller and pages load on demand
const HomePage = lazy(() => import('./pages/HomePage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'));
const KnowledgePage = lazy(() => import('./pages/KnowledgePage'));
const KnowledgeDetailPage = lazy(() => import('./pages/KnowledgeDetailPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const OrganizationsPage = lazy(() => import('./pages/OrganizationsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const InterestsPage = lazy(() => import('./pages/InterestsPage'));

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileActiveTab, setProfileActiveTab] = useState('info');

  const handleRegisterClick = () => {
    // Прокручиваем к форме или открываем модальное окно
    const hash = '#register';
    navigate(`${location.pathname}${hash}`, { replace: true });
  };

  // Проверяем, находимся ли мы на странице авторизации
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/auth';

  return (
    <div className="awwwards-page">
      <ScrollToTop />
      {!isAuthPage && <Header />}
      <PageTransition>
        <Suspense fallback={<div aria-hidden style={{minHeight:80}} /> }>
          <Routes>
          <Route path="/" element={<HomePage data={pageData} />} />
          <Route
            path="/events"
            element={<EventsPage events={pageData.events} />}
          />
          <Route
            path="/events/:slug"
            element={<EventDetailPage events={pageData.events} />}
          />
          <Route
            path="/knowledge"
            element={<KnowledgePage knowledge={pageData.knowledge} />}
          />
          <Route
            path="/knowledge/:slug"
            element={
              <KnowledgeDetailPage
                knowledge={pageData.knowledge}
                news={pageData.news}
                events={pageData.nominees}
                organizations={organizationsData}
              />
            }
          />
          <Route path="/news" element={<NewsPage news={pageData.news} />} />
          <Route
            path="/news/:slug"
            element={
              <NewsDetailPage
                news={pageData.news}
                knowledge={pageData.knowledge}
                events={pageData.nominees}
                organizations={organizationsData}
              />
            }
          />
          <Route
            path="/search"
            element={
              <SearchPage
                events={pageData.events}
                knowledge={pageData.knowledge}
                news={pageData.news}
              />
            }
          />
          <Route
            path="/organizations"
            element={
              <OrganizationsPage organizations={organizationsData} />
            }
          />
          <Route path="/profile" element={<ProfilePage activeTab={profileActiveTab} setActiveTab={setProfileActiveTab} />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/interests" element={<InterestsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </PageTransition>
      {!isAuthPage && <Footer />}
      {!isAuthPage && <FloatingMenu onRegisterClick={handleRegisterClick} activeTab={profileActiveTab} onTabChange={setProfileActiveTab} />}
      {!isAuthPage && <ScrollTopButton />}
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
