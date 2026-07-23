import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-brand-green/20 mb-4">404</div>
        <h1 className="text-3xl font-bold text-brand-text mb-2">Page Not Found</h1>
        <p className="text-brand-text-light mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="bg-brand-green hover:bg-brand-green-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
