import { FiMap, FiSend, FiBriefcase, FiTruck, FiClock, FiCalendar } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader';
import AnimatedSection from '../components/common/AnimatedSection';
import SectionHeading from '../components/common/SectionHeading';
import Faq from '../components/home/Faq';

const SERVICES = [
  { icon: FiMap, title: 'Outstation Cabs', desc: 'One-way and round-trip cabs to 150+ cities with fixed, transparent fares.' },
  { icon: FiSend, title: 'Airport Transfers', desc: 'Flight-tracked pickup and drop with meet & greet at every terminal.' },
  { icon: FiTruck, title: 'Local & Hourly Rentals', desc: 'City rides and hourly packages for meetings, errands or sightseeing.' },
  { icon: FiBriefcase, title: 'Corporate Travel', desc: 'Dedicated fleet and monthly billing for business travel needs.' },
  { icon: FiCalendar, title: 'Event & Group Travel', desc: 'Tempo Travellers and mini-buses for weddings, tours and group outings.' },
  { icon: FiClock, title: '24x7 On-Call Service', desc: 'Round-the-clock booking support for last-minute travel plans.' },
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Cab Services for Every Need"
        subtitle="From daily commutes to cross-country road trips, RajToursTravels has a service built for you."
        image="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 sm:py-28">
        <div className="container-app">
          <SectionHeading eyebrow="What We Offer" title="Complete Travel Solutions" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <AnimatedSection
                key={s.title}
                delay={(i % 3) * 0.1}
                className="rounded-2xl bg-white p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-100 transition-shadow hover:shadow-xl"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-blue-50 text-brand-blue-600">
                  <s.icon className="text-xl" />
                </span>
                <h3 className="mt-4 font-heading text-base font-bold text-brand-blue-950">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{s.desc}</p>
                <a href="/#booking" className="mt-4 inline-block text-sm font-semibold text-brand-blue-600 hover:text-brand-blue-700">
                  Book this service &rarr;
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
