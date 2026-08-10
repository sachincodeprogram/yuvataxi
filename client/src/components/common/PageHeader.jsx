import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative flex min-h-[42vh] items-center overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-950/85 via-brand-blue-950/75 to-brand-blue-950/95" />
      </div>
      <div className="container-app py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && (
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-yellow-300 backdrop-blur-sm">
              {eyebrow}
            </span>
          )}
          <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-xl text-sm text-blue-100 sm:text-base">{subtitle}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
