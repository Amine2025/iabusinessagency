/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { RoutePath, ROUTE_TITLES } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingAgentWidget } from './components/FloatingAgentWidget';
import { HomePage } from './pages/HomePage';
import { AgentsIaPage } from './pages/AgentsIaPage';
import { SitesWebPage } from './pages/SitesWebPage';
import { AutomatisationPage } from './pages/AutomatisationPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/agents-ia',
  '/sites-web',
  '/automatisation',
  '/portfolio',
  '/contact',
];

function resolvePath(pathname: string): RoutePath {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(normalized as RoutePath)) {
    return normalized as RoutePath;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    resolvePath(window.location.pathname)
  );

  const navigate = useCallback((path: RoutePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(resolvePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderPage = () => {
    switch (currentPath) {
      case '/agents-ia':
        return <AgentsIaPage onNavigate={navigate} />;
      case '/sites-web':
        return <SitesWebPage onNavigate={navigate} />;
      case '/automatisation':
        return <AutomatisationPage onNavigate={navigate} />;
      case '/portfolio':
        return <PortfolioPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070b14] text-[#f1f5f9]">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <FloatingAgentWidget onNavigate={navigate} />
    </div>
  );
}
