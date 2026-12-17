import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { RoutePath } from '../types';

interface AutomatisationPageProps {
  onNavigate: (path: RoutePath) => void;
}

interface WorkflowPreset {
  id: string;
  label: string;
  title: string;
  savedHours: string;
  steps: { step: string; tool: string; detail: string }[];
}

const WORKFLOWS: WorkflowPreset[] = [
  {
    id: 'leads',
    label: 'Traitement des prospects',
    title: 'Capture, qualification et relance commerciale automatique',
    savedHours: '12 h / semaine économisées',
    steps: [
      {
        step: '01',
        tool: 'Formulaire ou Agent IA',
        detail: 'Un prospect soumet sa demande sur votre site web ou via l’agent conversationnel.',
      },
      {
        step: '02',
        tool: 'Analyse & Enrichissement IA',
        detail: 'Extraction automatique du besoin, du secteur et du degré d’urgence en quelques secondes.',
      },
      {
        step: '03',
        tool: 'Mise à jour CRM',
        detail: 'Création de la fiche contact, attribution au bon commercial et historique complet.',
      },
      {
        step: '04',
        tool: 'Email personnalisé & Agenda',
        detail: 'Envoi immédiat d’un récapitulatif et d’un lien de rendez-vous adapté au profil.',
      },
    ],
  },
  {
    id: 'admin',
    label: 'Administration & Devis',
    title: 'Génération de devis, suivi facturation et classement documentaire',
    savedHours: '9 h / semaine économisées',
    steps: [
      {
        step: '01',
        tool: 'Validation commerciale',
        detail: 'Un simple changement de statut dans votre CRM déclenche le flux.',
      },
      {
        step: '02',
        tool: 'Génération documentaire',
        detail: 'Création automatique du devis ou contrat PDF avec les bonnes données client.',
      },
      {
        step: '03',
        tool: 'Envoi & Signature',
        detail: 'Transmission sécurisée au client et rappel courtois automatique si non signé sous 72 h.',
      },
      {
        step: '04',
        tool: 'Archivage & Comptabilité',
        detail: 'Classement dans Google Drive / Notion et notification à votre équipe administrative.',
      },
    ],
  },
  {
    id: 'support',
    label: 'Support Client',
    title: 'Tri intelligent des emails et réponses assistées par IA',
    savedHours: '15 h / semaine économisées',
    steps: [
      {
        step: '01',
        tool: 'Boîte de réception',
        detail: 'Réception d’un email client ou d’un ticket support sur votre canal habituel.',
      },
      {
        step: '02',
        tool: 'Classification IA',
        detail: 'Détection du sujet (facture, suivi, question technique) et niveau de priorité.',
      },
      {
        step: '03',
        tool: 'Brouillon ou Réponse directe',
        detail: 'Réponse immédiate aux demandes récurrentes ou préparation d’un brouillon validable en un clic.',
      },
      {
        step: '04',
        tool: 'Tableau de suivi',
        detail: 'Journalisation des motifs fréquents pour améliorer en continu votre service client.',
      },
    ],
  },
];

export const AutomatisationPage: React.FC<AutomatisationPageProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<string>(WORKFLOWS[0].id);
  const current = WORKFLOWS.find((w) => w.id === selectedId) ?? WORKFLOWS[0];

  return (
    <div className="w-full bg-[#070b14]">
      {/* Hero */}
      <section className="subpage-hero-gradient py-20 lg:py-28 border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <span className="block text-[13px] text-[#00f0ff] mb-5">Automatisation IA</span>
          <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] max-w-[820px] mb-6">
            Connectez l&apos;IA à vos{' '}
            <span className="text-[#00f0ff]">processus métiers</span>
          </h1>
          <p className="text-[16px] leading-[1.65] text-[#9fa3a8] max-w-[660px] mb-10">
            Réduisez les tâches répétitives, éliminez les erreurs de saisie et libérez du temps pour vos équipes grâce à des flux automatisés fiables et sur-mesure.
          </p>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="hover-lift inline-flex h-[53px] items-center justify-center rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] px-[26px] text-[14px] font-medium text-black whitespace-nowrap"
          >
            Automatiser mon activité
          </a>
        </div>
      </section>

      {/* Interactive Workflow Explorer */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="mb-10">
            <span className="block text-[13px] text-[#00f0ff] mb-4">Cas d&apos;usage concrets</span>
            <h2 className="font-display text-[32px] lg:text-[46px] font-medium leading-[1.15] text-[#f1f5f9] mb-6">
              Explorez nos scénarios d&apos;automatisation
            </h2>

            <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-lg bg-[#191d26]">
              {WORKFLOWS.map((wf) => {
                const active = wf.id === current.id;
                return (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => setSelectedId(wf.id)}
                    className={`px-4 py-2.5 rounded text-[13px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#00f0ff] text-[#070b14]'
                        : 'text-[#f1f5f9]/80 hover:text-white'
                    }`}
                  >
                    {wf.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[16px] bg-[#191d26] p-6 sm:p-8 lg:p-10 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10 mb-8">
              <div>
                <h3 className="font-display text-[24px] lg:text-[28px] font-medium text-[#f1f5f9]">
                  {current.title}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 text-[14px] font-medium text-[#00f0ff] tabular-nums whitespace-nowrap shrink-0">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {current.savedHours}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {current.steps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl bg-[#070b14] border border-white/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="block text-[13px] text-[#00f0ff] tabular-nums mb-3">
                      {s.step}
                    </span>
                    <h4 className="font-display text-[17px] font-medium text-[#f1f5f9] mb-2.5">
                      {s.tool}
                    </h4>
                    <p className="text-[14px] leading-[1.6] text-[#9fa3a8]">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Band */}
      <section className="bg-[#0066ff] py-16 lg:py-20">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6 text-center">
          <span className="block text-[13px] font-medium text-[#070b14] mb-4">
            Audit offert de vos flux
          </span>
          <h2 className="font-display text-[32px] lg:text-[46px] font-medium leading-[1.15] text-[#070b14] mb-5">
            Identifions vos gains de temps rapides
          </h2>
          <p className="text-[16px] text-[#070b14]/90 mb-8 max-w-[600px] mx-auto">
            En 30 minutes, nous cartographions vos tâches chronophages et vous présentons un plan d&apos;automatisation pragmatique et rentable.
          </p>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="hover-lift inline-flex h-[53px] items-center justify-center gap-2 rounded-[4px] bg-[#070b14] hover:bg-[#191d26] px-7 text-[14px] font-medium text-[#f1f5f9] whitespace-nowrap"
          >
            Demander mon audit
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
};
