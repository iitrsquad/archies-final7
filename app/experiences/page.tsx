import { getAvailableTables } from '@/app/actions/bookings';
import ExperienceCard from '@/components/ui/ExperienceCard';
import Link from 'next/link';

export const metadata = {
  title: 'Private Cabins & Tables - Archies Restro',
  description: 'Book private cabins, regular tables, or bar seats at Archies Restro. Perfect for dates, celebrations, and hangouts near IIT Roorkee.',
  keywords: [
    'private cabin Roorkee',
    'romantic dinner IIT Roorkee',
    'Archies Restro booking',
  ],
  openGraph: {
    title: 'Private Cabins & Tables - Archies Restro',
    description: 'Book private cabins, regular tables, or bar seats at Archies Restro.',
    type: 'website',
  },
};

export default async function ExperiencesPage() {
  const tables = await getAvailableTables();

  const cabins = tables.filter((t) => t.type === 'cabin');
  const regularTables = tables.filter((t) => t.type === 'table');
  const barSeats = tables.filter((t) => t.type === 'bar');

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Choose Your <span className="text-primary">Experience</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From intimate private cabins to lively bar seats, we have the perfect spot for every mood and occasion
          </p>
        </div>

        {cabins.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Private Cabins 💕</h2>
                <p className="text-gray-400">
                  Exclusive spaces with mood lighting and privacy • Perfect for couples & celebrations
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cabins.map((cabin) => (
                <ExperienceCard key={cabin.id} table={cabin} />
              ))}
            </div>
          </section>
        )}

        {regularTables.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Regular Tables 🪑</h2>
                <p className="text-gray-400">
                  Open seating in our main lounge • Great for friends & groups
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {regularTables.map((table) => (
                <ExperienceCard key={table.id} table={table} />
              ))}
            </div>
          </section>
        )}

        {barSeats.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Bar Counter 🍺</h2>
                <p className="text-gray-400">Front row to the action • Chat with our bartenders</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {barSeats.map((seat) => (
                <ExperienceCard key={seat.id} table={seat} />
              ))}
            </div>
          </section>
        )}

        {tables.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏠</div>
            <h2 className="text-2xl font-semibold mb-2">Coming Soon</h2>
            <p className="text-gray-400 mb-8">We&apos;re setting up our spaces. Check back soon!</p>
            <Link
              href="/"
              className="inline-block bg-primary text-dark px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition"
            >
              Back to Home
            </Link>
          </div>
        )}

        {tables.length > 0 && (
          <div className="mt-16 bg-gradient-to-r from-primary/10 to-purple-600/10 border border-primary/20 rounded-xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planning Something Special?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Our private cabins are perfect for birthdays, anniversaries, proposals, and intimate celebrations. Book now and make it memorable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book?type=cabin"
                className="bg-gradient-to-r from-primary to-orange-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-500 hover:to-orange-300 transition-all hover:scale-105 shadow-lg"
              >
                Book Private Cabin
              </Link>
              <Link
                href="/menu"
                className="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-primary hover:text-dark transition-all hover:scale-105"
              >
                View Menu
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
