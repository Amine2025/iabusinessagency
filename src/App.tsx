/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Download, X } from 'lucide-react';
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
  const [showTarDownload, setShowTarDownload] = useState(true);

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

      {showTarDownload && (
        <div className="fixed bottom-5 left-5 z-40 inline-flex items-center rounded-[6px] bg-[#191d26] border border-[#00f0ff]/40 shadow-xl overflow-hidden">
          <a
            href="/ia-business-agency.tar"
            download="ia-business-agency.tar"
            className="inline-flex h-11 items-center gap-2 px-4 text-[13px] font-medium text-[#f1f5f9] hover:text-[#00f0ff] transition-colors whitespace-nowrap"
          >
            <Download className="h-4 w-4 text-[#00f0ff]" />
            Télécharger le projet (.tar)
          </a>
          <button
            type="button"
            onClick={() => setShowTarDownload(false)}
            aria-label="Masquer le bouton de téléchargement"
            className="inline-flex h-11 w-9 items-center justify-center border-l border-white/10 text-[#9fa3a8] hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
