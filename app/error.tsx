'use client';

import Link from 'next/link';

export default function Error({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  void _error;
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">⚠️</div>
        <h1 className="text-3xl font-bold mb-4">Something Went Wrong</h1>
        <p className="text-gray-400 mb-8">
          We&apos;re sorry for the inconvenience. An unexpected error occurred.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="bg-transparent border-2 border-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:border-primary transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
