import { FiMap } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';
import { OUTSTATION_PACKAGES } from '../../data/constants';

export default function OutstationPackages() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="container-app">
        <SectionHeading
          eyebrow="Outstation Packages"
          title="Flexible Packages for Every Trip"
          subtitle="Whether it's a quick one-way drop or a multi-city vacation, we have a package built for it."
        />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OUTSTATION_PACKAGES.map((p, i) => (
            <AnimatedSection
              key={p.title}
              delay={i * 0.1}
              className="rounded-2xl bg-white p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-blue-50 text-brand-blue-600">
                <FiMap className="text-lg" />
              </span>
              <h3 className="mt-4 font-heading text-base font-bold text-brand-blue-950">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{p.desc}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
