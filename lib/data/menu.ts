import { MenuItem } from "@/types";

export async function getMenuItems(category?: string) {
  try {
    const params = category && category !== "all" ? `?category=${category}` : "";
    const res = await fetch(`/api/menu${params}`, { cache: "no-store" });

    if (!res.ok) {
      const errorBody = await res.json().catch(() => ({}));
      console.error("Error fetching menu:", errorBody);
      return [];
    }

    const { data } = await res.json();
    return (data || []) as MenuItem[];
  } catch (error) {
    console.error("Menu fetch error:", error);
    return [];
  }
}
