export type TableType = "table" | "cabin" | "bar";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type MenuCategory = "food" | "drinks" | "cocktails" | "combos";

export interface Table {
  id: string;
  name: string;
  type: TableType;
  capacity: number;
  is_active: boolean;
  price_per_hour: number | null;
  description: string | null;
  image_url: string | null;
  features: string[];
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  table_id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  booking_date: string;
  booking_time: string;
  duration_hours: number;
  number_of_guests: number;
  status: BookingStatus;
  special_requests: string | null;
  add_ons: string[];
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string | null;
  price: number;
  is_vegetarian: boolean;
  has_alcohol: boolean;
  is_budget_friendly: boolean;
  image_url: string | null;
  tags: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string | null;
  event_date: string;
  event_time: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}