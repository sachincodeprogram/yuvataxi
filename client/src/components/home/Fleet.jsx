import { FiUsers, FiCheck } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';
import { FLEET } from '../../data/constants';

export default function Fleet() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="Our Fleet"
          title="A Vehicle for Every Occasion"
          subtitle="Well-maintained, sanitized cars driven by verified chauffeurs — pick what suits your trip."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FLEET.map((v, i) => (
            <AnimatedSection
              key={v.name}
              delay={(i % 3) * 0.1}
              className="group overflow-hidden rounded-2xl bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden bg-brand-blue-50">
                <img
                  src={v.image}
                  alt={v.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-blue-700 backdrop-blur-sm">
                  {v.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <h3 className="font-heading text-lg font-bold text-brand-blue-950">{v.name}</h3>
                  <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                    <FiUsers /> {v.seats} Seats
                  </span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <FiCheck className="text-brand-blue-500" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <p className="text-lg font-extrabold text-brand-blue-950">
                    ₹{v.rate}<span className="text-xs font-medium text-slate-400">/km</span>
                  </p>
                  <a
                    href="#booking"
                    className="rounded-full bg-brand-blue-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-blue-700"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
