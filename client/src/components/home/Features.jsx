import {
  FiUserCheck, FiDollarSign, FiHeadphones, FiNavigation,
  FiWind, FiZap, FiSend, FiBriefcase,
} from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';
import { FEATURES } from '../../data/constants';

const ICONS = {
  driver: FiUserCheck,
  rupee: FiDollarSign,
  headset: FiHeadphones,
  gps: FiNavigation,
  sparkles: FiWind,
  bolt: FiZap,
  plane: FiSend,
  briefcase: FiBriefcase,
};

export default function Features() {
  return (
    <section className="relative -mt-24 sm:-mt-32">
      <div className="container-app">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/5 sm:grid-cols-4 sm:gap-4 sm:p-6 lg:grid-cols-8">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon];
            return (
              <AnimatedSection
                key={f.title}
                delay={i * 0.05}
                className="flex flex-col items-center gap-2.5 rounded-xl px-2 py-4 text-center transition-colors hover:bg-brand-blue-50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-blue-50 text-brand-blue-600">
                  <Icon className="text-lg" />
                </span>
                <span className="text-xs font-semibold text-brand-blue-950 sm:text-sm">{f.title}</span>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
