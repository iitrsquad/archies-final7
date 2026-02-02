import { Booking, Table } from "@/types";
import { format } from "date-fns";

const RESTAURANT_WHATSAPP = "919760245340";

export function generateWhatsAppLink(booking: Booking, table: Table) {
  const formattedDate = format(new Date(booking.booking_date), "PPP");

  const addOnsText =
    booking.add_ons && booking.add_ons.length > 0
      ? `\n🎁 Add-ons: ${booking.add_ons.join(", ")}`
      : "";

  const specialRequestsText = booking.special_requests
    ? `\n📝 Special Requests: ${booking.special_requests}`
    : "";

  const message = `
Hi Archies Restro! 🎉

I just made a booking and would like to confirm:

📅 *Date:* ${formattedDate}
⏰ *Time:* ${booking.booking_time}
👥 *Guests:* ${booking.number_of_guests}
🪑 *Table/Cabin:* ${table.name}
⏱️ *Duration:* ${booking.duration_hours} hours

*Contact Details:*
Name: ${booking.customer_name}
Phone: ${booking.customer_phone}${addOnsText}${specialRequestsText}

Please confirm my booking. Thank you! 🙏
  `.trim();

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encodedMessage}`;
}
