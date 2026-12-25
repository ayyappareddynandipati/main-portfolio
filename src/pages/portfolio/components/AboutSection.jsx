import Profile from '../../../assets/images/profile.jpeg';
import SectionHeading from '../../../components/ui/SectionHeading';
import { LEETCODE_URL } from '../../../data/links';
import { skillGroups } from '../../../data/skills';

const stats = [
  { value: '6', label: 'Certifications' },
  { value: '8.35', label: 'B.Tech CGPA' },
  { value: '750+', label: 'LeetCode problems solved', href: LEETCODE_URL },
  { value: '1694', label: 'LeetCode contest rating', href: LEETCODE_URL },
];

const workExperience = [
  {
    position: 'Software Engineer Intern',
    company: 'EverUptime Technologies',
    period: 'Feb 2026 – Present',
    description:
      'Built 9 responsive React.js screens and reusable UI components, built and updated 5 REST APIs in Node.js/Express.js with MongoDB, and resolved 10+ full-stack bugs in an Agile Scrum team.',
  },
  {
    position: 'Programming Intern',
    company: 'Technical Hub',
    period: 'Aug 2024 – Dec 2024',
    description: 'Mentored 300+ students in programming, helping them debug code and solve problems.',
  },
];

const education = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'Aditya University (Aditya Engineering College)',
    period: '2022 – 2026',
    details: 'CGPA 8.35. Coursework in web development, data structures, algorithms and software engineering.',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'NRI Junior College',
    period: '2020 – 2022',
    details: 'Mathematics, Physics and Chemistry.',
  },
  {
    degree: 'Secondary education (Class 10)',
    institution: 'Scholars International School',
    period: '2019 – 2020',
    details: 'Science, Mathematics and English.',
  },
];

function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="mb-6 text-lg font-medium text-fg">{title}</h3>
      <ol className="border-l hairline">
        {items.map((item) => (
          <li key={item.heading + item.period} className="relative pb-8 pl-6 last:pb-0">
            <span
              className="absolute -left-[4px] top-[9px] h-[7px] w-[7px] rounded-full border hairline bg-fg-3"
              aria-hidden="true"
            ></span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h4 className="text-[15px] font-medium text-fg">{item.heading}</h4>
              <span className="font-mono text-xs text-fg-3 tabular">{item.period}</span>
            </div>
            <p className="mt-1 text-sm text-fg-2">{item.sub}</p>
            <p className="mt-3 text-[15px] leading-6 text-fg-2">{item.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="border-t hairline pb-10 pt-6 md:pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="About" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[auto_1fr] lg:items-start lg:gap-14">
          <img
            src={Profile}
            alt="Ayyappa Reddy Nandipati"
            className="mx-auto aspect-[4/5] w-full max-w-[300px] rounded-2xl border hairline object-cover lg:mx-0 lg:mt-2"
            style={{ objectPosition: '45% 30%' }}
          />

          <div className="flex flex-col justify-center">
            <p className="text-pretty text-lg leading-8 text-fg">
              I'm a full-stack developer who builds web apps with React, Node.js, Express.js and MongoDB.
            </p>
            <p className="mt-6 text-pretty text-lg leading-8 text-fg-2">
              As a former Software Engineer Intern at EverUptime Technologies, I built 9 React screens and 5 REST APIs
              for a live product. I can join immediately, anywhere in India or remotely.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-fg/[0.08]">
              {stats.map((s) => (
                <div key={s.label} className="relative bg-card p-5">
                  <dd className="text-[28px] font-medium leading-none text-fg tabular">
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${s.value} ${s.label}`}
                        className="transition-colors after:absolute after:inset-0 hover:text-accent-ink"
                      >
                        {s.value}
                      </a>
                    ) : (
                      s.value
                    )}
                  </dd>
                  <dt className="mt-3 text-[13px] leading-5 text-fg-2">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="mb-6 text-lg font-medium text-fg">Technical skills</h3>
          <dl className="divide-y divide-fg/[0.08] border-y hairline">
            {skillGroups.map((g) => (
              <div key={g.title} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
                <dt className="font-mono text-xs leading-6 text-fg-3">{g.title}</dt>
                <dd className="text-[15px] leading-6 text-fg">{g.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2">
          <Timeline
            title="Experience"
            items={workExperience.map((j) => ({
              heading: j.position,
              sub: j.company,
              period: j.period,
              body: j.description,
            }))}
          />
          <Timeline
            title="Education"
            items={education.map((e) => ({
              heading: e.degree,
              sub: e.institution,
              period: e.period,
              body: e.details,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
