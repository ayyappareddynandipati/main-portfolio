import { useState } from 'react';
import SectionHeading from '../../../components/ui/SectionHeading';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../../../data/links';

const [EMAIL_USER, EMAIL_DOMAIN] = EMAIL.split('@');
const MAX_MESSAGE = 500;
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const contactInfo = [
  { icon: 'ri-mail-line', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  {
    icon: 'ri-map-pin-line',
    label: 'Location',
    value: 'Hyderabad, Telangana · open to relocation & remote',
    href: 'https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana',
    external: true,
  },
];

const socialLinks = [
  { icon: 'ri-github-line', href: GITHUB_URL, label: 'GitHub' },
  { icon: 'ri-linkedin-line', href: LINKEDIN_URL, label: 'LinkedIn' },
];

const fieldClass =
  'min-h-11 w-full scroll-mt-12 rounded-[10px] border hairline bg-bg px-3 py-2.5 text-[15px] text-fg placeholder:text-fg-3 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20';

const fieldLabels = { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message' };
const fields = Object.keys(fieldLabels);

function FieldError({ field, message }) {
  if (!message) return null;
  return (
    <p id={`${field}-error`} role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
      {message}
    </p>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, sent or error
  const [statusMessage, setStatusMessage] = useState('');
  const [errors, setErrors] = useState({});

  const errorProps = (field) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > MAX_MESSAGE) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const values = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };
    const blank = fields.filter((field) => !values[field]);
    if (blank.length > 0) {
      setErrors(Object.fromEntries(blank.map((f) => [f, `${fieldLabels[f]} cannot be empty or only spaces.`])));
      setStatus('idle');
      setStatusMessage('');
      document.getElementById(blank[0])?.focus();
      return;
    }

    if (!WEB3FORMS_KEY) {
      setStatus('error');
      setStatusMessage(`Form endpoint is not configured yet. Please email ${EMAIL} directly.`);
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          ...values,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message');
      }
      setStatus('sent');
      setStatusMessage('Message sent. Thank you for reaching out!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setStatusMessage(`Could not send message right now. Please email ${EMAIL} directly.`);
    }
  };

  return (
    <section id="contact" className="border-t hairline bg-deep/50 pb-10 pt-6 md:pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div>
            <SectionHeading
              title="Contact"
              lead="Hiring for a full-stack, frontend or ServiceNow role? Email is the fastest way to reach me."
            />

            <ul className="divide-y divide-fg/[0.08] border-y hairline">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-center gap-4 py-4">
                  <i className={`${item.icon} w-5 shrink-0 text-[18px] leading-none text-fg-3`} aria-hidden="true"></i>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-fg-3">{item.label}</p>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="-mb-[11px] -mt-[9px] block py-[11px] [overflow-wrap:anywhere] text-[15px] lg:mb-0 lg:mt-0.5 lg:py-0 text-fg transition-colors hover:text-accent-ink"
                    >
                      {item.value === EMAIL ? (
                        // On very small screens the address wraps before the @
                        <>
                          {EMAIL_USER}
                          <wbr />@{EMAIL_DOMAIN}
                        </>
                      ) : (
                        item.value
                      )}
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <div className="-ml-1 mt-8 flex items-center gap-1 lg:ml-0">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg lg:h-9 lg:w-9"
                >
                  <i className={`${s.icon} text-[18px] leading-none`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          <form id="contact-form" onSubmit={handleSubmit} className="rounded-2xl border hairline bg-card p-6 md:p-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="scroll-mt-4 mb-2 block text-sm text-fg-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  {...errorProps('name')}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className={fieldClass}
                />
                <FieldError field="name" message={errors.name} />
              </div>
              <div>
                <label htmlFor="email" className="scroll-mt-4 mb-2 block text-sm text-fg-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  {...errorProps('email')}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className={fieldClass}
                />
                <FieldError field="email" message={errors.email} />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="scroll-mt-4 mb-2 block text-sm text-fg-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                {...errorProps('subject')}
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Role or project"
                className={fieldClass}
              />
              <FieldError field="subject" message={errors.subject} />
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-baseline justify-between">
                <label htmlFor="message" className="scroll-mt-4 block text-sm text-fg-2">
                  Message
                </label>
                <span className="font-mono text-xs text-fg-3 tabular">
                  {formData.message.length}/{MAX_MESSAGE}
                </span>
              </div>
              <textarea
                id="message"
                {...errorProps('message')}
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                maxLength={MAX_MESSAGE}
                className={`${fieldClass} resize-none`}
              />
              <FieldError field="message" message={errors.message} />
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-[15px] font-medium text-on-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                <i className="ri-send-plane-line text-[16px] leading-none" aria-hidden="true"></i>
                {status === 'submitting' ? 'Sending...' : 'Send message'}
              </button>
              {statusMessage && (
                <p
                  className={`text-sm ${status === 'error' ? 'text-red-600 dark:text-red-400' : 'text-fg-2'}`}
                  role="status"
                >
                  {statusMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
