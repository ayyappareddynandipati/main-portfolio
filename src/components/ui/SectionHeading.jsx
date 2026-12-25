/** Section title with an optional short intro. */
export default function SectionHeading({ title, lead }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 className="text-3xl font-medium leading-tight tracking-[-0.01em] text-fg md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-7 text-fg-2">{lead}</p>}
    </div>
  );
}
