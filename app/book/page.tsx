import { getAvailableTables, createBooking } from "@/app/actions/bookings";
import BookingForm from "@/components/booking/BookingForm";
import { BookingFormData } from "@/lib/validations/booking";

export const metadata = {
  title: "Book a Table - Archies Restro",
  description:
    "Reserve your table or private cabin at Archies Restro. Quick and easy online booking near IIT Roorkee.",
  keywords: [
    "book table Archies Restro",
    "restaurant booking Roorkee",
    "reserve cabin IIT Roorkee",
  ],
  openGraph: {
    title: "Book a Table - Archies Restro",
    description: "Reserve your table or private cabin at Archies Restro.",
    type: "website",
  },
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; mood?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const tables = await getAvailableTables();

  let filteredTables = tables;
  if (
    resolvedSearchParams.type &&
    ["table", "cabin", "bar"].includes(resolvedSearchParams.type)
  ) {
    filteredTables = tables.filter((t) => t.type === resolvedSearchParams.type);
  }

  async function handleBooking(formData: BookingFormData) {
    "use server";
    return createBooking(formData);
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Book Your <span className="text-primary">Experience</span>
          </h1>
          <p className="text-gray-400 text-lg">
            {resolvedSearchParams.mood &&
              `Perfect for ${resolvedSearchParams.mood} vibes • `}
            {resolvedSearchParams.type &&
              `${
                resolvedSearchParams.type === "cabin"
                  ? "Private Cabin"
                  : resolvedSearchParams.type === "table"
                    ? "Table"
                    : "Bar Seat"
              } • `}
            Fill in the details below
          </p>
        </div>

        {filteredTables.length === 0 ? (
          <div className="bg-dark-card border border-gray-800 rounded-xl p-12 text-center">
            <div className="text-6xl mb-4">😔</div>
            <h2 className="text-2xl font-bold mb-2">No Tables Available</h2>
            <p className="text-gray-400 mb-6">
              {resolvedSearchParams.type
                ? `No ${resolvedSearchParams.type}s are currently available for booking.`
                : "No tables are currently available for booking."}
            </p>
            <a
              href="/book"
              className="inline-block bg-primary text-dark px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              View All Options
            </a>
          </div>
        ) : (
          <div className="bg-dark-card border border-gray-800 rounded-xl p-6 md:p-8">
            <BookingForm tables={filteredTables} onSubmit={handleBooking} />
          </div>
        )}
      </div>
    </div>
  );
}

