import { useState } from 'react';
import { FiPhoneCall, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import PageHeader from '../components/common/PageHeader';
import AnimatedSection from '../components/common/AnimatedSection';
import { BRAND } from '../data/constants';

const INFO = [
  { icon: FiPhoneCall, title: 'Call Us', value: BRAND.phone, href: `tel:${BRAND.phoneRaw}` },
  { icon: FiMail, title: 'Email Us', value: BRAND.email, href: `mailto:${BRAND.email}` },
  { icon: FiMapPin, title: 'Visit Us', value: BRAND.address, href: '#' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="We're Here to Help, 24x7"
        subtitle="Questions about a booking, a route, or corporate travel? Reach out and we'll get back within minutes."
        image="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 sm:py-28">
        <div className="container-app grid grid-cols-1 gap-10 lg:grid-cols-3">
          {INFO.map((item, i) => (
            <AnimatedSection
              key={item.title}
              delay={i * 0.1}
              className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-100"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-blue-50 text-brand-blue-600">
                <item.icon className="text-xl" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-brand-blue-950">{item.title}</p>
                <a href={item.href} className="mt-1 block text-sm text-slate-500 hover:text-brand-blue-600">
                  {item.value}
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="container-app mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <AnimatedSection className="rounded-2xl bg-white p-6 shadow-md shadow-slate-900/5 ring-1 ring-slate-100 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-brand-blue-950">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input required placeholder="Your Name" value={form.name} onChange={update('name')} className="input" />
                <input required type="tel" placeholder="Phone Number" value={form.phone} onChange={update('phone')} className="input" />
              </div>
              <input required type="email" placeholder="Email Address" value={form.email} onChange={update('email')} className="input" />
              <textarea
                required
                rows={5}
                placeholder="How can we help?"
                value={form.message}
                onChange={update('message')}
                className="input resize-none"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-brand-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02] hover:bg-brand-blue-700"
              >
                Send Message <FiSend />
              </button>
              {sent && (
                <p className="rounded-lg bg-green-50 px-4 py-2.5 text-sm font-medium text-green-700">
                  Message sent! Our team will get back to you shortly.
                </p>
              )}
            </form>
          </AnimatedSection>

          <AnimatedSection delay={0.15} className="overflow-hidden rounded-2xl ring-1 ring-slate-100">
            <iframe
              title="RajToursTravels location"
              src="https://www.google.com/maps?q=Connaught+Place+New+Delhi&output=embed"
              className="h-full min-h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
