import { useState } from 'react';
import Button from '../../../components/base/Button';
import SectionHeading from '../../../components/base/SectionHeading';
import universityITIssues from '../../../Images/projects/trackmyissue.png';
import img2048 from '../../../Images/projects/2048.png';
import imgbikekart from '../../../Images/projects/bikekart-banner.webp';
import imgportfolio from '../../../Images/projects/portfolioimage.png';

type Project = {
  id: number;
  title: string;
  status?: string;
  description: string;
  image?: string;
  category: 'Frontend' | 'Full Stack' | 'ServiceNow';
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
};

const filters = ['All', 'Frontend', 'Full Stack', 'ServiceNow'] as const;

const projects: Project[] = [
  {
    id: 1,
    title: 'SmartAttend',
    description:
      'Face recognition attendance system that marks a whole class from one webcam frame by recognising multiple faces at once, with Admin, Faculty and Student dashboards and CSV or Excel reports.',
    category: 'Full Stack',
    technologies: ['React', 'FastAPI', 'OpenCV', 'DeepFace', 'SQLite'],
    liveUrl: '',
    githubUrl: 'https://github.com/ayyappareddynandipati/smartattend',
  },
  {
    id: 2,
    title: 'EaseExam',
    description:
      'Exam seating management system built on the MERN stack for 2,000 students. I built the React frontend and its REST API integration.',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 3,
    title: 'Portfolio website',
    description:
      'This site, with light and dark themes, built with React, TypeScript and Tailwind CSS and deployed on Vercel.',
    image: imgportfolio,
    category: 'Frontend',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://ayyappareddy.vercel.app/',
    githubUrl: '',
  },
  {
    id: 4,
    title: 'Bikekart',
    description: 'Bike showroom site with dynamic sections and a responsive layout.',
    image: imgbikekart,
    category: 'Frontend',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    liveUrl: 'https://bikekart.vercel.app/',
    githubUrl: 'https://github.com/ayyappareddynandipati/BikeKart',
  },
  {
    id: 5,
    title: '2048',
    description: 'The 2048 sliding-tile puzzle, playable in the browser.',
    image: img2048,
    category: 'Frontend',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    liveUrl: 'https://2048-sage-sigma.vercel.app/',
    githubUrl: 'https://github.com/ayyappareddynandipati/2048-game',
  },
  {
    id: 6,
    title: 'Track My Issue',
    description:
      'Campus IT helpdesk built on ServiceNow, covering core ITSM workflows, automation, task boards and a Virtual Agent.',
    image: universityITIssues,
    category: 'ServiceNow',
    technologies: ['ITSM', 'Visual Task Boards', 'Virtual Agent'],
    liveUrl: '',
    githubUrl: 'https://github.com/ayyappareddynandipati/track-my-issue-servicenow',
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border hairline bg-card transition-colors hover:border-fg/[0.16]">
      {project.image && (
        <div className="aspect-[16/10] overflow-hidden border-b hairline bg-raised">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-medium text-fg">{project.title}</h3>
          <span className="font-mono text-xs text-fg-3">{project.status ?? project.category}</span>
        </div>
        <p className="mt-3 text-[15px] leading-6 text-fg-2">{project.description}</p>
        <p className="mt-4 font-mono text-xs leading-5 text-fg-3">{project.technologies.join(' · ')}</p>

        <div className="mt-auto flex items-center gap-4 pt-6 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-accent-ink transition-colors hover:text-fg"
            >
              Live site
              <i className="ri-arrow-right-up-line text-[16px] leading-none" aria-hidden="true"></i>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-fg-2 transition-colors hover:text-fg"
            >
              <i className="ri-github-line text-[16px] leading-none" aria-hidden="true"></i>
              Code
            </a>
          )}
          {!project.liveUrl && !project.githubUrl && <span className="text-fg-3">Code not public</span>}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);
  const textOnly = filtered.filter((p) => !p.image);
  const withImage = filtered.filter((p) => p.image);

  return (
    <section id="projects" className="border-t hairline bg-deep/50 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            file="projects/"
            title="Projects"
            lead="Full-stack apps, frontend builds and a ServiceNow project"
          />

          <div
            role="tablist"
            aria-label="Filter projects"
            className="mb-8 inline-flex w-fit flex-wrap gap-1 rounded-xl border hairline bg-card p-1"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={activeFilter === f}
                onClick={() => setActiveFilter(f)}
                className={`h-8 rounded-lg px-3 text-sm transition-colors cursor-pointer ${
                  activeFilter === f
                    ? 'bg-raised text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                    : 'text-fg-2 hover:text-fg'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {textOnly.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {textOnly.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {withImage.length > 0 && (
          <div className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 ${textOnly.length > 0 ? 'mt-6' : ''}`}>
            {withImage.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        <div className="mt-12">
          <Button variant="secondary" size="md" href="https://github.com/ayyappareddynandipati" external>
            <i className="ri-github-line text-[18px] leading-none text-fg-2" aria-hidden="true"></i>
            More on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}
