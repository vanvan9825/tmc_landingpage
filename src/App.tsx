import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { CmsProvider } from './context/CmsContext';
import { AboutServicesPage } from './pages/AboutServicesPage';
import { AdminPage } from './pages/admin/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { NewsPage } from './pages/NewsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { parseRoute, routeToPath, type RouteMatch } from './router';

export default function App() {
  const [route, setRoute] = useState<RouteMatch>(() =>
    parseRoute(window.location.pathname, window.location.hash.replace('#', '')),
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.hash.replace('#', '')));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((nextRoute: RouteMatch) => {
    const targetUrl = routeToPath(nextRoute);
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setRoute(nextRoute);
    if (!(nextRoute.page === 'about-services' && nextRoute.hash)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderPublicPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about-services':
        return <AboutServicesPage onNavigate={navigate} hash={route.hash} />;
      case 'projects':
        return <ProjectsPage onNavigate={navigate} />;
      case 'project-detail':
        return <ProjectDetailPage slug={route.slug} onNavigate={navigate} />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'news-detail':
        return <NewsDetailPage slug={route.slug} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage preselectedService={route.preselectedService} />;
      case 'admin':
        return null;
    }
  };

  return (
    <CmsProvider>
      {route.page === 'admin' ? (
        <AdminPage activeTab={route.tab ?? 'overview'} onNavigate={navigate} />
      ) : (
        <Layout currentPage={route.page} onNavigate={navigate}>
          {renderPublicPage()}
        </Layout>
      )}
    </CmsProvider>
  );
}
