import { FiSend, FiClock, FiShield } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';

export default function AirportBanner() {
  return (
    <section className="py-4">
      <div className="container-app">
        <AnimatedSection className="relative overflow-hidden rounded-3xl bg-brand-blue-600">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80"
              alt="Airport"
              className="h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-700 via-brand-blue-600/95 to-brand-blue-700/80" />
          </div>
          <div className="relative grid grid-cols-1 items-center gap-8 p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-yellow-300">
                <FiSend /> Airport Transfers
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                Airport Pick-up & Drop, On Your Schedule
              </h2>
              <p className="mt-3 max-w-lg text-sm text-blue-100 sm:text-base">
                Flight-tracking drivers, meet & greet at arrivals and zero waiting-time stress — for every terminal, every time.
              </p>
              <a
                href="#booking"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-yellow-400 px-6 py-3 text-sm font-bold text-brand-blue-950 shadow-md transition-transform hover:scale-105 hover:bg-brand-yellow-300"
              >
                Book Airport Transfer
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-5 text-white backdrop-blur-sm">
                <FiClock className="text-2xl text-brand-yellow-300" />
                <p className="mt-3 text-sm font-semibold">Flight Tracking</p>
                <p className="mt-1 text-xs text-blue-100">Auto-adjusted for delays</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5 text-white backdrop-blur-sm">
                <FiShield className="text-2xl text-brand-yellow-300" />
                <p className="mt-3 text-sm font-semibold">Meet & Greet</p>
                <p className="mt-1 text-xs text-blue-100">Driver waits with placard</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
