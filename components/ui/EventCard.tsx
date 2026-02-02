'use client';

import Image from 'next/image';
import { Event } from '@/types';
import { format, parseISO, isPast, isFuture, isToday } from 'date-fns';

export default function EventCard({ event }: { event: Event }) {
  const eventDate = parseISO(event.event_date);
  const isEventPast = isPast(eventDate);
  const isEventToday = isToday(eventDate);
  const isEventFuture = isFuture(eventDate);

  const dayOfWeek = format(eventDate, 'EEE');
  const dayOfMonth = format(eventDate, 'd');
  const month = format(eventDate, 'MMM');

  return (
    <div className="bg-dark-card border border-gray-800 rounded-xl overflow-hidden hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20 group">
      <div className="relative h-56 bg-gradient-to-br from-purple-900/40 to-orange-900/40 overflow-hidden">
        {event.image_url ? (
          <Image
            src={event.image_url}
            alt={event.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">🎉</div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute top-4 left-4 bg-primary text-dark rounded-xl p-3 text-center shadow-lg min-w-[70px]">
          <div className="text-xs font-bold uppercase tracking-wide">{dayOfWeek}</div>
          <div className="text-3xl font-bold leading-none my-1">{dayOfMonth}</div>
          <div className="text-xs font-semibold uppercase tracking-wide">{month}</div>
        </div>

        {isEventToday && (
          <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase animate-pulse shadow-lg">
            Today!
          </div>
        )}
        {isEventPast && (
          <div className="absolute top-4 right-4 bg-gray-600 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase shadow-lg">
            Past
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition">
          {event.title}
        </h3>

        {event.description && (
          <p className="text-gray-400 mb-4 leading-relaxed line-clamp-2">
            {event.description}
          </p>
        )}

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{format(eventDate, 'EEEE, MMMM d, yyyy')}</span>
          </div>

          {event.event_time && (
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{event.event_time}</span>
            </div>
          )}
        </div>

        {isEventFuture && (
          <button
            onClick={() => {
              window.location.href = '/book';
            }}
            className="w-full bg-gradient-to-r from-primary to-orange-400 text-white py-3 rounded-lg font-bold hover:from-orange-500 hover:to-orange-300 transition-all hover:scale-105 shadow-lg"
          >
            Reserve Your Spot
          </button>
        )}
        {isEventToday && (
          <button
            onClick={() => {
              window.location.href = '/book';
            }}
            className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-3 rounded-lg font-bold hover:from-green-500 hover:to-green-400 transition-all hover:scale-105 shadow-lg animate-pulse"
          >
            Join Tonight!
          </button>
        )}
        {isEventPast && (
          <div className="w-full bg-gray-800 text-gray-500 py-3 rounded-lg font-bold text-center cursor-not-allowed">
            Event Ended
          </div>
        )}
      </div>
    </div>
  );
}
