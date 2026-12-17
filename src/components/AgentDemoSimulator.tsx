import React, { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, Calendar, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'prospect' | 'agent';
  text: string;
  time: string;
}

interface Scenario {
  id: string;
  label: string;
  sector: string;
  qualification: {
    need: string;
    volume: string;
    action: string;
  };
  messages: ChatMessage[];
  quickReplies: string[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'pme',
    label: 'Services B2B',
    sector: 'Cabinet & PME',
    qualification: {
      need: 'Agent IA + Site vitrine',
      volume: '45 prospects / mois',
      action: 'RDV découverte jeudi 10h30',
    },
    messages: [
      {
        id: 'p1',
        sender: 'prospect',
        text: 'Bonjour, nous perdons des demandes le soir et le week-end sur notre site. Comment fonctionne votre agent IA ?',
        time: '19:42',
      },
      {
        id: 'a1',
        sender: 'agent',
        text: 'Bonjour ! Notre agent accueille vos visiteurs 24/7, répond aux questions sur vos offres et qualifie chaque projet en moins de 60 secondes. Quel est votre secteur d’activité ?',
        time: '19:42',
      },
      {
        id: 'p2',
        sender: 'prospect',
        text: 'Nous sommes un cabinet d’expertise comptable avec environ 45 demandes entrantes par mois.',
        time: '19:43',
      },
      {
        id: 'a2',
        sender: 'agent',
        text: 'Parfait. L’agent peut identifier le statut juridique, le volume de pièces et réserver directement un appel de 20 min dans votre agenda. Souhaitez-vous bloquer un créneau de démo jeudi à 10h30 ?',
        time: '19:43',
      },
    ],
    quickReplies: [
      'Oui, réserver jeudi à 10h30',
      'Quel est le délai de mise en ligne ?',
      'Peut-il se connecter à mon CRM ?',
    ],
  },
  {
    id: 'immo',
    label: 'Immobilier',
    sector: 'Agence Immobilière',
    qualification: {
      need: 'Qualification acheteurs 24/7',
      volume: '120 demandes / mois',
      action: 'Visite pré-qualifiée transmise',
    },
    messages: [
      {
        id: 'i1',
        sender: 'prospect',
        text: 'Bonsoir, l’appartement T3 quartier Chartrons est-il toujours disponible pour une visite ?',
        time: '21:14',
      },
      {
        id: 'ia1',
        sender: 'agent',
        text: 'Bonsoir ! Oui, ce T3 lumineux de 68 m² est toujours disponible. Avez-vous déjà validé votre financement et cherchez-vous pour un achat principal ou un investissement ?',
        time: '21:14',
      },
      {
        id: 'i2',
        sender: 'prospect',
        text: 'Résidence principale, accord de principe bancaire obtenu à 340 000 €.',
        time: '21:15',
      },
      {
        id: 'ia2',
        sender: 'agent',
        text: 'Votre dossier correspond parfaitement. Je peux vous proposer une visite samedi à 11h00 avec notre conseiller dédié. Est-ce que ce créneau vous convient ?',
        time: '21:15',
      },
    ],
    quickReplies: [
      'Confirmer samedi 11h00',
      'Quelles sont les charges mensuelles ?',
      'Voir d’autres biens similaires',
    ],
  },
  {
    id: 'ecom',
    label: 'E-commerce',
    sector: 'Boutique en ligne',
    qualification: {
      need: 'Conseiller vente & SAV',
      volume: '300+ conversations / mois',
      action: 'Panier guidé + suivi commande',
    },
    messages: [
      {
        id: 'e1',
        sender: 'prospect',
        text: 'Bonjour, j’hésite entre le pack Pro et le pack Essentiel pour mon équipe de 8 personnes.',
        time: '14:08',
      },
      {
        id: 'ea1',
        sender: 'agent',
        text: 'Bonjour ! Pour 8 utilisateurs, le pack Pro inclut la synchronisation multi-postes et le support prioritaire, ce qui réduit le coût par siège de 22 %. Souhaitez-vous un devis instantané ?',
        time: '14:08',
      },
      {
        id: 'e2',
        sender: 'prospect',
        text: 'Oui, avec livraison en France métropolitaine sous 48h si possible.',
        time: '14:09',
      },
      {
        id: 'ea2',
        sender: 'agent',
        text: 'C’est tout à fait possible : le stock est disponible pour une expédition aujourd’hui. Je vous prépare le lien de commande sécurisé et le récapitulatif par email.',
        time: '14:09',
      },
    ],
    quickReplies: [
      'Recevoir le devis par email',
      'Quels modes de paiement acceptez-vous ?',
      'Parler à un conseiller',
    ],
  },
];

function buildSmartReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('délai') || lower.includes('temps') || lower.includes('combien de jours')) {
    return 'En moyenne, nous déployons votre agent IA personnalisé en 7 à 10 jours ouvrés, incluant l’entraînement sur vos offres, les tests et l’intégration sur votre site.';
  }
  if (lower.includes('crm') || lower.includes('agenda') || lower.includes('hubspot') || lower.includes('calendly')) {
    return 'Oui, nos agents se connectent nativement à HubSpot, Pipedrive, Notion, Google Calendar, Calendly et via webhooks Make/n8n pour synchroniser chaque prospect automatiquement.';
  }
  if (lower.includes('prix') || lower.includes('tarif') || lower.includes('coût') || lower.includes('budget')) {
    return 'Nos solutions sont conçues sur-mesure pour les TPE et PME, avec un déploiement initial clair et un accompagnement évolutif. Indiquez votre besoin via la page Contact pour recevoir une estimation sous 24h.';
  }
  if (lower.includes('réserver') || lower.includes('confirmer') || lower.includes('jeudi') || lower.includes('samedi') || lower.includes('rdv')) {
    return 'Créneau pré-réservé ! Le récapitulatif et le lien visio viennent d’être préparés pour l’équipe. Vous pouvez finaliser votre demande en un clic sur notre page Contact.';
  }
  if (lower.includes('devis') || lower.includes('email')) {
    return 'Parfait, j’ai structuré votre récapitulatif complet. Transmettez vos coordonnées sur la page Contact et notre équipe vous envoie votre proposition chiffrée aujourd’hui.';
  }
  return 'Merci pour votre précision ! J’ai bien enregistré votre besoin pour qualifier votre projet. Notre équipe peut vous présenter une démonstration adaptée à votre activité dès cette semaine.';
}

interface AgentDemoSimulatorProps {
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onContactClick?: () => void;
  compact?: boolean;
}

export const AgentDemoSimulator: React.FC<AgentDemoSimulatorProps> = ({
  inputRef,
  onContactClick,
  compact = false,
}) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = SCENARIOS[scenarioIdx];
  const [messages, setMessages] = useState<ChatMessage[]>(scenario.messages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(SCENARIOS[scenarioIdx].messages);
    setIsTyping(false);
  }, [scenarioIdx]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'prospect',
      text: trimmed,
      time: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    window.setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: `a-${Date.now() + 1}`,
        sender: 'agent',
        text: buildSmartReply(trimmed),
        time: timeStr,
      };
      setMessages((prev) => [...prev, replyMsg]);
      setIsTyping(false);
    }, 550);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleReset = () => {
    setMessages(scenario.messages);
    setInputValue('');
    setIsTyping(false);
  };

  return (
    <div
      className={`w-full rounded-2xl bg-[#111622] border border-white/10 shadow-2xl overflow-hidden flex flex-col ${
        compact ? 'h-[520px]' : 'h-[560px] lg:h-[600px]'
      }`}
    >
      {/* Top Bar of Simulator */}
      <div className="px-5 py-4 bg-[#191d26] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-[15px] font-medium text-[#f1f5f9]">
            Assistant IA — {scenario.sector}
          </p>
          <p className="text-[12px] text-[#9fa3a8]">
            Simulation interactive · Qualification en temps réel
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-[12px] text-[#9fa3a8] hover:text-[#00f0ff] transition-colors whitespace-nowrap shrink-0"
          title="Réinitialiser la conversation"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Réinitialiser
        </button>
      </div>

      {/* Scenario Switcher Tabs */}
      <div className="px-4 py-2.5 bg-[#0d121d] border-b border-white/[0.07] flex items-center gap-1.5 overflow-x-auto">
        {SCENARIOS.map((item, idx) => {
          const active = idx === scenarioIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              className={`px-3 py-1.5 rounded text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#00f0ff] text-[#070b14]'
                  : 'bg-[#191d26] text-[#9fa3a8] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Qualification Strip */}
      <div className="px-5 py-2.5 bg-[#0a0f1a] border-b border-white/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-2 text-[12px]">
        <div className="truncate">
          <span className="text-[#9fa3a8]">Besoin : </span>
          <span className="text-[#f1f5f9] font-medium">{scenario.qualification.need}</span>
        </div>
        <div className="truncate">
          <span className="text-[#9fa3a8]">Volume : </span>
          <span className="text-[#00f0ff] font-medium tabular-nums">{scenario.qualification.volume}</span>
        </div>
        <div className="truncate flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#00f0ff] shrink-0" />
          <span className="text-[#f1f5f9] truncate">{scenario.qualification.action}</span>
        </div>
      </div>

      {/* Conversation Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5 scroll-smooth"
        aria-live="polite"
      >
        {messages.map((msg) => {
          const isAgent = msg.sender === 'agent';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isAgent ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-[14px] leading-[1.55] ${
                  isAgent
                    ? 'bg-[#191d26] text-[#f1f5f9] border border-white/[0.08] rounded-tl-sm'
                    : 'bg-[#03727d] text-white rounded-tr-sm'
                }`}
              >
                {msg.text}
              </div>
              <span className="mt-1 text-[11px] text-[#9fa3a8] tabular-nums">
                {isAgent ? 'Agent IA' : 'Prospect'} · {msg.time}
              </span>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex flex-col items-start">
            <div className="rounded-xl rounded-tl-sm bg-[#191d26] border border-white/[0.08] px-4 py-3 text-[13px] text-[#00f0ff]">
              L&apos;agent analyse votre demande...
            </div>
          </div>
        )}
      </div>

      {/* Quick Replies + Input */}
      <div className="p-4 bg-[#191d26] border-t border-white/10 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {scenario.quickReplies.map((reply) => (
            <button
              key={reply}
              type="button"
              onClick={() => sendMessage(reply)}
              disabled={isTyping}
              className="text-left text-[12px] px-2.5 py-1.5 rounded bg-[#070b14] border border-white/15 text-[#f1f5f9] hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors disabled:opacity-50"
            >
              {reply}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Posez une question à l'agent IA..."
            aria-label="Message à l'agent IA"
            className="flex-1 min-w-0 h-11 rounded bg-[#070b14] border border-white/15 px-3.5 text-[14px] text-[#f1f5f9] placeholder:text-[#9fa3a8] focus:border-[#00f0ff] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Envoyer le message"
            className="inline-flex h-11 px-4 items-center justify-center gap-1.5 rounded bg-[#00f0ff] text-[#070b14] text-[13px] font-medium hover:bg-[#00c0cc] transition-colors disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Envoyer</span>
          </button>
        </form>

        {onContactClick && (
          <div className="flex items-center justify-between pt-1 text-[12px] text-[#9fa3a8]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#00f0ff]" />
              Déploiement clé en main sur votre site
            </span>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-1 text-[#00f0ff] hover:underline whitespace-nowrap shrink-0"
            >
              Demander le vôtre
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
