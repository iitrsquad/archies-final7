'use server';

import { supabaseAdmin } from "@/lib/supabase/server";
import { BookingFormData } from "@/lib/validations/booking";
import { revalidatePath } from "next/cache";

export async function createBooking(data: BookingFormData) {
  try {
    if (!data.table_id || !data.customer_name || !data.customer_phone) {
      return {
        success: false,
        error: "Please fill in all required fields.",
      };
    }

    const { data: existingBookings, error: checkError } = await supabaseAdmin
      .from("bookings")
      .select("*")
      .eq("table_id", data.table_id)
      .eq("booking_date", data.booking_date)
      .in("status", ["pending", "confirmed"]);

    if (checkError) {
      console.error("Error checking bookings:", checkError);
      return {
        success: false,
        error: "Unable to check availability. Please try again.",
      };
    }

    const requestedTime = new Date(`2000-01-01T${data.booking_time}`);
    const requestedEndTime = new Date(
      requestedTime.getTime() + data.duration_hours * 60 * 60 * 1000
    );

    const hasConflict = existingBookings?.some((booking) => {
      const bookingTime = new Date(`2000-01-01T${booking.booking_time}`);
      const bookingEndTime = new Date(
        bookingTime.getTime() + booking.duration_hours * 60 * 60 * 1000
      );

      return (
        (requestedTime >= bookingTime && requestedTime < bookingEndTime) ||
        (requestedEndTime > bookingTime && requestedEndTime <= bookingEndTime) ||
        (requestedTime <= bookingTime && requestedEndTime >= bookingEndTime)
      );
    });

    if (hasConflict) {
      return {
        success: false,
        error:
          "This time slot is already booked. Please choose a different time or table.",
      };
    }

    const { data: table, error: tableError } = await supabaseAdmin
      .from("tables")
      .select("capacity, name")
      .eq("id", data.table_id)
      .single();

    if (tableError) {
      console.error("Error fetching table:", tableError);
      return {
        success: false,
        error: "Invalid table selection. Please refresh and try again.",
      };
    }

    if (table && data.number_of_guests > table.capacity) {
      return {
        success: false,
        error: `${table.name} can accommodate maximum ${table.capacity} guests. Please select a different table or reduce the number of guests.`,
      };
    }

    const bookingDate = new Date(data.booking_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (bookingDate < today) {
      return {
        success: false,
        error: "Cannot book for past dates. Please select a future date.",
      };
    }

    const { data: booking, error: insertError } = await supabaseAdmin
      .from("bookings")
      .insert({
        table_id: data.table_id,
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        customer_email: data.customer_email || null,
        booking_date: data.booking_date,
        booking_time: data.booking_time,
        duration_hours: data.duration_hours,
        number_of_guests: data.number_of_guests,
        special_requests: data.special_requests || null,
        add_ons: data.add_ons || [],
        status: "pending",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Booking creation error:", insertError);
      return {
        success: false,
        error: "Failed to create booking. Please try again or contact us directly.",
      };
    }

    revalidatePath("/book");
    revalidatePath("/");

    return {
      success: true,
      booking,
    };
  } catch (error) {
    console.error("Unexpected booking error:", error);
    return {
      success: false,
      error:
        "An unexpected error occurred. Please try again or contact us at +91-97602-45340.",
    };
  }
}

export async function getAvailableTables() {
  try {
    const { data, error } = await supabaseAdmin
      .from("tables")
      .select("*")
      .eq("is_active", true)
      .order("type")
      .order("capacity");

    if (error) {
      console.error("Error fetching tables:", error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error("Error in getAvailableTables:", error);
    return [];
  }
}
