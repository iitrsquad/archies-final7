import { z } from "zod";

export const bookingSchema = z.object({
  table_id: z.string().uuid("Please select a table or cabin"),
  customer_name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name too long"),
  customer_phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid Indian phone number (10 digits starting with 6-9)"),
  customer_email: z.string().email("Invalid email address").optional().or(z.literal("")),
  booking_date: z.string().min(1, "Please select a date"),
  booking_time: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format"),
  number_of_guests: z
    .number()
    .min(1, "At least 1 guest required")
    .max(20, "Maximum 20 guests allowed"),
  duration_hours: z
    .number()
    .min(1.5, "Minimum booking duration is 1.5 hours")
    .max(6, "Maximum 6 hours"),
  special_requests: z.string().optional(),
  add_ons: z.array(z.string()).optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;