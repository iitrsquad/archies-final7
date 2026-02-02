import { supabaseAdmin } from "@/lib/supabase/server";
import { generateWhatsAppLink } from "@/lib/utils/whatsapp";
import Link from "next/link";
import { format } from "date-fns";

export const metadata = {
  title: "Booking Confirmed - Archies Restro",
  description: "Your booking has been received. Please confirm on WhatsApp.",
};

export default async function BookingConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const resolvedSearchParams = await searchParams;

  if (!resolvedSearchParams.id) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-3xl font-bold mb-4">Invalid Booking</h1>
          <p className="text-gray-400 mb-8">
            No booking ID provided. Please make a booking first.
          </p>
          <Link
            href="/book"
            className="inline-block bg-primary text-dark px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition"
          >
            Make a Booking
          </Link>
        </div>
      </div>
    );
  }

  const { data: booking, error } = await supabaseAdmin
    .from("bookings")
    .select(
      `
      *,
      tables (*)
    `
    )
    .eq("id", resolvedSearchParams.id)
    .single();

  if (error || !booking) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-3xl font-bold mb-4">Booking Not Found</h1>
          <p className="text-gray-400 mb-8">
            We couldn&apos;t find this booking. It may have been cancelled or doesn&apos;t exist.
          </p>
          <Link
            href="/book"
            className="inline-block bg-primary text-dark px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition"
          >
            Make New Booking
          </Link>
        </div>
      </div>
    );
  }

  const whatsappLink = generateWhatsAppLink(booking, booking.tables);

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-dark-card border border-gray-800 rounded-xl p-8 md:p-12">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Booking Received! 🎉
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Your booking request has been submitted successfully. Please confirm via WhatsApp to finalize your reservation.
          </p>

          <div className="bg-dark-lighter border border-gray-700 rounded-lg p-6 mb-8">
            <h2 className="font-semibold mb-4 text-center text-lg">Booking Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Table/Cabin:</span>
                <span className="font-medium text-white">{booking.tables.name}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Date:</span>
                <span className="font-medium text-white">
                  {format(new Date(booking.booking_date), "PPP")}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Time:</span>
                <span className="font-medium text-white">{booking.booking_time}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Duration:</span>
                <span className="font-medium text-white">{booking.duration_hours} hours</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-800">
                <span className="text-gray-400">Guests:</span>
                <span className="font-medium text-white">{booking.number_of_guests}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-400">Status:</span>
                <span className="px-3 py-1 bg-yellow-900/30 text-yellow-400 rounded-full text-sm font-medium">
                  Pending Confirmation
                </span>
              </div>
            </div>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-all hover:scale-105 shadow-lg hover:shadow-green-600/50 mb-4"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Confirm on WhatsApp
          </a>

          <p className="text-sm text-gray-500 text-center mb-8">
            You&apos;ll be redirected to WhatsApp with your booking details pre-filled. Our team will confirm within a few minutes.
          </p>

          <div className="text-center">
            <Link href="/" className="text-primary hover:underline font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
