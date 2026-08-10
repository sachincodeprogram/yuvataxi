import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiPhoneCall } from 'react-icons/fi';
import { NAV_LINKS, BRAND } from '../data/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 shadow-sm backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container-app flex h-16 items-center justify-between sm:h-20">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue-600 text-lg font-extrabold text-white sm:h-10 sm:w-10">
            R
          </span>
          <span className={`font-heading text-lg font-bold tracking-tight sm:text-xl ${scrolled ? 'text-brand-blue-950' : 'text-white'}`}>
            Raj<span className="text-brand-yellow-500">Tours</span>Travels
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  scrolled ? 'text-slate-700 hover:text-brand-blue-600' : 'text-white/90 hover:text-white'
                } ${isActive ? (scrolled ? '!text-brand-blue-600' : '!text-white') : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className={`flex items-center gap-2 text-sm font-semibold ${scrolled ? 'text-brand-blue-700' : 'text-white'}`}
          >
            <FiPhoneCall className="text-base" />
            {BRAND.phone}
          </a>
          <a
            href="#booking"
            className="rounded-full bg-brand-yellow-400 px-5 py-2.5 text-sm font-bold text-brand-blue-950 shadow-sm shadow-brand-yellow-500/30 transition-transform hover:scale-105 hover:bg-brand-yellow-300"
          >
            Book Now
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`grid h-10 w-10 place-items-center rounded-lg lg:hidden ${scrolled ? 'text-brand-blue-950' : 'text-white'}`}
        >
          {open ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-white shadow-lg lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-base font-medium ${
                      isActive ? 'bg-brand-blue-50 text-brand-blue-700' : 'text-slate-700'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="mt-2 flex items-center gap-2 px-3 py-2 text-sm font-semibold text-brand-blue-700"
              >
                <FiPhoneCall /> {BRAND.phone}
              </a>
              <a
                href="#booking"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-brand-yellow-400 px-5 py-3 text-center text-sm font-bold text-brand-blue-950"
              >
                Book Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
