import { useState, useEffect } from 'react';
import ThemeToggle from '../ui/ThemeToggle';
import { GITHUB_URL, RESUME_URL } from '../../data/links';

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <img src="/favicon.svg" alt="" width={28} height={28} className="h-7 w-7 shrink-0" />
      <span className="whitespace-nowrap text-[16px] font-medium text-fg">Ayyappa Reddy</span>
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

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        isScrolled || isMenuOpen ? 'bg-bg/90 backdrop-blur-md hairline' : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" onClick={closeMenu} className="inline-flex h-11 items-center" aria-label="Back to top">
          <Logo />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={closeMenu}
              className="inline-flex h-8 items-center rounded-lg px-3 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg"
            >
              {l.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center rounded-lg px-3 text-sm text-fg-2 transition-colors hover:bg-raised hover:text-fg"
          >
            Resume
          </a>
        </div>

        <div className="-mr-1.5 flex items-center lg:mr-0 lg:gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="hidden h-11 w-11 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg sm:inline-flex lg:h-8 lg:w-8"
          >
            <i className="ri-github-line text-[17px] leading-none" aria-hidden="true"></i>
          </a>
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden h-8 items-center whitespace-nowrap rounded-lg bg-primary px-3 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90 lg:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-raised hover:text-fg lg:hidden cursor-pointer"
          >
            <i
              className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-[18px] leading-none`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="enter border-t hairline px-4 pb-4 pt-2 lg:hidden">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={closeMenu}
              className="flex h-11 w-full items-center rounded-lg px-3 text-left text-[15px] text-fg transition-colors hover:bg-raised"
            >
              {l.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex h-11 w-full items-center rounded-lg px-3 text-left text-[15px] text-fg transition-colors hover:bg-raised"
          >
            Resume
          </a>
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 flex h-11 w-full items-center justify-center rounded-[10px] bg-primary text-[15px] font-medium text-on-primary"
          >
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
