import { useState } from 'react';
import SectionHeading from '../../../components/base/SectionHeading';

const EMAIL = 'ayyappareddynandipati@gmail.com';
const MAX_MESSAGE = 500;

const contactInfo = [
  { icon: 'ri-mail-line', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { icon: 'ri-phone-line', label: 'Phone', value: '+91 76720 53063', href: 'tel:+917672053063', external: false },
  {
    icon: 'ri-whatsapp-line',
    label: 'WhatsApp',
    value: '+91 76720 53063',
    href: 'https://wa.me/917672053063?text=Hi%20Ayyappa%20Reddy%2C%20I%20visited%20your%20portfolio%20and%20wanted%20to%20connect',
    external: true,
  },
  {
    icon: 'ri-map-pin-line',
    label: 'Location',
    value: 'Hyderabad, Telangana · open to remote',
    href: 'https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana',
    external: true,
  },
];

const socialLinks = [
  { icon: 'ri-github-line', href: 'https://github.com/ayyappareddynandipati', label: 'GitHub' },
  { icon: 'ri-linkedin-line', href: 'https://www.linkedin.com/in/ayyappareddynandipati/', label: 'LinkedIn' },
  { icon: 'ri-instagram-line', href: 'https://www.instagram.com/ayyappareddynandipati', label: 'Instagram' },
];

const fieldClass =
  'w-full rounded-[10px] border hairline bg-bg px-3 py-2.5 text-[15px] text-fg placeholder:text-fg-3 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [opened, setOpened] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > MAX_MESSAGE) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // The site has no backend, so the form opens the visitor's email app with the message filled in
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${formData.message}\n\n${formData.name}\n${formData.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="border-t hairline bg-deep/50 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          file="contact.ts"
          title="Contact"
          lead="Hiring for a full-stack, frontend or ServiceNow role? Email is the fastest way to reach me."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div>
            <ul className="divide-y divide-fg/[0.08] border-y hairline">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-center gap-4 py-4">
                  <i className={`${item.icon} w-5 text-[18px] leading-none text-fg-3`} aria-hidden="true"></i>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-fg-3">{item.label}</p>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="mt-0.5 block truncate text-[15px] text-fg transition-colors hover:text-accent-ink"
                    >
                      {item.value}
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg"
                >
                  <i className={`${s.icon} text-[18px] leading-none`} aria-hidden="true"></i>
                </a>
              ))}
            </div>
          </div>

          <form id="contact-form" onSubmit={handleSubmit} className="rounded-2xl border hairline bg-card p-6 md:p-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-fg-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-fg-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block text-sm text-fg-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Role or project"
                className={fieldClass}
              />
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-baseline justify-between">
                <label htmlFor="message" className="block text-sm text-fg-2">
                  Message
                </label>
                <span className="font-mono text-xs text-fg-3 tabular">
                  {formData.message.length}/{MAX_MESSAGE}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                maxLength={MAX_MESSAGE}
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 text-[15px] font-medium text-on-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98] cursor-pointer"
              >
                <i className="ri-send-plane-line text-[16px] leading-none" aria-hidden="true"></i>
                Send message
              </button>
              {opened && (
                <p className="text-sm text-fg-2" role="status">
                  Your email app should open with the message ready to send
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
