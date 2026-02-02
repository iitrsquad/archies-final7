'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingFormData } from "@/lib/validations/booking";
import { Table } from "@/types";
import TableSelector from "./TableSelector";
import AddOnsSelector from "./AddOnsSelector";

interface BookingSubmitResult {
  success: boolean;
  booking?: { id: string } | null;
  error?: string;
}

interface BookingFormProps {
  tables: Table[];
  onSubmit: (data: BookingFormData) => Promise<BookingSubmitResult>;
}

function ErrorAlert({ message }: { message: string }) {
  return (
    <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-6">
      <div className="flex items-start gap-3">
        <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
            clipRule="evenodd"
          />
        </svg>
        <div className="flex-1">
          <p className="text-red-400 font-medium">{message}</p>
        </div>
      </div>
    </div>
  );
}

export default function BookingForm({ tables, onSubmit }: BookingFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      duration_hours: 2,
      number_of_guests: 2,
      add_ons: [],
    },
  });

  const selectedTableId = watch("table_id");

  const onFormSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await onSubmit({ ...data, add_ons: selectedAddOns });

      if (!result.success) {
        setErrorMessage(result.error || "Booking failed. Please try again.");
      } else if (result.booking?.id) {
        router.push(`/booking-confirmation?id=${result.booking.id}`);
      }
    } catch (_error) {
      void _error;
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
      <TableSelector
        tables={tables}
        selectedId={selectedTableId}
        onChange={(id) => setValue("table_id", id)}
        error={errors.table_id?.message}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            min={today}
            {...register("booking_date")}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
          />
          {errors.booking_date && (
            <p className="text-red-400 text-sm mt-1">
              {errors.booking_date.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Time <span className="text-red-500">*</span>
          </label>
          <input
            type="time"
            {...register("booking_time")}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
          />
          {errors.booking_time && (
            <p className="text-red-400 text-sm mt-1">
              {errors.booking_time.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Number of Guests <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            max="20"
            {...register("number_of_guests", { valueAsNumber: true })}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
          />
          {errors.number_of_guests && (
            <p className="text-red-400 text-sm mt-1">
              {errors.number_of_guests.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Duration <span className="text-red-500">*</span>
          </label>
          <select
            {...register("duration_hours", { valueAsNumber: true })}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
          >
            <option value="1.5">1.5 hours</option>
            <option value="2">2 hours</option>
            <option value="3">3 hours</option>
            <option value="4">4 hours</option>
            <option value="5">5 hours</option>
            <option value="6">6 hours</option>
          </select>
          {errors.duration_hours && (
            <p className="text-red-400 text-sm mt-1">
              {errors.duration_hours.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Your Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("customer_name")}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
            placeholder="John Doe"
          />
          {errors.customer_name && (
            <p className="text-red-400 text-sm mt-1">
              {errors.customer_name.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            {...register("customer_phone")}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
            placeholder="9760245340"
          />
          {errors.customer_phone && (
            <p className="text-red-400 text-sm mt-1">
              {errors.customer_phone.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-white">
            Email <span className="text-gray-500 font-normal">(Optional)</span>
          </label>
          <input
            type="email"
            {...register("customer_email")}
            className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-white"
            placeholder="john@example.com"
          />
          {errors.customer_email && (
            <p className="text-red-400 text-sm mt-1">
              {errors.customer_email.message}
            </p>
          )}
        </div>
      </div>

      <AddOnsSelector selected={selectedAddOns} onChange={setSelectedAddOns} />

      <div>
        <label className="block text-sm font-semibold mb-2 text-white">
          Special Requests <span className="text-gray-500 font-normal">(Optional)</span>
        </label>
        <textarea
          {...register("special_requests")}
          rows={4}
          className="w-full px-4 py-3 bg-dark-card border border-gray-700 rounded-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none text-white"
          placeholder="Any special requirements or preferences?"
        />
      </div>

      {errorMessage && <ErrorAlert message={errorMessage} />}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-primary to-orange-400 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-500 hover:to-orange-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:shadow-primary/30 disabled:hover:shadow-none"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Processing...
          </span>
        ) : (
          "Confirm Booking"
        )}
      </button>

      <p className="text-center text-sm text-gray-400">
        You&apos;ll receive a WhatsApp confirmation after booking
      </p>
    </form>
  );
}
