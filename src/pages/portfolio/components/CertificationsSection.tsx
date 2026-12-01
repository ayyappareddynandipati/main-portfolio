import JavaCertificate from '../../../Certificates/IT_Specialist_JAVA.pdf';
import PythonCertificate from '../../../Certificates/IT_Specialist_Python.pdf';
import CSACertificate from '../../../Certificates/ServiceNow_Certified_System_Administrator.pdf';
import CADCertificate from '../../../Certificates/ServiceNow_Certified_Application_Developer.pdf';
import HTMLCSSCertificate from '../../../Certificates/IT_Specialist_HTML_CSS.pdf';
import RHCSACertificate from '../../../Certificates/Red_Hat_Certified_System_Administrator.pdf';
import csaimg from '../../../Certificates/csa.png';
import cadimg from '../../../Certificates/cad.png';
import rhcsaimg from '../../../Certificates/rhcsa.png';
import SectionHeading from '../../../components/base/SectionHeading';

const certifications = [
  {
    name: 'ServiceNow Certified System Administrator',
    issuer: 'ServiceNow',
    date: '2025',
    credentialId: '27132584',
    image: csaimg,
    skills: ['User and role management', 'Platform configuration', 'Process automation', 'ITSM modules'],
    file: CSACertificate,
  },
  {
    name: 'ServiceNow Certified Application Developer',
    issuer: 'ServiceNow',
    date: '2025',
    credentialId: '27159946',
    image: cadimg,
    skills: ['App development', 'Scripted automation', 'Custom UI', 'Data modeling'],
    file: CADCertificate,
  },
  {
    name: 'IT Specialist: HTML and CSS',
    issuer: 'Pearson VUE',
    date: '2023',
    credentialId: 'wXLHV-48eR',
    image:
      'https://images.credly.com/size/680x680/images/e2dc688d-de61-44a5-81af-ee96f117a211/ITS-Badges_HTML-and-CSS_1200px.png',
    skills: ['Semantic HTML5', 'CSS layout', 'Responsive design', 'Cross-browser compatibility'],
    file: HTMLCSSCertificate,
  },
  {
    name: 'IT Specialist: Java',
    issuer: 'Pearson VUE',
    date: '2025',
    credentialId: 'wLm4B-H9sk',
    image:
      'https://images.credly.com/size/680x680/images/2210b6fe-0eda-415a-8aba-6c1400566728/ITS-Badges_Java_1200px.png',
    skills: ['Syntax and control flow', 'Classes and interfaces', 'Exception handling', 'Strings and arrays'],
    file: JavaCertificate,
  },
  {
    name: 'IT Specialist: Python',
    issuer: 'Pearson VUE',
    date: '2023',
    credentialId: '6uXE-DwV5',
    image: 'https://images.credly.com/images/3c4602d8-832e-4a24-b42d-00359ce746f7/ITS-Badges_Python_1200px.png',
    skills: ['Control flow', 'Object-oriented programming', 'Modules and functions', 'Exception handling'],
    file: PythonCertificate,
  },
  {
    name: 'Red Hat Certified System Administrator',
    issuer: 'Red Hat',
    date: '2024',
    credentialId: 'CKA-2023-890',
    image: rhcsaimg,
    skills: ['Linux administration', 'Storage management', 'Network configuration', 'Red Hat Enterprise Linux'],
    file: RHCSACertificate,
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="border-t hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading file="certifications/" title="Certifications" />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <li key={cert.name} className="flex flex-col rounded-2xl border hairline bg-card p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border hairline bg-white">
                  <img src={cert.image} alt="" loading="lazy" className="h-12 w-12 object-contain" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-medium leading-6 text-fg">{cert.name}</h3>
                  <p className="mt-1 text-sm text-fg-2">
                    {cert.issuer} · <span className="tabular">{cert.date}</span>
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-fg-2">{cert.skills.join(', ')}</p>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between gap-4 border-t hairline pt-4">
                  <span className="truncate font-mono text-xs text-fg-3">ID {cert.credentialId}</span>
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent-ink transition-colors hover:text-fg"
                  >
                    View certificate
                    <i className="ri-arrow-right-up-line text-[16px] leading-none" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
