import { FiShield, FiTag, FiSmile, FiTrendingUp } from 'react-icons/fi';
import AnimatedSection from '../common/AnimatedSection';
import SectionHeading from '../common/SectionHeading';

const POINTS = [
  { icon: FiShield, title: 'Verified & Safe', desc: 'Background-checked drivers and GPS-tracked rides for total peace of mind.' },
  { icon: FiTag, title: 'Transparent Pricing', desc: 'Upfront quotes with zero hidden fees or last-minute surprises.' },
  { icon: FiSmile, title: 'Customer First', desc: 'Rated by 10,000+ happy travellers for reliability and comfort.' },
  { icon: FiTrendingUp, title: '150+ Cities', desc: 'One of the widest outstation networks across India.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-app grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <AnimatedSection className="relative">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80"
              alt="Happy customer in taxi"
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-white p-5 shadow-xl sm:block sm:-right-6">
            <p className="text-3xl font-extrabold text-brand-blue-600">4.8/5</p>
            <p className="text-xs font-medium text-slate-500">Average customer rating</p>
          </div>
        </AnimatedSection>

        <div>
          <SectionHeading
            center={false}
            eyebrow="Why Choose Us"
            title="Travel Smarter with RajToursTravels"
            subtitle="We combine professional service, modern fleet and honest pricing to make every trip effortless."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.1} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-yellow-100 text-brand-yellow-700">
                  <p.icon className="text-lg" />
                </span>
                <div>
                  <h3 className="font-heading text-sm font-bold text-brand-blue-950">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{p.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
