import Profile from '../../../Images/Image.jpeg';
import SectionHeading from '../../../components/base/SectionHeading';

const stats = [
  { value: '748', label: 'LeetCode problems solved' },
  { value: '1694', label: 'LeetCode contest rating, top 14.7%' },
  { value: '6', label: 'Certifications' },
  { value: '8.35', label: 'B.Tech CGPA' },
];

const skillGroups = [
  { title: 'Frontend', skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] },
  { title: 'Backend and data', skills: ['Node.js', 'Express.js', 'MongoDB', 'SQL'] },
  { title: 'Languages', skills: ['C', 'C++', 'Java', 'Python'] },
  { title: 'Platforms and tools', skills: ['ServiceNow', 'Git', 'GitHub', 'VS Code'] },
  {
    title: 'Fundamentals',
    skills: ['Data structures and algorithms', 'Object-oriented programming', 'Operating systems', 'Networking'],
  },
];

const workExperience = [
  {
    position: 'Software Engineer Intern',
    company: 'EverUptime Technologies',
    period: 'Feb 2026 – Present',
    description:
      'Built reusable UI components in React.js and JavaScript, integrated existing REST APIs into frontend workflows, and debugged issues across the app.',
  },
  {
    position: 'ServiceNow Trainee',
    company: 'Technical Hub',
    period: 'Jan 2025 – Jan 2026',
    description:
      'Trained on the ServiceNow platform and earned the Certified System Administrator and Certified Application Developer certifications.',
  },
  {
    position: 'Programming Intern',
    company: 'Technical Hub',
    period: 'Aug – Dec 2024',
    description:
      'Built modular Java programs using inheritance, polymorphism, interfaces and exception handling, and mentored 300+ students in C and C++.',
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
    institution: 'Scholars School',
    period: '2019 – 2020',
    details: 'Science, Mathematics and English.',
  },
];

function Timeline({
  title,
  items,
}: {
  title: string;
  items: { heading: string; sub: string; period: string; body: string }[];
}) {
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
    <section id="about" className="border-t hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading file="about.md" title="About" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <img
            src={Profile}
            alt="Ayyappa Reddy Nandipati"
            className="aspect-[4/5] w-full max-w-sm rounded-2xl border hairline object-cover"
            style={{ objectPosition: '45% 30%' }}
          />

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-fg">
              I'm a 2026 B.Tech IT graduate from Aditya University, now a software engineer intern at EverUptime
              Technologies. I work mostly in React and JavaScript, building reusable components and connecting the
              frontend to existing REST APIs.
            </p>
            <p className="mt-6 text-lg leading-8 text-fg-2">
              Alongside web work I spent a year training on ServiceNow at Technical Hub and hold its CSA and CAD
              certifications. I'm looking for a full-stack or frontend role in Hyderabad or remote, and can join
              immediately.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-fg/[0.08] sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-card p-5">
                  <dd className="text-[28px] font-medium leading-none text-fg tabular">{s.value}</dd>
                  <dt className="mt-3 text-[13px] leading-5 text-fg-2">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-24">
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

        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-2">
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
