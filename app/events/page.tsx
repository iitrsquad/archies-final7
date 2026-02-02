import { getUpcomingEvents } from '@/lib/data/events';
import EventCard from '@/components/ui/EventCard';
import Link from 'next/link';

export const metadata = {
  title: 'Upcoming Events - Archies Restro',
  description: "Live music, student nights, and special events at Archies Restro. Check out what's happening this week.",
  keywords: [
    'live music Roorkee',
    'events near IIT Roorkee',
    'Archies Restro events',
  ],
  openGraph: {
    title: 'Upcoming Events - Archies Restro',
    description: 'Live music, student nights, and special events at Archies Restro.',
    type: 'website',
  },
};

export const revalidate = 3600;

export default async function EventsPage() {
  const events = await getUpcomingEvents();

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Upcoming <span className="text-primary">Events</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Live music, special nights, and celebrations at Archies Restro. Don&apos;t miss out on the fun!
          </p>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-6">📅</div>
            <h2 className="text-3xl font-bold mb-3">No Upcoming Events</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
              We&apos;re planning something exciting! Check back soon for our latest events and special nights.
            </p>
            <Link
              href="/book"
              className="inline-block bg-gradient-to-r from-primary to-orange-400 text-white px-8 py-4 rounded-full font-bold hover:from-orange-500 hover:to-orange-300 transition-all hover:scale-105 shadow-lg"
            >
              Book a Table Anyway
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            <div className="bg-gradient-to-r from-purple-900/20 to-orange-900/20 border border-gray-800 rounded-xl p-8 md:p-12 max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-center">
                Weekly <span className="text-primary">Highlights</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-dark-card border border-gray-700 rounded-lg p-6 text-center hover:border-primary transition">
                  <div className="text-4xl mb-3">🎓</div>
                  <h3 className="text-xl font-bold mb-2">Student Nights</h3>
                  <p className="text-gray-400 text-sm mb-3">Every Tuesday & Thursday</p>
                  <div className="text-primary font-bold text-lg">20% OFF</div>
                  <p className="text-xs text-gray-500 mt-2">with valid student ID</p>
                </div>

                <div className="bg-dark-card border border-gray-700 rounded-lg p-6 text-center hover:border-primary transition">
                  <div className="text-4xl mb-3">🎵</div>
                  <h3 className="text-xl font-bold mb-2">Live Music</h3>
                  <p className="text-gray-400 text-sm mb-3">Every Friday</p>
                  <div className="text-primary font-bold text-lg">8:00 PM</div>
                  <p className="text-xs text-gray-500 mt-2">Acoustic performances</p>
                </div>

                <div className="bg-dark-card border border-gray-700 rounded-lg p-6 text-center hover:border-primary transition">
                  <div className="text-4xl mb-3">🍹</div>
                  <h3 className="text-xl font-bold mb-2">Happy Hour</h3>
                  <p className="text-gray-400 text-sm mb-3">Mon - Thu</p>
                  <div className="text-primary font-bold text-lg">5-7 PM</div>
                  <p className="text-xs text-gray-500 mt-2">Special drink prices</p>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Host Your Own Event?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Our private cabins are perfect for birthday parties, corporate events, and special celebrations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book?type=cabin"
              className="bg-gradient-to-r from-primary to-orange-400 text-white px-8 py-4 rounded-full font-bold hover:from-orange-500 hover:to-orange-300 transition-all hover:scale-105 shadow-lg"
            >
              Book Private Cabin
            </Link>
            <Link
              href="/experiences"
              className="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-dark transition-all hover:scale-105"
            >
              View All Spaces
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
