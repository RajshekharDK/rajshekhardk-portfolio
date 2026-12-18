import {motion} from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {PERSONAL_INFO} from '../data/portfolioData';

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

const INITIAL_FORM: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const validate = (values: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({...form});
    setForm(INITIAL_FORM);
  };

  const buildMailtoLink = (data: FormValues) => {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `Hi Rajshekhar,\n\n${data.message}\n\nBest regards,\n${data.name}\n(${data.email})`,
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-violet-400">
          06. Contact
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
          Let&apos;s connect about AI/ML &amp; Data Science roles
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          Open to entry-level AI/ML Engineer, Python Developer, Generative AI, and
          Data Science opportunities. Reach out directly or send a message below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Direct Contact & Social Links Panel */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              {PERSONAL_INFO.shortName}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {PERSONAL_INFO.location}
            </p>

            <div className="mt-7 space-y-5">
              {/* Email row */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">Email</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-slate-100 hover:text-violet-300"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PERSONAL_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone row */}
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">Phone</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="mt-0.5 block font-mono text-sm font-medium text-slate-100 tabular-nums hover:text-violet-300"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(PERSONAL_INFO.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-slate-900/60 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Direct Action Buttons */}
          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email Rajshekhar</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white"
              >
                <Github className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            </div>

            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call {PERSONAL_INFO.phone}</span>
            </a>
          </div>
        </motion.div>

        {/* Validated Contact Form */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          {submittedData ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-300">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Message prepared for Rajshekhar
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                Thank you, <span className="font-medium text-white">{submittedData.name}</span>.
                Your inquiry has been validated. Open your email client below to
                dispatch it directly to{' '}
                <span className="text-violet-300">{PERSONAL_INFO.email}</span>.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoLink(submittedData)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({...form, name: e.target.value});
                      if (errors.name) setErrors({...errors, name: undefined});
                    }}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                      errors.name
                        ? 'border-rose-500/70'
                        : 'border-white/10 focus:border-violet-500/50'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({...form, email: e.target.value});
                      if (errors.email) setErrors({...errors, email: undefined});
                    }}
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                      errors.email
                        ? 'border-rose-500/70'
                        : 'border-white/10 focus:border-violet-500/50'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({...form, subject: e.target.value});
                    if (errors.subject) setErrors({...errors, subject: undefined});
                  }}
                  placeholder="Entry-Level AI/ML Engineer Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                    errors.subject
                      ? 'border-rose-500/70'
                      : 'border-white/10 focus:border-violet-500/50'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({...form, message: e.target.value});
                    if (errors.message) setErrors({...errors, message: undefined});
                  }}
                  placeholder="Share role details, project questions, or interview scheduling..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full resize-y rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 ${
                    errors.message
                      ? 'border-rose-500/70'
                      : 'border-white/10 focus:border-violet-500/50'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:w-auto cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
