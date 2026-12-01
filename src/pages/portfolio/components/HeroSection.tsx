import Button from '../../../components/base/Button';
import resume from '../../portfolio/components/Ayyappareddynandipati_Resume.pdf';

type Tok = { t: string; c?: 'key' | 'str' | 'num' | 'com' | 'kw' | 'fg' };

const synClass: Record<NonNullable<Tok['c']>, string> = {
  key: 'text-syn-key',
  str: 'text-syn-str',
  num: 'text-syn-num',
  com: 'text-syn-com',
  kw: 'text-syn-kw',
  fg: 'text-fg',
};

const s = (t: string): Tok => ({ t: `'${t}'`, c: 'str' });
const k = (t: string): Tok => ({ t, c: 'key' });
const p = (t: string): Tok => ({ t, c: 'fg' });

/** The profile, written as the code it describes. Every value is a real fact from the page. */
const lines: Tok[][] = [
  [{ t: '// profile', c: 'com' }],
  [{ t: 'export const ', c: 'kw' }, p('developer = {')],
  [p('  '), k('role'), p(': '), s('Full-stack developer'), p(',')],
  [p('  '), k('stack'), p(': [')],
  [p('    '), s('React'), p(', '), s('Node.js'), p(',')],
  [p('    '), s('Express'), p(', '), s('MongoDB'), p(',')],
  [p('  ],')],
  [p('  '), k('servicenow'), p(': ['), s('CSA'), p(', '), s('CAD'), p('],')],
  [p('  '), k('leetcode'), p(': {')],
  [
    p('    '),
    k('solved'),
    p(': '),
    { t: '748', c: 'num' },
    p(', '),
    k('rating'),
    p(': '),
    { t: '1694', c: 'num' },
    p(','),
  ],
  [p('  },')],
  [p('  '), k('degree'), p(': '), s('B.Tech IT, 2026'), p(',')],
  [p('  '), k('openTo'), p(': '), s('Hyderabad or remote'), p(',')],
  [p('  '), k('joining'), p(': '), s('immediate'), p(',')],
  [p('};')],
];

function EditorWindow() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border hairline bg-card shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:shadow-none">
      <div className="flex h-10 items-center justify-between border-b hairline bg-deep px-4">
        <div className="flex items-center gap-2 font-mono text-xs text-fg-2">
          <i className="ri-file-code-line text-[14px] leading-none text-fg-3" aria-hidden="true"></i>
          ayyappa.ts
        </div>
        <span className="flex items-center gap-2 font-mono text-xs text-fg-3">
          <span className="h-1.5 w-1.5 rounded-full bg-positive" aria-hidden="true"></span>
          open to work
        </span>
      </div>
      <pre className="overflow-x-auto py-4 font-mono text-[12px] leading-6 tabular sm:text-sm sm:leading-7">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex pr-6">
              <span className="w-10 shrink-0 select-none pr-4 text-right text-fg-3/60 sm:w-12">{i + 1}</span>
              <span className="whitespace-pre">
                {line.map((tok, j) => (
                  <span key={j} className={tok.c ? synClass[tok.c] : undefined}>
                    {tok.t}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

export default function HeroSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="flex min-h-[100svh] items-center pb-16 pt-28 md:pt-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="enter">
          <p className="mb-6 font-mono text-xs text-fg-3">Full-stack and ServiceNow developer · B.Tech IT 2026</p>
          <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-fg md:text-[64px] md:tracking-[-0.03em]">
            Ayyappa Reddy Nandipati
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-7 text-fg-2 md:text-xl md:leading-8">
            I build React interfaces, Node and Express APIs, and ServiceNow workflows. Most recently a software engineer
            intern at EverUptime Technologies.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button variant="primary" size="lg" onClick={() => scrollTo('projects')}>
              View projects
            </Button>
            <Button variant="secondary" size="lg" href={resume} external>
              <i className="ri-download-line text-[18px] leading-none text-fg-2" aria-hidden="true"></i>
              Resume
            </Button>
          </div>
        </div>

        <div className="enter enter-2">
          <EditorWindow />
        </div>
      </div>
    </section>
  );
}
