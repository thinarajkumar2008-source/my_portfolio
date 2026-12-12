import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Github,
  Linkedin,
  Globe,
  Mail,
  User,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const contactEndpoint =
    import.meta.env.VITE_CONTACT_FORM_ENDPOINT ||
    PORTFOLIO_PROFILE.contactFormEndpoint ||
    `${apiBase}/api/contact`;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState.status === 'error' || submitState.status === 'sent') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitState.status === 'submitting') return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        if (result?.errors && typeof result.errors === 'object') {
          setErrors(result.errors as FormErrors);
        }
        throw new Error(
          result?.message ||
            `Unable to store message (HTTP ${response.status}). Please ensure the backend server and database are running.`
        );
      }

      setSubmitState({
        status: 'sent',
        message:
          result.message ||
          'Your message has been received and stored successfully.',
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to send message right now. Please try again.';
      setSubmitState({ status: 'error', message });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0F2238] py-24 sm:py-32"
    >
      <div className="hairline-divider mx-auto mb-20 max-w-6xl opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-3xl">
          <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
            07 // Collaboration
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            LET&apos;S BUILD
            <span className="block text-[#C9A24D]">SOMETHING AMAZING.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            I am always excited to explore new technologies, collaborate on interesting ideas and build meaningful digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Contact Details Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6 glass-panel rounded-3xl p-7 sm:p-9"
          >
            <div className="space-y-6">
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-[#C9A24D]">
                  Contact Details
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C9A24D]/40 bg-[#0F2238] text-[#C9A24D]">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {PORTFOLIO_PROFILE.fullName}
                    </h3>
                    <p className="text-xs text-white/75">
                      {PORTFOLIO_PROFILE.location} • Kongu Engineering College
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#C9A24D]/25 bg-[#0F2238] p-4 transition-all hover:border-[#C9A24D]"
                >
                  <div className="flex items-center gap-3.5">
                    <Github className="h-5 w-5 text-[#C9A24D]" />
                    <div>
                      <p className="font-mono-code text-[10px] uppercase tracking-wider text-white/70">
                        GitHub
                      </p>
                      <p className="text-sm font-medium text-white">
                        {PORTFOLIO_PROFILE.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A24D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#C9A24D]/25 bg-[#0F2238] p-4 transition-all hover:border-[#C9A24D]"
                >
                  <div className="flex items-center gap-3.5">
                    <Linkedin className="h-5 w-5 text-[#C9A24D]" />
                    <div>
                      <p className="font-mono-code text-[10px] uppercase tracking-wider text-white/70">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-white">Connect on LinkedIn</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A24D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#C9A24D]/25 bg-[#0F2238] p-4 transition-all hover:border-[#C9A24D]"
                >
                  <div className="flex items-center gap-3.5">
                    <Globe className="h-5 w-5 text-[#C9A24D]" />
                    <div>
                      <p className="font-mono-code text-[10px] uppercase tracking-wider text-white/70">
                        Portfolio
                      </p>
                      <p className="text-sm font-medium text-white">
                        {PORTFOLIO_PROFILE.portfolioDomain}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A24D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {PORTFOLIO_PROFILE.email && (
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="group flex items-center justify-between rounded-2xl border border-[#C9A24D]/25 bg-[#0F2238] p-4 transition-all hover:border-[#C9A24D]"
                  >
                    <div className="flex items-center gap-3.5">
                      <Mail className="h-5 w-5 text-[#C9A24D]" />
                      <div>
                        <p className="font-mono-code text-[10px] uppercase tracking-wider text-white/70">
                          Email
                        </p>
                        <p className="text-sm font-medium text-white">
                          {PORTFOLIO_PROFILE.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#C9A24D]" />
                  </a>
                )}
              </div>
            </div>

            <div className="border-t border-[#C9A24D]/25 pt-5">
              <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#C9A24D]">
                {PORTFOLIO_PROFILE.tagline}
              </p>
            </div>
          </motion.div>

          {/* Right Contact Form — Steel Navy Form Fields (#17324A) & Metallic Gold Submit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-white"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Alex Mercer"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#0F2238] px-4 py-3 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#C9A24D] ${
                      errors.name ? 'border-rose-400/80' : 'border-[#C9A24D]/30'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-white"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#0F2238] px-4 py-3 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#C9A24D] ${
                      errors.email ? 'border-rose-400/80' : 'border-[#C9A24D]/30'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-white"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration or software opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-[#0F2238] px-4 py-3 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#C9A24D] ${
                    errors.subject ? 'border-rose-400/80' : 'border-[#C9A24D]/30'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-white"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, project goals, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-[#0F2238] px-4 py-3 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#C9A24D] ${
                    errors.message ? 'border-rose-400/80' : 'border-[#C9A24D]/30'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {submitState.status === 'sent' && (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-sm text-emerald-100">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/15 p-4 text-sm text-rose-100">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
                  <span>{submitState.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C9A24D] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#040307] shadow-[0_12px_32px_rgba(4,3,7,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#0F2238] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <span>
                  {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
                {submitState.status === 'submitting' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
