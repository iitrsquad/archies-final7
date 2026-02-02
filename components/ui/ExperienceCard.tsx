import Image from 'next/image';
import Link from 'next/link';
import { Table } from '@/types';

export default function ExperienceCard({ table }: { table: Table }) {
  return (
    <div className="bg-dark-card border border-gray-800 rounded-xl overflow-hidden hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20 group">
      <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
        {table.image_url ? (
          <Image
            src={table.image_url}
            alt={table.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl">
            {table.type === 'cabin' ? '🏠' : table.type === 'bar' ? '🍺' : '🪑'}
          </div>
        )}

        <div className="absolute top-4 right-4 bg-primary text-dark px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg">
          {table.type}
        </div>

        {table.price_per_hour && table.price_per_hour > 0 && (
          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-lg">
            <div className="text-primary font-bold text-2xl">₹{table.price_per_hour}</div>
            <div className="text-xs text-gray-300">per hour</div>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition">
          {table.name}
        </h3>

        {table.description && (
          <p className="text-gray-400 mb-4 leading-relaxed">
            {table.description}
          </p>
        )}

        <div className="flex items-center gap-2 mb-4 text-gray-300">
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span className="text-sm font-medium">
            Up to {table.capacity} {table.capacity === 1 ? 'guest' : 'guests'}
          </span>
        </div>

        {table.features && table.features.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {table.features.map((feature, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1.5 bg-gray-800 text-gray-300 rounded-full border border-gray-700"
              >
                {feature}
              </span>
            ))}
          </div>
        )}

        <Link
          href={`/book?type=${table.type}&table_id=${table.id}`}
          className="block w-full text-center bg-gradient-to-r from-primary to-orange-400 text-white py-3 rounded-lg font-bold hover:from-orange-500 hover:to-orange-300 transition-all hover:scale-105 shadow-lg hover:shadow-primary/30"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
