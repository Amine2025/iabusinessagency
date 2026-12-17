import React, { useRef } from 'react';
import { RoutePath } from '../types';
import { AgentDemoSimulator } from '../components/AgentDemoSimulator';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const UsersIcon = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-14 h-14 text-[#33f3ff]"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="12" fill="#14424d" />
    <g
      transform="translate(12 12)"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </g>
  </svg>
);

const MonitorIcon = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-14 h-14 text-[#33f3ff]"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="12" fill="#14424d" />
    <g
      transform="translate(12 12)"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </g>
  </svg>
);

const ZapIcon = () => (
  <svg
    viewBox="0 0 48 48"
    className="w-14 h-14 text-[#33f3ff]"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="12" fill="#14424d" />
    <g
      transform="translate(12 12)"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </g>
  </svg>
);

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const demoInputRef = useRef<HTMLInputElement>(null);

  const handleTestAgentClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (demoInputRef.current) {
      demoInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        demoInputRef.current?.focus();
      }, 260);
    }
  };

  return (
    <div className="w-full">
      {/* SECTION 1: HERO (#hero) — linear-gradient(180deg, #070b14, #01c2d0) */}
      <section
        id="hero"
        className="hero-gradient w-full min-h-[580px] lg:min-h-[596px] flex items-center py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1224px] w-full px-4 sm:px-6 text-center animate-fade-rise">
          <span className="block text-[13px] leading-[1.4] text-[#00f0ff] mb-6 lg:mb-10">
            IA Business Agency
          </span>

          <h1 className="font-display text-[40px] sm:text-[54px] lg:text-[72px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] max-w-[878px] mx-auto">
            Donnez une{' '}
            <span className="text-[#00f0ff] font-bold">intelligence</span> à votre
            entreprise
          </h1>

          <div className="mt-12 lg:mt-[96px] flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/agents-ia"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/agents-ia');
              }}
              className="hover-lift inline-flex h-[53px] min-w-[219px] items-center justify-center rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] px-[26px] text-[14px] font-medium leading-[1.2] text-black shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
            >
              Créer mon agent IA
            </a>
            <a
              href="/sites-web"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/sites-web');
              }}
              className="hover-lift inline-flex h-[53px] min-w-[219px] items-center justify-center rounded-[4px] bg-[#03727d] hover:bg-[#358e97] px-[26px] text-[14px] font-medium leading-[1.2] text-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
            >
              Créer mon site web
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: SOLUTIONS (#solutions) — #070b14 */}
      <section id="solutions" className="w-full bg-[#070b14] py-20 lg:py-[88px]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="text-center lg:text-left mb-12 lg:mb-14">
            <span className="block text-[13px] leading-[1.4] text-[#00f0ff] mb-4 lg:mb-6">
              Nos domaines d&apos;expertise
            </span>
            <h2 className="font-display text-[34px] lg:text-[52px] font-medium leading-[1.15] text-[#f1f5f9] mb-4 lg:mb-6">
              Solutions IA &amp; Web
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#9fa3a8] max-w-[780px] mx-auto lg:mx-0">
              Découvrez nos trois piliers pour transformer votre présence en ligne et optimiser vos opérations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: Agents Conversationnels IA */}
            <article className="hover-lift rounded-[16px] bg-[#191d26] shadow-xl p-6 lg:p-7 min-h-[400px] lg:min-h-[462px] flex flex-col justify-between text-center lg:text-left">
              <div>
                <div className="flex justify-center lg:justify-start mb-4">
                  <UsersIcon />
                </div>
                <h3 className="font-display text-[26px] lg:text-[34px] font-medium leading-[1.2] text-[#f1f5f9] mb-6 lg:min-h-[122px]">
                  Agents Conversationnels IA
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#f1f5f9]">
                  Des assistants capables de dialoguer, qualifier les prospects et orienter vers la bonne action, disponibles 24/7.
                </p>
              </div>
              <div className="mt-8 flex justify-center">
                <a
                  href="/agents-ia"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/agents-ia');
                  }}
                  className="hover-lift inline-flex h-[53px] w-full sm:w-auto min-w-[244px] items-center justify-center rounded-[4px] bg-[#191d26] border border-[#f1f5f9] px-[26px] text-[14px] font-medium text-[#f1f5f9] hover:bg-[#474a51] hover:border-[#474a51] hover:text-white whitespace-nowrap"
                >
                  Découvrir les agents IA
                </a>
              </div>
            </article>

            {/* Card 2: Création de Sites Web */}
            <article className="hover-lift rounded-[16px] bg-[#191d26] shadow-xl p-6 lg:p-7 min-h-[400px] lg:min-h-[462px] flex flex-col justify-between text-center lg:text-left">
              <div>
                <div className="flex justify-center lg:justify-start mb-4">
                  <MonitorIcon />
                </div>
                <h3 className="font-display text-[26px] lg:text-[34px] font-medium leading-[1.2] text-[#f1f5f9] mb-6 lg:min-h-[122px]">
                  Création de Sites Web
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#f1f5f9]">
                  Des plateformes modernes, rapides et responsives, conçues pour convertir vos visiteurs en clients qualifiés.
                </p>
              </div>
              <div className="mt-8 flex justify-center">
                <a
                  href="/sites-web"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/sites-web');
                  }}
                  className="hover-lift inline-flex h-[53px] w-full sm:w-auto min-w-[181px] items-center justify-center rounded-[4px] bg-[#191d26] border border-[#f1f5f9] px-[26px] text-[14px] font-medium text-[#f1f5f9] hover:bg-[#474a51] hover:border-[#474a51] hover:text-white whitespace-nowrap"
                >
                  Créer mon site
                </a>
              </div>
            </article>

            {/* Card 3: Automatisation */}
            <article className="hover-lift rounded-[16px] bg-[#191d26] shadow-xl p-6 lg:p-7 min-h-[400px] lg:min-h-[462px] flex flex-col justify-between text-center lg:text-left">
              <div>
                <div className="flex justify-center lg:justify-start mb-4">
                  <ZapIcon />
                </div>
                <h3 className="font-display text-[26px] lg:text-[34px] font-medium leading-[1.2] text-[#f1f5f9] mb-6 lg:min-h-[122px]">
                  Automatisation
                </h3>
                <p className="text-[16px] leading-[1.65] text-[#f1f5f9]">
                  Connectez l&apos;IA à vos processus métiers pour réduire les tâches répétitives et améliorer l&apos;efficacité opérationnelle.
                </p>
              </div>
              <div className="mt-8 flex justify-center">
                <a
                  href="/automatisation"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/automatisation');
                  }}
                  className="hover-lift inline-flex h-[53px] w-full sm:w-auto min-w-[252px] items-center justify-center rounded-[4px] bg-[#191d26] border border-[#f1f5f9] px-[26px] text-[14px] font-medium text-[#f1f5f9] hover:bg-[#474a51] hover:border-[#474a51] hover:text-white whitespace-nowrap"
                >
                  Automatiser mon activité
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: DEMO (#demo) — Voyez l'IA en action */}
      <section id="demo" className="w-full bg-[#070b14] py-20 lg:py-[104px]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <h2 className="font-display text-[40px] sm:text-[54px] lg:text-[72px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] mb-6 lg:mb-8">
                Voyez l&apos;IA en action
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#9fa3a8] mb-10 lg:mb-14 max-w-[508px] mx-auto lg:mx-0">
                Explorez une conversation simulée entre un prospect et notre agent IA. Découvrez comment il capte l&apos;intérêt et qualifie les demandes en temps réel.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={handleTestAgentClick}
                  className="hover-lift inline-flex h-[53px] min-w-[181px] items-center justify-center rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] px-[26px] text-[14px] font-medium text-black shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
                >
                  Tester l&apos;agent
                </button>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover-lift inline-flex h-[53px] items-center justify-center rounded-[4px] border border-white/25 px-5 text-[14px] font-medium text-[#f1f5f9] hover:bg-white/10 whitespace-nowrap"
                >
                  Demander une démo dédiée
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AgentDemoSimulator
                inputRef={demoInputRef}
                onContactClick={() => onNavigate('/contact')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TRANSFORMATION (#transformation) — #0066ff with #070b14 text */}
      <section
        id="transformation"
        className="w-full bg-[#0066ff] min-h-[420px] lg:min-h-[476px] flex items-center py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[760px] px-4 sm:px-6 text-center">
          <span className="block text-[13px] leading-[1.4] font-medium text-[#070b14] mb-6 lg:mb-8">
            Impact mesurable
          </span>
          <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-medium leading-[1.15] text-[#070b14] mb-6 lg:mb-8">
            L&apos;IA : Votre avantage concurrentiel
          </h2>
          <p className="text-[15px] lg:text-[16px] leading-[1.6] text-[#070b14]/90 max-w-[660px] mx-auto">
            Passez des réponses manuelles et prospects oubliés à un support IA 24/7. Automatisez la qualification, la prise de rendez-vous et la disponibilité continue.
          </p>
        </div>
      </section>

      {/* SECTION 5: PROCESS (#process) — #070b14 */}
      <section id="process" className="w-full bg-[#070b14] py-20 lg:py-[96px]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="text-center lg:text-left mb-14 lg:mb-20">
            <span className="block text-[13px] leading-[1.4] text-[#00f0ff] mb-4 lg:mb-6">
              Notre approche
            </span>
            <h2 className="font-display text-[34px] lg:text-[52px] font-medium leading-[1.15] text-[#f1f5f9]">
              Un processus clair, des résultats concrets
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8 text-center lg:text-left">
            <div>
              <span className="block text-[13px] leading-[1.4] text-[#00f0ff] tabular-nums mb-5 lg:mb-7">
                01
              </span>
              <h4 className="font-display text-[18px] font-medium leading-[1.3] text-[#f1f5f9] mb-4 lg:mb-6">
                Discussion
              </h4>
              <p className="text-[14px] leading-[1.6] text-[#9fa3a8]">
                Expliquez vos besoins à notre équipe ou à notre agent IA. Nous analyserons ensemble vos objectifs pour une solution sur-mesure.
              </p>
            </div>

            <div>
              <span className="block text-[13px] leading-[1.4] text-[#00f0ff] tabular-nums mb-5 lg:mb-7">
                02
              </span>
              <h4 className="font-display text-[18px] font-medium leading-[1.3] text-[#f1f5f9] mb-4 lg:mb-6">
                Conception
              </h4>
              <p className="text-[14px] leading-[1.6] text-[#9fa3a8]">
                Nous développons votre agent IA ou votre site web, intégrant les fonctionnalités définies et l&apos;esthétique futuriste de votre marque.
              </p>
            </div>

            <div>
              <span className="block text-[13px] leading-[1.4] text-[#00f0ff] tabular-nums mb-5 lg:mb-7">
                03
              </span>
              <h4 className="font-display text-[18px] font-medium leading-[1.3] text-[#f1f5f9] mb-4 lg:mb-6">
                Lancement
              </h4>
              <p className="text-[14px] leading-[1.6] text-[#9fa3a8]">
                Votre solution est mise en ligne, optimisée et prête à fonctionner. Nous assurons un suivi pour garantir votre succès continu.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
