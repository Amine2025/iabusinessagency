import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { RoutePath } from '../types';

interface PortfolioPageProps {
  onNavigate: (path: RoutePath) => void;
}

type Category = 'Tous' | 'Agents IA' | 'Sites Web' | 'Automatisation';

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: Exclude<Category, 'Tous'>;
  metric: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kestrel-immo',
    title: 'Agent de qualification acquéreurs 24/7',
    client: 'Agence Immobilière Atlantique',
    category: 'Agents IA',
    metric: '+68 % de visites qualifiées en 90 jours',
    summary:
      'Qualification automatique des demandes entrantes soir et week-end avec pré-validation du budget et réservation directe de visites.',
    challenge:
      'Plus de 40 % des demandes de visites arrivaient après 19h00 et restaient sans réponse jusqu’au lendemain, entraînant une forte déperdition.',
    solution:
      'Déploiement d’un agent IA connecté au catalogue de biens et aux agendas des conseillers pour qualifier financement, critères et créneaux.',
    results: [
      '+68 % de visites qualifiées planifiées sur 90 jours',
      'Temps de première réponse ramené de 11 h à moins de 6 secondes',
      '9 heures gagnées par conseiller chaque semaine',
    ],
  },
  {
    id: 'valmont-conseil',
    title: 'Site vitrine haute conversion & prise de RDV',
    client: 'Cabinet Valmont Expertise',
    category: 'Sites Web',
    metric: '×2,4 de demandes de devis en 4 mois',
    summary:
      'Refonte complète de l’identité web avec parcours d’orientation par profil d’entreprise et intégration d’un assistant IA.',
    challenge:
      'Un site vieillissant peu lisible sur mobile et un formulaire générique qui ne filtrait pas les dossiers prioritaires.',
    solution:
      'Création d’une plateforme rapide au design sobre et structuré, couplée à un parcours de qualification guidé et agenda intégré.',
    results: [
      'Multiplication par 2,4 du volume de demandes qualifiées en 4 mois',
      'Temps de chargement mobile inférieur à 1,2 seconde',
      'Taux de complétion du parcours contact porté à 64 %',
    ],
  },
  {
    id: 'solaris-energie',
    title: 'Pipeline commercial automatisé CRM & Devis',
    client: 'Solaris Habitat & Énergie',
    category: 'Automatisation',
    metric: '-14 h/semaine de traitement administratif',
    summary:
      'Connexion complète entre formulaires web, enrichissement IA, HubSpot et génération automatique de pré-études PDF.',
    challenge:
      'Les conseillers recopiaient manuellement chaque dossier dans trois outils différents avant d’envoyer une estimation.',
    solution:
      'Orchestration automatisée de bout en bout avec vérification des données, scoring prospect et génération documentaire instantanée.',
    results: [
      '14 heures économisées par semaine sur les tâches administratives',
      'Zéro prospect oublié grâce aux relances automatiques J+2 et J+5',
      'Délai d’envoi de devis divisé par 4',
    ],
  },
  {
    id: 'atelier-lumiere',
    title: 'Conseiller IA e-commerce & suivi commandes',
    client: 'Maison Lumière Design',
    category: 'Agents IA',
    metric: '74 % des demandes SAV résolues sans intervention humaine',
    summary:
      'Assistant conversationnel guidant le choix des luminaires et répondant automatiquement aux questions de livraison et retours.',
    challenge:
      'Une petite équipe submergée par les questions répétitives sur les dimensions, stocks et délais de livraison.',
    solution:
      'Intégration d’un agent IA relié au catalogue produit et aux statuts de commande, avec transfert fluide vers un humain si nécessaire.',
    results: [
      '74 % des tickets traités en autonomie complète',
      '+19 % de taux de conversion sur les sessions accompagnées',
      'Satisfaction client maintenue à 4,8 / 5',
    ],
  },
  {
    id: 'nordic-logistique',
    title: 'Portail B2B & calculateur de devis instantané',
    client: 'Nordic Fret Solutions',
    category: 'Sites Web',
    metric: '+52 % de prospects B2B qualifiés',
    summary:
      'Site corporate moderne intégrant un module interactif d’estimation de transport et routage vers l’équipe commerciale.',
    challenge:
      'Les entreprises clientes quittaient le site faute de pouvoir estimer rapidement la faisabilité de leurs expéditions.',
    solution:
      'Développement d’un site vitrine performant accompagné d’un estimateur clair et d’une transmission structurée au CRM.',
    results: [
      '+52 % de demandes commerciales qualifiées en 6 mois',
      'Diminution de 38 % des appels entrants non qualifiés',
      'Positionnement en première page Google sur 12 requêtes métier',
    ],
  },
  {
    id: 'forma-pro',
    title: 'Automatisation inscriptions & relances formation',
    client: 'Institut FormaPro',
    category: 'Automatisation',
    metric: '+31 % de dossiers finalisés',
    summary:
      'Suivi automatisé des candidats, collecte de pièces justificatives et envoi des conventions de formation.',
    challenge:
      'De nombreux dossiers restaient incomplets faute de relances régulières avant les dates limites de session.',
    solution:
      'Mise en place de séquences intelligentes par email et SMS avec vérification automatique des pièces reçues.',
    results: [
      '+31 % de taux de finalisation des dossiers d’inscription',
      '10 heures hebdomadaires libérées pour l’équipe pédagogique',
      'Suivi en temps réel dans un tableau centralisé',
    ],
  },
];

const CATEGORIES: Category[] = ['Tous', 'Agents IA', 'Sites Web', 'Automatisation'];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<Category>('Tous');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const visibleCases =
    filter === 'Tous'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <div className="w-full bg-[#070b14]">
      {/* Hero */}
      <section className="subpage-hero-gradient py-20 lg:py-28 border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <span className="block text-[13px] text-[#00f0ff] mb-5">Réalisations</span>
          <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] max-w-[820px] mb-6">
            Des déploiements concrets aux{' '}
            <span className="text-[#00f0ff]">résultats mesurables</span>
          </h1>
          <p className="text-[16px] leading-[1.65] text-[#9fa3a8] max-w-[660px]">
            Découvrez comment nos agents IA, sites web haute conversion et automatisations accélèrent la croissance des TPE et PME.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-lg bg-[#191d26]">
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded text-[13px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#00f0ff] text-[#070b14]'
                        : 'text-[#f1f5f9]/80 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="text-[13px] text-[#9fa3a8] tabular-nums">
              {visibleCases.length} projet{visibleCases.length > 1 ? 's' : ''} affiché
              {visibleCases.length > 1 ? 's' : ''}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCases.map((study) => (
              <article
                key={study.id}
                className="hover-lift rounded-[16px] bg-[#191d26] p-7 flex flex-col justify-between shadow-xl border border-white/[0.06]"
              >
                <div>
                  <p className="text-[12.5px] text-[#9fa3a8] mb-3">
                    <span className="text-[#00f0ff]">{study.category}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{study.client}</span>
                  </p>
                  <h2 className="font-display text-[22px] font-medium leading-[1.25] text-[#f1f5f9] mb-4">
                    {study.title}
                  </h2>
                  <p className="text-[14.5px] leading-[1.6] text-[#9fa3a8] mb-6">
                    {study.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="font-display text-[15px] font-medium text-[#00f0ff] tabular-nums mb-4">
                    {study.metric}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCase(study)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#f1f5f9] hover:text-[#00f0ff] transition-colors"
                  >
                    Lire l&apos;étude de cas
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="w-full max-w-[640px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111622] border border-white/15 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[13px] text-[#00f0ff] mb-2">
                  {selectedCase.category} · {selectedCase.client}
                </p>
                <h3
                  id="case-modal-title"
                  className="font-display text-[26px] font-medium leading-[1.2] text-[#f1f5f9]"
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Fermer"
                className="inline-flex h-10 w-10 items-center justify-center rounded bg-white/5 text-[#f1f5f9] hover:bg-white/15 shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 text-[15px] leading-[1.65]">
              <div>
                <h4 className="font-display text-[15px] font-medium text-[#f1f5f9] mb-1.5">
                  Enjeu initial
                </h4>
                <p className="text-[#9fa3a8]">{selectedCase.challenge}</p>
              </div>
              <div>
                <h4 className="font-display text-[15px] font-medium text-[#f1f5f9] mb-1.5">
                  Solution déployée
                </h4>
                <p className="text-[#9fa3a8]">{selectedCase.solution}</p>
              </div>
              <div className="rounded-xl bg-[#191d26] p-5">
                <h4 className="font-display text-[15px] font-medium text-[#00f0ff] mb-3">
                  Résultats constatés
                </h4>
                <ul className="space-y-2 text-[#f1f5f9] text-[14.5px] tabular-nums">
                  {selectedCase.results.map((r) => (
                    <li key={r}>— {r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="h-11 px-5 rounded-[4px] border border-white/20 text-[14px] text-[#f1f5f9] hover:bg-white/10"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCase(null);
                  onNavigate('/contact');
                }}
                className="h-11 px-6 rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] text-[14px] font-medium text-black"
              >
                Discuter d&apos;un projet similaire
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
