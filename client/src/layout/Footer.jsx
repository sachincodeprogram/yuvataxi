import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPhoneCall, FiMail, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import { BRAND, NAV_LINKS } from '../data/constants';
import { getPublicRoutes } from '../lib/api';

export default function Footer() {
  const year = new Date().getFullYear();
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    getPublicRoutes()
      .then(setRoutes)
      .catch(() => {});
  }, []);

  return (
    <footer className="bg-brand-blue-950 text-slate-300">
      <div className="container-app grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue-600 text-lg font-extrabold text-white">
              R
            </span>
            <span className="font-heading text-lg font-bold text-white">
              Raj<span className="text-brand-yellow-400">Tours</span>Travels
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Your trusted taxi partner for outstation, airport and local cab bookings across India. Safe, transparent and always on time.
          </p>
          <div className="mt-5 flex gap-3">
            {[FiFacebook, FiInstagram, FiTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-yellow-400 hover:text-brand-blue-950"
                aria-label="social link"
              >
                <Icon className="text-base" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-brand-yellow-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Popular Routes</h4>
          <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto text-sm">
            {routes.map((r) => (
              <li key={r.slug}>
                <Link to={`/${r.slug}`} className="transition-colors hover:text-brand-yellow-400">
                  {r.from} to {r.to} Taxi
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Get in Touch</h4>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <FiPhoneCall className="mt-0.5 shrink-0 text-brand-yellow-400" />
              <a href={`tel:${BRAND.phoneRaw}`}>{BRAND.phone}</a>
            </li>
            <li className="flex items-start gap-3">
              <FiMail className="mt-0.5 shrink-0 text-brand-yellow-400" />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <FiMapPin className="mt-0.5 shrink-0 text-brand-yellow-400" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-app flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <p>© {year} RajToursTravels. All rights reserved.</p>
          <p>Designed for a smoother journey, every time.</p>
        </div>
      </div>
    </footer>
  );
}
