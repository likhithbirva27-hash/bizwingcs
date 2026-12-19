import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Seo } from '../components/Seo.jsx';
import { pageMeta } from '../data/seo.js';

export default function NotFound() {
  return (
    <section className="section">
      <Seo page={pageMeta['404']} />
      <div className="container-x flex flex-col items-start py-10 sm:items-center sm:text-center">
        <p className="font-heading text-7xl font-extrabold text-navy/10 sm:text-9xl">404</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl" data-testid="not-found-heading">We can’t find that page</h1>
        <p className="mt-4 max-w-md text-base text-body">The page may have moved or no longer exists. Try one of the links below.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-primary" data-testid="not-found-home"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
          <Link to="/services" className="btn-outline">Our services</Link>
          <Link to="/contact" className="btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
