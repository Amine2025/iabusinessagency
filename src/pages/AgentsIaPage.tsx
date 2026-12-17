import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { RoutePath } from '../types';
import { AgentDemoSimulator } from '../components/AgentDemoSimulator';

interface AgentsIaPageProps {
  onNavigate: (path: RoutePath) => void;
}

const CAPABILITIES = [
  {
    index: '01',
    title: 'Accueil & Réponse instantanée 24/7',
    description:
      'Vos visiteurs reçoivent une réponse précise en moins de 5 secondes, même la nuit, le week-end ou lors de vos pics d’activité.',
    points: [
      'Formé sur vos offres, tarifs et FAQ métier',
      'Ton naturel aligné avec votre image de marque',
      'Multilingue natif (français, anglais et plus)',
    ],
  },
  {
    index: '02',
    title: 'Qualification structurée des prospects',
    description:
      'L’agent pose les bonnes questions au bon moment pour identifier le besoin, le budget estimé et le niveau d’urgence.',
    points: [
      'Collecte nom, email, téléphone et contexte projet',
      'Filtrage automatique des demandes hors cible',
      'Transmission instantanée d’une fiche résumée',
    ],
  },
  {
    index: '03',
    title: 'Prise de rendez-vous & CRM',
    description:
      'Connectez votre assistant à votre agenda et à votre CRM pour convertir les conversations en appels qualifiés sans effort manuel.',
    points: [
      'Synchronisation Google Calendar, Outlook et Calendly',
      'Envoi automatique vers HubSpot, Pipedrive ou Notion',
      'Notifications temps réel par email ou Slack',
    ],
  },
];

export const AgentsIaPage: React.FC<AgentsIaPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#070b14]">
      {/* Hero */}
      <section className="subpage-hero-gradient py-20 lg:py-28 border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <span className="block text-[13px] text-[#00f0ff] mb-5">
            Agents Conversationnels IA
          </span>
          <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] max-w-[820px] mb-6">
            Des assistants intelligents qui convertissent vos visiteurs{' '}
            <span className="text-[#00f0ff]">24/7</span>
          </h1>
          <p className="text-[16px] leading-[1.65] text-[#9fa3a8] max-w-[660px] mb-10">
            Nous concevons et déployons des agents IA sur-mesure capables de dialoguer avec vos prospects, qualifier leurs demandes et planifier vos rendez-vous commerciaux en continu.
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
              Créer mon agent IA
            </a>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="hover-lift inline-flex h-[53px] items-center justify-center rounded-[4px] border border-white/25 px-[26px] text-[14px] font-medium text-[#f1f5f9] hover:bg-white/10 whitespace-nowrap"
            >
              Voir nos réalisations
            </a>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="mb-14">
            <span className="block text-[13px] text-[#00f0ff] mb-4">Fonctionnalités clés</span>
            <h2 className="font-display text-[32px] lg:text-[46px] font-medium leading-[1.15] text-[#f1f5f9]">
              Conçu pour la performance commerciale
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className="rounded-[16px] bg-[#191d26] p-7 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <span className="block text-[13px] text-[#00f0ff] tabular-nums mb-4">
                    {cap.index}
                  </span>
                  <h3 className="font-display text-[22px] font-medium leading-[1.25] text-[#f1f5f9] mb-4">
                    {cap.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#9fa3a8] mb-6">
                    {cap.description}
                  </p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-white/10">
                  {cap.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[14px] text-[#f1f5f9]">
                      <Check className="h-4 w-4 text-[#00f0ff] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Playground */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="block text-[13px] text-[#00f0ff] mb-4">Démonstration directe</span>
              <h2 className="font-display text-[32px] lg:text-[44px] font-medium leading-[1.15] text-[#f1f5f9] mb-5">
                Testez le parcours de qualification
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#9fa3a8] mb-8">
                Changez de secteur ou saisissez vos propres questions pour observer la fluidité des réponses et la capture structurée du besoin.
              </p>
              <dl className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div>
                  <dt className="text-[13px] text-[#9fa3a8] mb-1">Temps de réponse moyen</dt>
                  <dd className="font-display text-[28px] font-medium text-[#00f0ff] tabular-nums">
                    &lt; 3 s
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[#9fa3a8] mb-1">Disponibilité continue</dt>
                  <dd className="font-display text-[28px] font-medium text-[#f1f5f9] tabular-nums">
                    24/7
                  </dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-7">
              <AgentDemoSimulator onContactClick={() => onNavigate('/contact')} />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-[#0066ff] py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 text-center">
          <h2 className="font-display text-[32px] lg:text-[46px] font-medium leading-[1.15] text-[#070b14] mb-5">
            Déployez votre agent IA en moins de deux semaines
          </h2>
          <p className="text-[16px] text-[#070b14]/90 mb-8 max-w-[600px] mx-auto">
            Échangeons sur votre activité pour définir les scénarios de conversation les plus rentables pour votre équipe.
          </p>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="hover-lift inline-flex h-[53px] items-center justify-center gap-2 rounded-[4px] bg-[#070b14] hover:bg-[#191d26] px-7 text-[14px] font-medium text-[#f1f5f9] whitespace-nowrap"
          >
            Planifier un échange
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
