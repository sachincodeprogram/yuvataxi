import { FiMapPin, FiClock, FiArrowRight } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';
import { DESTINATIONS } from '../../data/constants';

export default function Destinations() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="Popular Routes"
          title="Popular Destinations from Delhi"
          subtitle="Fixed, all-inclusive fares for the most-loved outstation routes. No surge, no surprises."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <AnimatedSection
              key={d.to}
              delay={(i % 3) * 0.1}
              className="group overflow-hidden rounded-2xl bg-white shadow-md shadow-slate-900/5 ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={d.image}
                  alt={`${d.from} to ${d.to}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <FiMapPin /> {d.from} <FiArrowRight className="text-xs" /> {d.to}
                </span>
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">{d.distance} &bull; {d.duration}</p>
                  <p className="mt-1 text-2xl font-extrabold text-brand-blue-950">
                    ₹{d.price.toLocaleString('en-IN')}
                    <span className="ml-1 text-xs font-medium text-slate-400">onwards</span>
                  </p>
                </div>
                <a
                  href="#booking"
                  className="grid h-10 w-10 place-items-center rounded-full bg-brand-blue-50 text-brand-blue-600 transition-colors group-hover:bg-brand-yellow-400 group-hover:text-brand-blue-950"
                  aria-label={`Book ${d.from} to ${d.to}`}
                >
                  <FiArrowRight />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
