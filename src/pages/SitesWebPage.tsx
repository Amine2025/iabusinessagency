import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { RoutePath } from '../types';

interface SitesWebPageProps {
  onNavigate: (path: RoutePath) => void;
}

const OFFERS = [
  {
    name: 'Site Vitrine Conversion',
    target: 'TPE · Indépendants · Cabinets',
    delay: '2 à 3 semaines',
    description:
      'Une présence digitale claire, rapide et structurée pour transformer vos visiteurs en demandes qualifiées.',
    deliverables: [
      'Design sur-mesure responsive mobile & desktop',
      'Architecture orientée conversion et appels à l’action',
      'Optimisation SEO technique et vitesse de chargement',
      'Formulaire de contact qualifiant et suivi analytique',
    ],
  },
  {
    name: 'Plateforme Web + Agent IA intégré',
    target: 'PME · Agences · Services B2B',
    delay: '3 à 4 semaines',
    description:
      'Votre site web haute performance couplé nativement à un agent conversationnel IA pour capter chaque opportunité 24/7.',
    deliverables: [
      'Toutes les prestations du Site Vitrine Conversion',
      'Agent IA entraîné sur vos offres et intégré en natif',
      'Prise de rendez-vous connectée à votre agenda',
      'Synchronisation CRM et notifications temps réel',
    ],
    highlighted: true,
  },
];

const STANDARDS = [
  {
    index: '01',
    title: 'Design clair & crédibilité immédiate',
    text: 'Chaque page met en valeur votre proposition de valeur sans surcharge visuelle, afin d’inspirer confiance dès les premières secondes.',
  },
  {
    index: '02',
    title: 'Vitesse et référencement naturel',
    text: 'Structure sémantique propre, temps de chargement maîtrisés et compatibilité mobile complète pour maximiser votre visibilité Google.',
  },
  {
    index: '03',
    title: 'Évolutif et facile à piloter',
    text: 'Architecture moderne prête à accueillir de nouvelles pages, des automatisations marketing et des outils IA au fil de votre croissance.',
  },
];

export const SitesWebPage: React.FC<SitesWebPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#070b14]">
      {/* Hero */}
      <section className="subpage-hero-gradient py-20 lg:py-28 border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <span className="block text-[13px] text-[#00f0ff] mb-5">
            Création de Sites Web
          </span>
          <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] max-w-[820px] mb-6">
            Des sites web modernes conçus pour{' '}
            <span className="text-[#00f0ff]">convertir</span>
          </h1>
          <p className="text-[16px] leading-[1.65] text-[#9fa3a8] max-w-[660px] mb-10">
            Nous créons des plateformes rapides, responsives et orientées résultats qui transforment votre trafic en clients qualifiés pour les TPE et PME.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="hover-lift inline-flex h-[53px] items-center justify-center rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] px-[26px] text-[14px] font-medium text-black whitespace-nowrap"
            >
              Créer mon site web
            </a>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="hover-lift inline-flex h-[53px] items-center justify-center rounded-[4px] border border-white/25 px-[26px] text-[14px] font-medium text-[#f1f5f9] hover:bg-white/10 whitespace-nowrap"
            >
              Découvrir nos projets
            </a>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="mb-14">
            <span className="block text-[13px] text-[#00f0ff] mb-4">Nos standards</span>
            <h2 className="font-display text-[32px] lg:text-[46px] font-medium leading-[1.15] text-[#f1f5f9]">
              Une fondation technique orientée résultats
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {STANDARDS.map((item) => (
              <div key={item.index} className="border-t border-white/15 pt-6">
                <span className="block text-[13px] text-[#00f0ff] tabular-nums mb-4">
                  {item.index}
                </span>
                <h3 className="font-display text-[20px] font-medium text-[#f1f5f9] mb-3">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#9fa3a8]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="mb-12">
            <span className="block text-[13px] text-[#00f0ff] mb-4">Formats d&apos;accompagnement</span>
            <h2 className="font-display text-[32px] lg:text-[46px] font-medium leading-[1.15] text-[#f1f5f9]">
              Choisissez la formule adaptée à vos objectifs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {OFFERS.map((offer) => (
              <div
                key={offer.name}
                className={`rounded-[16px] p-8 flex flex-col justify-between ${
                  offer.highlighted
                    ? 'bg-[#191d26] border border-[#00f0ff]/45 shadow-2xl'
                    : 'bg-[#191d26] border border-white/10 shadow-xl'
                }`}
              >
                <div>
                  <p className="text-[13px] text-[#00f0ff] mb-3">
                    {offer.target} · Livraison {offer.delay}
                  </p>
                  <h3 className="font-display text-[28px] font-medium text-[#f1f5f9] mb-4">
                    {offer.name}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#9fa3a8] mb-7">
                    {offer.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {offer.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-[15px] text-[#f1f5f9]">
                        <Check className="h-4 w-4 text-[#00f0ff] shrink-0 mt-1" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact');
                    }}
                    className={`hover-lift inline-flex h-[53px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] px-7 text-[14px] font-medium whitespace-nowrap ${
                      offer.highlighted
                        ? 'bg-[#00f0ff] hover:bg-[#00c0cc] text-black'
                        : 'bg-[#03727d] hover:bg-[#358e97] text-white'
                    }`}
                  >
                    Demander un devis sur-mesure
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
