interface SectionHeadingProps {
  file: string;
  title: string;
  lead?: string;
}

/** Section label. The mono file path above each title is the site's signature detail. */
export default function SectionHeading({ file, title, lead }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs text-fg-3">{file}</p>
      <h2 className="text-3xl font-medium leading-tight tracking-[-0.01em] text-fg md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-7 text-fg-2">{lead}</p>}
    </div>
  );
}
