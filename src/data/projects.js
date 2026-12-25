import universityITIssues from '../assets/images/projects/trackmyissue.webp';
import imgClassGlance from '../assets/images/projects/classglance.webp';
import imgExamGrid from '../assets/images/projects/examgrid.webp';
import imgInvoiceChecker from '../assets/images/projects/invoicechecker.webp';

// category must be 'Full Stack' or 'ServiceNow', so the filter buttons work.
// Optional: image, status, demoNote, teamNote and myPart.
export const projects = [
  {
    id: 1,
    title: 'ClassGlance',
    demoNote: '1-click live demo · no sign-up',
    image: imgClassGlance,
    description:
      'Marks attendance for a whole class from one photo. It has separate pages for admin, faculty and students.',
    category: 'Full Stack',
    technologies: ['React', 'Python', 'OpenCV', 'SQL', 'JWT'],
    liveUrl: 'https://classglance.vercel.app/',
    githubUrl: 'https://github.com/ayyappareddynandipati/classglance',
  },
  {
    id: 2,
    title: 'ExamGrid',
    demoNote: '1-click live demo · no sign-up',
    image: imgExamGrid,
    description: 'Plans exam seats, assigns invigilators and shows live room status on exam day.',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    liveUrl: 'https://examgrid-brown.vercel.app/',
    githubUrl: 'https://github.com/ayyappareddynandipati/examgrid',
  },
  {
    id: 3,
    title: 'Invoice Checker',
    image: imgInvoiceChecker,
    description: 'AI reads the invoice. Then fixed rules check the GST, totals, vendor and duplicates.',
    category: 'Full Stack',
    technologies: ['React', 'Node.js', 'Express.js', 'Gemini API'],
    liveUrl: 'https://invoice-checker-l0ys.onrender.com/',
    githubUrl: 'https://github.com/ayyappareddynandipati/invoice-checker',
  },
  {
    id: 4,
    title: 'Track My Issue',
    description: 'Campus IT helpdesk for incidents, problems and changes.',
    image: universityITIssues,
    category: 'ServiceNow',
    technologies: ['ServiceNow ITSM', 'Visual Task Boards', 'Virtual Agent'],
    liveUrl: '',
    githubUrl: 'https://github.com/ayyappareddynandipati/track-my-issue-servicenow',
  },
];
