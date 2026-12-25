import csaimg from '../assets/certificates/csa.webp';
import cadimg from '../assets/certificates/cad.webp';
import rhcsaimg from '../assets/certificates/rhcsa.webp';
import javaImg from '../assets/certificates/its_java.webp';
import pythonImg from '../assets/certificates/its_python.webp';
import htmlCssImg from '../assets/certificates/its_html_css.webp';

export const certifications = [
  {
    name: 'ServiceNow Certified System Administrator',
    issuer: 'ServiceNow',
    date: '2025',
    credentialId: '27132584',
    image: csaimg,
    skills: ['User and role management', 'Platform configuration', 'Process automation', 'ITSM modules'],
    file: '/certificates/servicenow-csa.pdf',
  },
  {
    name: 'ServiceNow Certified Application Developer',
    issuer: 'ServiceNow',
    date: '2025',
    credentialId: '27159946',
    image: cadimg,
    skills: ['App development', 'Scripted automation', 'Custom UI', 'Data modeling'],
    file: '/certificates/servicenow-cad.pdf',
  },
  {
    name: 'Red Hat Certified System Administrator',
    issuer: 'Red Hat',
    date: '2024',
    credentialId: '240-109-256',
    image: rhcsaimg,
    badgeBg: 'bg-[#151821]',
    skills: ['Linux administration', 'Storage management', 'Network configuration', 'Red Hat Enterprise Linux'],
    file: '/certificates/red-hat-rhcsa.pdf',
  },
  {
    name: 'IT Specialist: Java',
    issuer: 'Pearson VUE',
    date: '2025',
    credentialId: 'wLm4B-H9sk',
    image: javaImg,
    skills: ['Syntax and control flow', 'Classes and interfaces', 'Exception handling', 'Strings and arrays'],
    file: '/certificates/it-specialist-java.pdf',
  },
  {
    name: 'IT Specialist: Python',
    issuer: 'Pearson VUE',
    date: '2023',
    credentialId: '6uXE-DwV5',
    image: pythonImg,
    skills: ['Control flow', 'Object-oriented programming', 'Modules and functions', 'Exception handling'],
    file: '/certificates/it-specialist-python.pdf',
  },
  {
    name: 'IT Specialist: HTML and CSS',
    issuer: 'Pearson VUE',
    date: '2023',
    credentialId: 'wXLHV-48eR',
    image: htmlCssImg,
    skills: ['Semantic HTML5', 'CSS layout', 'Responsive design', 'Cross-browser compatibility'],
    file: '/certificates/it-specialist-html-css.pdf',
  },
];
