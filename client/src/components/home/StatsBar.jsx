import AnimatedSection from '../common/AnimatedSection';
import { STATS } from '../../data/constants';

export default function StatsBar() {
  return (
    <section className="bg-brand-blue-600 py-12">
      <div className="container-app grid grid-cols-2 gap-8 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <AnimatedSection key={s.label} delay={i * 0.1} className="text-center">
            <p className="font-heading text-3xl font-extrabold text-white sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-blue-100 sm:text-sm">{s.label}</p>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
