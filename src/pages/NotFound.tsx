import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-5xl font-semibold text-gray-400">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mt-6">Page not found</h2>
      <p className="mt-4 text-xl text-gray-500">The page you are looking for doesn&apos;t exist.</p>
      <Link to="/" className="mt-8 underline">
        Back to home
      </Link>
    </div>
  );
}
