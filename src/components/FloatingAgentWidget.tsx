import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ArrowRight } from 'lucide-react';
import { RoutePath } from '../types';

interface FloatingAgentWidgetProps {
  onNavigate: (path: RoutePath) => void;
}

interface WidgetMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  action?: { label: string; path: RoutePath };
}

const INITIAL_MESSAGES: WidgetMessage[] = [
  {
    id: 'w-init',
    sender: 'bot',
    text: 'Bonjour ! Je suis l’assistant IA Business Agency. Souhaitez-vous créer un agent IA, un site web haute conversion ou automatiser vos processus ?',
  },
];

const QUICK_PROMPTS = [
  'Créer un agent IA',
  'Refonte de site web',
  'Automatiser mon CRM',
  'Prendre contact',
];

function getWidgetResponse(prompt: string): {
  text: string;
  action?: { label: string; path: RoutePath };
} {
  const lower = prompt.toLowerCase();
  if (lower.includes('agent') || lower.includes('chat')) {
    return {
      text: 'Nos agents conversationnels IA dialoguent avec vos prospects 24/7, qualifient chaque demande et réservent des rendez-vous directement dans votre agenda.',
      action: { label: 'Explorer les Agents IA', path: '/agents-ia' },
    };
  }
  if (lower.includes('site') || lower.includes('web') || lower.includes('refonte')) {
    return {
      text: 'Nous concevons des sites web modernes, rapides et responsives pensés pour convertir vos visiteurs en clients qualifiés, avec intégration IA native.',
      action: { label: 'Découvrir nos Sites Web', path: '/sites-web' },
    };
  }
  if (lower.includes('automat') || lower.includes('crm') || lower.includes('process')) {
    return {
      text: 'Nous connectons l’IA à vos outils (CRM, emails, agendas, facturation) afin d’éliminer les tâches répétitives et gagner plusieurs heures chaque semaine.',
      action: { label: 'Voir l’Automatisation', path: '/automatisation' },
    };
  }
  return {
    text: 'Notre équipe analyse votre projet sous 24h ouvrées. Vous pouvez détailler vos objectifs directement via notre formulaire ou nous écrire à contact@iabusinessagency.com.',
    action: { label: 'Aller sur la page Contact', path: '/contact' },
  };
}

export const FloatingAgentWidget: React.FC<FloatingAgentWidgetProps> = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<WidgetMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: WidgetMessage = {
      id: `wu-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const reply = getWidgetResponse(trimmed);
    const botMsg: WidgetMessage = {
      id: `wb-${Date.now() + 1}`,
      sender: 'bot',
      text: reply.text,
      action: reply.action,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div
          role="dialog"
          aria-label="Assistant IA Business Agency"
          className="mb-3 w-[calc(100vw-2.5rem)] max-w-[380px] h-[520px] max-h-[75vh] rounded-2xl bg-[#111622] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#191d26] border-b border-white/10 flex items-center justify-between">
            <div>
              <p className="font-display text-[14px] font-medium text-[#f1f5f9]">
                IA Business Agency
              </p>
              <p className="text-[12px] text-[#00f0ff]">Assistant conversationnel 24/7</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer l'assistant"
              className="inline-flex h-9 w-9 items-center justify-center rounded text-[#9fa3a8] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'bot' ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-[13.5px] leading-[1.5] ${
                    m.sender === 'bot'
                      ? 'bg-[#191d26] text-[#f1f5f9] border border-white/10 rounded-tl-sm'
                      : 'bg-[#03727d] text-white rounded-tr-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.action && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onNavigate(m.action!.path);
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#00f0ff] hover:underline"
                    >
                      {m.action.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-[#191d26] border-t border-white/10 space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="px-2.5 py-1 rounded bg-[#070b14] border border-white/15 text-[11.5px] text-[#f1f5f9] hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Écrivez votre message..."
                aria-label="Message à l'assistant"
                className="flex-1 min-w-0 h-10 rounded bg-[#070b14] border border-white/15 px-3 text-[13px] text-[#f1f5f9] placeholder:text-[#9fa3a8] focus:border-[#00f0ff] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Envoyer"
                className="inline-flex h-10 w-10 items-center justify-center rounded bg-[#00f0ff] text-[#070b14] hover:bg-[#00c0cc] transition-colors disabled:opacity-40 shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Fermer l'assistant IA" : "Discuter avec l'agent IA"}
        className="hover-lift inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00f0ff] px-5 text-[#070b14] shadow-xl hover:bg-[#00c0cc] font-medium text-[14px]"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <MessageSquare className="h-5 w-5" />
            <span className="hidden sm:inline whitespace-nowrap">Agent IA</span>
          </>
        )}
      </button>
    </div>
  );
};
