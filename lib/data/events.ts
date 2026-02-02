import { Event } from "@/types";

async function fetchEvents(params: string) {
  const res = await fetch(`/api/events${params}`, { cache: "no-store" });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    console.error("Error fetching events:", errorBody);
    return [] as Event[];
  }

  const { data } = await res.json();
  return (data || []) as Event[];
}

export async function getUpcomingEvents() {
  try {
    return await fetchEvents("?scope=upcoming");
  } catch (error) {
    console.error("Events fetch error:", error);
    return [] as Event[];
  }
}

export async function getAllEvents() {
  try {
    return await fetchEvents("");
  } catch (error) {
    console.error("Events fetch error:", error);
    return [] as Event[];
  }
}
