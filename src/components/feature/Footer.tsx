import { Logo } from './Header';

const socialLinks = [
  { icon: 'ri-github-line', href: 'https://github.com/ayyappareddynandipati', label: 'GitHub' },
  { icon: 'ri-linkedin-line', href: 'https://www.linkedin.com/in/ayyappareddynandipati/', label: 'LinkedIn' },
  { icon: 'ri-mail-line', href: 'mailto:ayyappareddynandipati@gmail.com', label: 'Email' },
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
        <div className="flex items-center gap-1">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto:') ? undefined : '_blank'}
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
    </footer>
  );
}
