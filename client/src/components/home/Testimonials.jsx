import { FiStar } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';
import { TESTIMONIALS } from '../../data/constants';

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Travellers Say"
          subtitle="Real stories from customers who trusted us with their journey."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection
              key={t.name}
              delay={(i % 4) * 0.1}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-100"
            >
              <div className="flex gap-1 text-brand-yellow-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FiStar key={idx} className={idx < t.rating ? 'fill-current' : 'text-slate-200'} />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-blue-50 text-sm font-bold text-brand-blue-700">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-blue-950">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.location}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
