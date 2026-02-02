import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-primary mb-4">404</div>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-gray-400 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-primary text-dark px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition"
          >
            Back to Home
          </Link>
          <Link
            href="/book"
            className="bg-transparent border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-dark transition"
          >
            Book a Table
          </Link>
        </div>
      </div>
    </div>
  );
}
