import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiUsers } from 'react-icons/fi';
import { getRouteBySlug } from '../lib/api';
import Spinner from '../components/common/Spinner';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';
import FaqAccordion from '../components/common/FaqAccordion';
import RouteBookingForm from '../components/routes/RouteBookingForm';
import NotFound from './NotFound';
import { BRAND } from '../data/constants';

function estimateDuration(distanceKm) {
  const hours = distanceKm / 45;
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (h === 0) return `${m} mins`;
  return m === 0 ? `${h} hr${h > 1 ? 's' : ''}` : `${h} hr${h > 1 ? 's' : ''} ${m} mins`;
}

function buildFaqs(route) {
  return [
    {
      q: `How much does a taxi from ${route.from} to ${route.to} cost?`,
      a: `A one-way taxi from ${route.from} to ${route.to} starts at ₹${route.startingFare.toLocaleString('en-IN')} for a sedan. The exact fare depends on the vehicle you choose - see the fare table above for all options.`,
    },
    {
      q: `What is the distance between ${route.from} and ${route.to}?`,
      a: `The road distance from ${route.from} to ${route.to} is approximately ${route.distanceKm} km, which typically takes around ${estimateDuration(route.distanceKm)} depending on traffic and route conditions.`,
    },
    {
      q: `Do you offer one-way and round-trip taxis from ${route.from} to ${route.to}?`,
      a: `Yes, we offer both one-way drop and round-trip packages on the ${route.from} to ${route.to} route with transparent, upfront pricing and no hidden charges.`,
    },
    {
      q: `Which vehicles are available for the ${route.from} to ${route.to} route?`,
      a: 'We offer a range of vehicles including sedans, MUVs, SUVs and tempo travellers for this route, so you can pick the right fit for your group size and budget.',
    },
    {
      q: `How do I book a ${route.from} to ${route.to} taxi?`,
      a: `Fill out the booking form on this page with your travel date and vehicle preference, or call us at ${BRAND.phone} - our team will confirm your cab within minutes.`,
    },
  ];
}

export default function RoutePage() {
  const { slug } = useParams();
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setRoute(null);

    getRouteBySlug(slug)
      .then((data) => {
        if (!cancelled) setRoute(data);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="grid min-h-[70vh] place-items-center pt-20">
        <Spinner className="h-8 w-8 text-brand-blue-500" />
      </div>
    );
  }

  if (notFound || !route) {
    return <NotFound />;
  }

  const title = `${route.from} to ${route.to} Taxi Service | Fare & Booking - ${BRAND.name}`;
  const description = `Book a ${route.from} to ${route.to} taxi with ${BRAND.name}. Distance ${route.distanceKm} km, fares starting at ₹${route.startingFare.toLocaleString('en-IN')}. One-way & round trip cabs, transparent pricing, 24x7 support.`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>

      <section className="relative flex min-h-[42vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-blue-900 via-brand-blue-950 to-brand-blue-900" />
        <div className="container-app py-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-yellow-300 backdrop-blur-sm">
              Outstation Taxi
            </span>
            <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {route.from} to {route.to} Taxi Service
            </h1>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-blue-100">
              <span className="flex items-center gap-1.5">
                <FiMapPin className="text-brand-yellow-400" /> {route.distanceKm} km
              </span>
              <span className="flex items-center gap-1.5">
                <FiClock className="text-brand-yellow-400" /> ~{estimateDuration(route.distanceKm)}
              </span>
              <span className="flex items-center gap-1.5">
                Starting at ₹{route.startingFare.toLocaleString('en-IN')}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-app max-w-3xl">
          <AnimatedSection>
            <p className="text-base leading-relaxed text-slate-600">
              {route.description ||
                `Traveling from ${route.from} to ${route.to}? ${BRAND.name} offers safe, comfortable and affordable taxi service on this route with professional drivers and transparent pricing.`}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-app">
          <SectionHeading
            eyebrow="Fare Table"
            title={`${route.from} to ${route.to} Taxi Fares`}
            subtitle="Choose the vehicle that fits your journey - all prices are inclusive, no hidden charges."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {route.vehicles.map((v, i) => (
              <AnimatedSection key={v.id} delay={i * 0.05} className="rounded-xl bg-white p-5 ring-1 ring-slate-100">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-heading text-sm font-bold text-brand-blue-950">{v.name}</p>
                    <p className="text-xs text-slate-400">{v.category}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                    <FiUsers /> {v.seats}
                  </span>
                </div>
                <p className="mt-3 text-2xl font-extrabold text-brand-blue-950">₹{v.price.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-400">₹{v.ratePerKm}/km &bull; one way</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="py-16 sm:py-20">
        <div className="container-app">
          <SectionHeading
            eyebrow="Book Now"
            title={`Book Your ${route.from} to ${route.to} Cab`}
            subtitle="Fill in your travel details and we'll confirm your booking in minutes."
          />
          <AnimatedSection className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white p-5 shadow-xl shadow-black/5 ring-1 ring-slate-100 sm:p-7">
            <RouteBookingForm route={route} />
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-app max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <div className="mt-10">
            <FaqAccordion items={buildFaqs(route)} />
          </div>
        </div>
      </section>
    </>
  );
}
