import { FiCheckCircle } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader';
import AnimatedSection from '../components/common/AnimatedSection';
import SectionHeading from '../components/common/SectionHeading';
import WhyChooseUs from '../components/home/WhyChooseUs';
import StatsBar from '../components/home/StatsBar';

const VALUES = [
  'Safety-first culture across every driver and vehicle',
  'Honest, upfront pricing with no last-minute markups',
  'Consistent service quality across 150+ cities',
  'Long-term relationships over one-time transactions',
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Driven by Trust, Built for the Long Road"
        subtitle="RajToursTravels has been connecting travellers across India with safe, comfortable and honestly-priced cab rides."
        image="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 sm:py-28">
        <div className="container-app grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <AnimatedSection>
            <SectionHeading center={false} eyebrow="Our Story" title="A Journey That Started with a Single Cab" />
            <p className="mt-5 text-sm leading-relaxed text-slate-500 sm:text-base">
              What began as a small local taxi service has grown into one of North India&rsquo;s most trusted outstation
              cab networks. Today, RajToursTravels operates a fleet of 500+ well-maintained vehicles, serving over
              10,000 happy customers across 150+ cities &mdash; from quick airport transfers to multi-day hill station tours.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
              Our mission is simple: make every journey feel safe, transparent and comfortable, whether you&rsquo;re
              travelling for business, family, or adventure.
            </p>
            <ul className="mt-6 space-y-3">
              {VALUES.map((v) => (
                <li key={v} className="flex items-start gap-3 text-sm text-slate-600">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-brand-blue-500" /> {v}
                </li>
              ))}
            </ul>
          </AnimatedSection>
          <AnimatedSection delay={0.15} className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80"
              alt="RajToursTravels fleet"
              className="h-[420px] w-full object-cover"
            />
          </AnimatedSection>
        </div>
      </section>

      <StatsBar />
      <WhyChooseUs />
    </>
  );
}
