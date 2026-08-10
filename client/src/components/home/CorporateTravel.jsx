import { FiCheckCircle } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';

const POINTS = [
  'Dedicated account manager for your business',
  'Monthly consolidated invoicing, GST-compliant',
  'Priority booking for employee & client travel',
  'Custom SLAs for large teams and events',
];

export default function CorporateTravel() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app grid grid-cols-1 gap-10 overflow-hidden rounded-3xl bg-brand-blue-950 lg:grid-cols-2">
        <AnimatedSection className="p-8 sm:p-12 lg:p-14">
          <span className="inline-block rounded-full bg-brand-yellow-400/15 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand-yellow-300">
            Corporate Travel
          </span>
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Reliable Rides for Your Whole Team
          </h2>
          <p className="mt-3 max-w-md text-sm text-blue-100 sm:text-base">
            From daily employee commutes to client roadshows, RajToursTravels powers business travel for teams of every size.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-blue-50">
                <FiCheckCircle className="mt-0.5 shrink-0 text-brand-yellow-400" /> {p}
              </li>
            ))}
          </ul>
          <a
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-yellow-400 px-6 py-3 text-sm font-bold text-brand-blue-950 shadow-md transition-transform hover:scale-105 hover:bg-brand-yellow-300"
          >
            Talk to Our Team
          </a>
        </AnimatedSection>
        <AnimatedSection delay={0.15} className="relative min-h-[280px] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1600320254374-ce2d293c324e?auto=format&fit=crop&w=900&q=80"
            alt="Corporate travel"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-brand-blue-950/40 lg:bg-gradient-to-r" />
        </AnimatedSection>
      </div>
    </section>
  );
}
