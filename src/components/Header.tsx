import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, RoutePath } from '../types';

interface HeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export const BrandLogo: React.FC = () => (
  <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="8" fill="#14424d" />
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="7.25"
        stroke="#00f0ff"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M11 24.5V11.5H13.6V24.5H11Z"
        fill="#00f0ff"
      />
      <path
        d="M16.4 24.5L20.9 11.5H23.7L28.2 24.5H25.4L24.4 21.3H20.1L19.1 24.5H16.4ZM20.8 19H23.7L22.25 14.2L20.8 19Z"
        fill="#f1f5f9"
      />
    </svg>
    <span className="font-display text-[17px] md:text-[19px] font-semibold tracking-tight text-white">
      IA Business <span className="text-[#00f0ff]">Agency</span>
    </span>
  </span>
);

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070b14]/95 backdrop-blur-md border-b border-white/[0.06]">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-4 md:px-6 py-4 md:py-[26px]">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center focus-visible:rounded"
          aria-label="IA Business Agency — Accueil"
        >
          <BrandLogo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-8 xl:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[14px] font-normal leading-[1.4] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-white font-medium'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#00f0ff] transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded text-white hover:bg-white/10 transition-colors"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Full-screen mobile dropdown aligned right (matches source layout) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 z-50 bg-[#070b14] border-t border-white/10 px-6 py-10 flex flex-col justify-between overflow-y-auto">
          <nav aria-label="Navigation mobile">
            <ul className="flex flex-col items-end gap-7">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`font-display text-2xl font-medium transition-colors ${
                        isActive ? 'text-[#00f0ff]' : 'text-white hover:text-[#00f0ff]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="pt-8 border-t border-white/10 text-right">
            <p className="text-[13px] text-[#00f0ff] tracking-[0.14em] uppercase mb-2">
              Échanger avec nous
            </p>
            <a
              href="mailto:contact@iabusinessagency.com"
              className="text-base text-[#f1f5f9] hover:text-[#00f0ff] transition-colors"
            >
              contact@iabusinessagency.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
