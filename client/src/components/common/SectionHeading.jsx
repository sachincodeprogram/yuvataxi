import AnimatedSection from './AnimatedSection';

export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <AnimatedSection className={center ? 'text-center' : ''}>
      {eyebrow && (
        <span className="inline-block rounded-full bg-brand-yellow-100 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-yellow-700">
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-3 text-3xl font-bold text-brand-blue-950 sm:text-4xl ${center ? 'mx-auto' : ''}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base text-slate-500 sm:text-lg ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  );
}
