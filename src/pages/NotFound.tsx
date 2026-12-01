import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-mono text-xs text-fg-3">404</p>
      <h1 className="mt-4 text-3xl font-medium text-fg">Page not found</h1>
      <p className="mt-4 text-lg text-fg-2">The page you are looking for doesn&apos;t exist.</p>
      <Link to="/" className="mt-8 text-sm font-medium text-accent-ink underline underline-offset-4 hover:text-fg">
        Back to home
      </Link>
    </div>
  );
}
