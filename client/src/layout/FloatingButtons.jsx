import { FaWhatsapp } from 'react-icons/fa';
import { FiPhoneCall } from 'react-icons/fi';
import { BRAND } from '../data/constants';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`tel:${BRAND.phoneRaw}`}
        aria-label="Call us"
        className="grid place-items-center rounded-full bg-brand-blue-600 text-white shadow-lg shadow-brand-blue-600/40 transition-transform hover:scale-110"
        style={{ width: 52, height: 52 }}
      >
        <FiPhoneCall className="text-xl" />
      </a>
      <a
        href={`https://wa.me/${BRAND.phoneRaw}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-transform hover:scale-110"
        style={{ width: 52, height: 52 }}
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </div>
  );
}
