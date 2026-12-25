import { Logo } from './Header';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../../data/links';

const socialLinks = [
  { icon: 'ri-github-line', href: GITHUB_URL, label: 'GitHub' },
  { icon: 'ri-linkedin-line', href: LINKEDIN_URL, label: 'LinkedIn' },
  { icon: 'ri-mail-line', href: `mailto:${EMAIL}`, label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t hairline bg-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="font-mono text-xs text-fg-3">© {year} Ayyappa Reddy Nandipati</p>
        </div>
        <div className="-ml-1 flex items-center gap-1 lg:ml-0">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto:') ? undefined : '_blank'}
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
    </footer>
  );
}
