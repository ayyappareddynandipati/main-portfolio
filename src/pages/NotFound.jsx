import { useEffect } from 'react';
import { useHref } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
  const homeHref = useHref('/');
  const projectsHref = useHref('/#projects');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Page not found';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-mono text-xs text-fg-3">404</p>
      <h1 className="mt-4 text-3xl font-medium text-fg">Page not found</h1>
      <p className="mt-4 text-lg text-fg-2">This page doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button variant="primary" size="lg" href={homeHref}>
          Back to home
        </Button>
        <Button variant="secondary" size="lg" href={projectsHref}>
          View projects
        </Button>
      </div>
    </div>
  );
}
