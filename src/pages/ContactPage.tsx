import React, { useState } from 'react';
import { Mail, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { RoutePath } from '../types';

interface ContactPageProps {
  onNavigate: (path: RoutePath) => void;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  service: 'Agent Conversationnel IA',
  message: '',
};

const SERVICE_OPTIONS = [
  'Agent Conversationnel IA',
  'Création de Site Web',
  'Automatisation de processus',
  'Solution complète (Site + Agent IA + Automatisation)',
];

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Veuillez indiquer votre nom.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Veuillez indiquer votre adresse email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Décrivez brièvement votre projet (10 caractères minimum).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({ ...form });
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="w-full bg-[#070b14]">
      <section className="subpage-hero-gradient py-16 lg:py-24 border-b border-white/[0.06]">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <span className="block text-[13px] text-[#00f0ff] mb-5">Contact</span>
          <h1 className="font-display text-[38px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.1] tracking-[-0.01em] text-[#f1f5f9] max-w-[820px] mb-6">
            Parlons de votre projet{' '}
            <span className="text-[#00f0ff]">IA &amp; Web</span>
          </h1>
          <p className="text-[16px] leading-[1.65] text-[#9fa3a8] max-w-[640px]">
            Expliquez-nous vos objectifs : notre équipe vous répond sous 24 heures ouvrées avec une proposition concrète et adaptée à votre activité.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1224px] px-4 sm:px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-[16px] bg-[#191d26] p-7 space-y-6">
                <div>
                  <p className="text-[13px] text-[#00f0ff] tracking-[0.14em] uppercase mb-2">
                    Échanger avec nous
                  </p>
                  <a
                    href="mailto:contact@iabusinessagency.com"
                    className="inline-flex items-center gap-2.5 text-[16px] text-[#f1f5f9] hover:text-[#00f0ff] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[#00f0ff] shrink-0" />
                    contact@iabusinessagency.com
                  </a>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-[13px] text-[#00f0ff] tracking-[0.14em] uppercase mb-2">
                    Délai de réponse
                  </p>
                  <p className="inline-flex items-center gap-2.5 text-[15px] text-[#f1f5f9]">
                    <Clock className="h-4 w-4 text-[#00f0ff] shrink-0" />
                    Sous 24 h ouvrées
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  <p className="text-[13px] text-[#00f0ff] tracking-[0.14em] uppercase mb-3">
                    Ce qui se passe ensuite
                  </p>
                  <ol className="space-y-2.5 text-[14px] text-[#9fa3a8]">
                    <li>
                      <span className="text-[#00f0ff] tabular-nums mr-2">01.</span>
                      Analyse de votre demande et de votre site actuel
                    </li>
                    <li>
                      <span className="text-[#00f0ff] tabular-nums mr-2">02.</span>
                      Échange de 20 min pour cadrer vos priorités
                    </li>
                    <li>
                      <span className="text-[#00f0ff] tabular-nums mr-2">03.</span>
                      Feuille de route claire, délais et devis transparent
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-[16px] bg-[#191d26] p-6 sm:p-8 lg:p-10 shadow-xl">
                {submitted ? (
                  <div className="py-6 space-y-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#14424d] text-[#00f0ff]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-display text-[28px] font-medium text-[#f1f5f9] mb-2">
                        Demande bien reçue
                      </h2>
                      <p className="text-[15px] leading-[1.65] text-[#9fa3a8]">
                        Merci <span className="text-[#f1f5f9]">{submitted.name}</span>. Votre demande concernant{' '}
                        <span className="text-[#00f0ff]">{submitted.service}</span> a bien été enregistrée. Nous vous recontacterons à{' '}
                        <span className="text-[#f1f5f9]">{submitted.email}</span> sous 24 heures ouvrées.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="h-12 px-6 rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] text-[14px] font-medium text-black"
                      >
                        Envoyer une autre demande
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/')}
                        className="inline-flex items-center gap-2 h-12 px-5 rounded-[4px] border border-white/20 text-[14px] text-[#f1f5f9] hover:bg-white/10"
                      >
                        Retour à l&apos;accueil
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-medium text-[#f1f5f9] mb-2"
                        >
                          Nom complet *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Camille Laurent"
                          className="w-full h-12 rounded-[4px] bg-[#070b14] border border-white/15 px-4 text-[15px] text-[#f1f5f9] placeholder:text-[#9fa3a8]/70 focus:border-[#00f0ff] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-[12.5px] text-rose-400">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-medium text-[#f1f5f9] mb-2"
                        >
                          Email professionnel *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="camille@entreprise.fr"
                          className="w-full h-12 rounded-[4px] bg-[#070b14] border border-white/15 px-4 text-[15px] text-[#f1f5f9] placeholder:text-[#9fa3a8]/70 focus:border-[#00f0ff] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-[12.5px] text-rose-400">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-[13px] font-medium text-[#f1f5f9] mb-2"
                        >
                          Entreprise
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Nom de votre TPE / PME"
                          className="w-full h-12 rounded-[4px] bg-[#070b14] border border-white/15 px-4 text-[15px] text-[#f1f5f9] placeholder:text-[#9fa3a8]/70 focus:border-[#00f0ff] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-[13px] font-medium text-[#f1f5f9] mb-2"
                        >
                          Solution souhaitée
                        </label>
                        <select
                          id="contact-service"
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full h-12 rounded-[4px] bg-[#070b14] border border-white/15 px-4 text-[15px] text-[#f1f5f9] focus:border-[#00f0ff] focus:outline-none"
                        >
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#070b14] text-[#f1f5f9]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-medium text-[#f1f5f9] mb-2"
                      >
                        Votre besoin *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Décrivez votre activité, vos objectifs (qualification prospects, refonte de site, automatisation) et vos délais..."
                        className="w-full rounded-[4px] bg-[#070b14] border border-white/15 p-4 text-[15px] text-[#f1f5f9] placeholder:text-[#9fa3a8]/70 focus:border-[#00f0ff] focus:outline-none resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-[12.5px] text-rose-400">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="hover-lift inline-flex h-[53px] w-full sm:w-auto min-w-[220px] items-center justify-center rounded-[4px] bg-[#00f0ff] hover:bg-[#00c0cc] px-7 text-[14px] font-medium text-black shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
                      >
                        Envoyer ma demande
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
