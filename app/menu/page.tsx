'use client';

import { useCallback, useEffect, useState } from "react";
import { MenuItem } from "@/types";
import MenuCard from "@/components/ui/MenuCard";
import MenuFilter, { FilterState } from "@/components/sections/MenuFilter";
import { getMenuItems } from "@/lib/data/menu";
import Link from "next/link";

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMenu = useCallback(async () => {
    const data = await getMenuItems();
    setItems(data);
    setFilteredItems(data);
    setLoading(false);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  function handleFilterChange(filters: FilterState) {
    let filtered = items;

    if (filters.category !== "all") {
      filtered = filtered.filter((item) => item.category === filters.category);
    }

    if (filters.vegetarian) {
      filtered = filtered.filter((item) => item.is_vegetarian);
    }

    if (filters.budgetFriendly) {
      filtered = filtered.filter((item) => item.is_budget_friendly);
    }

    if (filters.hasAlcohol !== null) {
      filtered = filtered.filter((item) => item.has_alcohol === filters.hasAlcohol);
    }

    setFilteredItems(filtered);
  }

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400 text-lg">Loading delicious menu...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!loading && items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="text-2xl font-semibold mb-2">Menu Coming Soon</h2>
          <p className="text-gray-400 mb-8">We&apos;re updating our menu. Check back soon!</p>
          <Link
            href="/"
            className="inline-block bg-primary text-dark px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Our <span className="text-primary">Menu</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Discover our carefully curated selection of food and drinks
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <MenuFilter onFilterChange={handleFilterChange} />
          </div>

          <div className="lg:col-span-3">
            {filteredItems.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">
                  No items match your filters
                </h3>
                <p className="text-gray-400">Try adjusting your selection</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-6">
                  <p className="text-gray-400">
                    Showing{" "}
                    <span className="text-white font-semibold">
                      {filteredItems.length}
                    </span>{" "}
                    items
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredItems.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
