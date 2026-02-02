import Link from 'next/link';

export const metadata = {
  title: 'Admin - Archies Restro',
  description: 'Admin panel for managing Archies Restro content.',
};

export default function AdminHome() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">Admin Panel</h1>
        <div className="bg-dark-card border border-gray-800 rounded-xl p-6">
          <p className="text-gray-400 mb-4">
            Use the menu manager to add or update items visible on the website.
          </p>
          <Link
            href="/admin/menu"
            className="inline-block bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
          >
            Manage Menu Items
          </Link>
        </div>
      </div>
    </div>
  );
}
