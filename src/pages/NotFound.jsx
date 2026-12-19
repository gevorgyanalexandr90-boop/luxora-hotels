import { Compass } from 'lucide-react';
import Button from '../components/ui/Button';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <section className="container-lux flex min-h-[70vh] flex-col items-center justify-center pb-20 pt-32 text-center">
      <Compass className="h-12 w-12 text-gold-500" />
      <p className="eyebrow mt-6">Error 404</p>
      <h1 className="mt-3 text-5xl font-semibold text-ink-900 md:text-6xl">This page has checked out</h1>
      <p className="mt-4 max-w-md text-ink-500">The page you’re looking for doesn’t exist or may have moved. Let’s get you back on your journey.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/search" variant="outline">Browse hotels</Button>
      </div>
    </section>
  );
}
