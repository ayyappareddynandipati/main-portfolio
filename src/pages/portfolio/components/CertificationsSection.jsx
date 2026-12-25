import SectionHeading from '../../../components/ui/SectionHeading';
import { certifications } from '../../../data/certifications';

export default function CertificationsSection() {
  return (
    <section id="certifications" className="border-t hairline pb-10 pt-6 md:pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading title="Certifications" />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <li key={cert.name} className="flex flex-col rounded-2xl border hairline bg-card p-6">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border hairline ${
                    cert.badgeBg ?? 'bg-white'
                  }`}
                >
                  <img
                    src={cert.image}
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 object-contain"
                  />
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
                <div className="-mb-3 flex flex-wrap items-center justify-between gap-x-4 border-t hairline pt-1 lg:mb-0 lg:pt-4">
                  <span className="whitespace-nowrap py-2 font-mono text-xs text-fg-3 lg:py-0">
                    ID {cert.credentialId}
                  </span>
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center gap-1 lg:min-h-0 text-sm font-medium text-accent-ink transition-colors hover:text-fg"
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
