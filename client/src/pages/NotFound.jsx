import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-20 text-center">
      <p className="font-heading text-7xl font-extrabold text-brand-blue-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-brand-blue-950">Page Not Found</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-brand-yellow-400 px-6 py-3 text-sm font-bold text-brand-blue-950 shadow-md transition-transform hover:scale-105"
      >
        Back to Home
      </Link>
    </section>
  );
}
