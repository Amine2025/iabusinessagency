import React from 'react';
import { NAV_ITEMS, RoutePath } from '../types';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer id="footer" className="w-full bg-[#070b14] text-[#f1f5f9] pt-12 pb-10">
      <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
        {/* Top cyan accent bar (matches kkgVZz: 48px x 3px desktop, full width mobile) */}
        <div className="h-[3px] w-full lg:w-12 bg-[#00f0ff] mb-6" aria-hidden="true" />

        {/* Main 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 pb-12 text-center lg:text-left">
          {/* Column 1: Brand & tagline */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-[26px] lg:text-[34px] font-medium leading-[1.2] text-[#f1f5f9] mb-2.5">
              IA Business Agency
            </h3>
            <p className="text-[16px] leading-[1.65] text-[#f1f5f9]/85 max-w-[360px] mx-auto lg:mx-0">
              L&apos;intelligence artificielle au service de votre croissance.
            </p>
          </div>

          {/* Column 2: Solutions links */}
          <div className="lg:col-span-3">
            <p className="text-[13px] leading-[1.4] text-[#00f0ff] tracking-[0.16em] uppercase mb-3">
              Solutions
            </p>
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="inline-block text-[13px] leading-[1.4] text-[#f1f5f9]/85 hover:text-[#00f0ff] tracking-[0.12em] uppercase transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-4">
            <p className="text-[13px] leading-[1.4] text-[#00f0ff] tracking-[0.16em] mb-2.5">
              Échanger avec nous
            </p>
            <a
              href="mailto:contact@iabusinessagency.fr"
              className="inline-block text-[16px] font-bold leading-[1.65] text-[#f1f5f9] hover:text-[#00f0ff] transition-colors break-all"
            >
              contact@iabusinessagency.fr
            </a>
          </div>
        </div>

        {/* Hairline divider (matches DG2Jjr) */}
        <div className="h-[1px] w-full bg-[#f1f5f9]/30 mb-6" aria-hidden="true" />

        {/* Bottom row */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <p className="text-[13px] leading-[1.4] text-[#f1f5f9]/70 max-w-[624px]">
            © 2026 IA Business Agency
            <span className="text-[#00f0ff]/85 mx-2.5" aria-hidden="true">
              -
            </span>
            Agents conversationnels intelligents et sites web haute conversion pour TPE et PME.
          </p>
          <p className="text-[13px] leading-[1.4] text-[#00f0ff] tracking-[0.16em] uppercase whitespace-nowrap shrink-0">
            Agents IA &amp; Web Conversion
          </p>
        </div>
      </div>
    </footer>
  );
};
