import { useState, useEffect } from 'react';
import ThemeToggle from '../base/ThemeToggle';

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary font-mono text-[11px] font-medium text-on-primary">
        &lt;/&gt;
      </span>
      <span className="text-[16px] font-medium text-fg">Ayyappa Reddy</span>
    </span>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        isScrolled || isMenuOpen ? 'bg-bg/90 backdrop-blur-md hairline' : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button type="button" onClick={() => go('home')} className="cursor-pointer" aria-label="Back to top">
          <Logo />
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => go(l.id)}
              className="h-8 rounded-lg px-3 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden h-8 items-center rounded-lg bg-primary px-3 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90 md:inline-flex cursor-pointer"
          >
            Get in touch
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg md:hidden cursor-pointer"
          >
            <i
              className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-[18px] leading-none`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="enter border-t hairline px-4 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => go(l.id)}
              className="flex h-11 w-full items-center rounded-lg px-3 text-left text-[15px] text-fg transition-colors hover:bg-raised cursor-pointer"
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go('contact')}
            className="mt-2 flex h-11 w-full items-center justify-center rounded-[10px] bg-primary text-[15px] font-medium text-on-primary cursor-pointer"
          >
            Get in touch
          </button>
        </div>
      )}
    </header>
  );
}
