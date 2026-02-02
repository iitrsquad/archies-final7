'use client';

import { useState } from "react";

interface MenuFilterProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  category: string;
  vegetarian: boolean;
  budgetFriendly: boolean;
  hasAlcohol: boolean | null;
}

export default function MenuFilter({ onFilterChange }: MenuFilterProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    vegetarian: false,
    budgetFriendly: false,
    hasAlcohol: null,
  });

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const categories = [
    { id: "all", label: "All", icon: "🍽️" },
    { id: "food", label: "Food", icon: "🍕" },
    { id: "drinks", label: "Drinks", icon: "🥤" },
    { id: "cocktails", label: "Cocktails", icon: "🍹" },
    { id: "combos", label: "Combos", icon: "🎁" },
  ];

  return (
    <div className="bg-dark-card border border-gray-800 rounded-xl p-6 mb-8 sticky top-24 z-40">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
          Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateFilter("category", cat.id)}
              className={`px-4 py-2.5 rounded-lg font-medium transition-all flex items-center gap-2 ${
                filters.category === cat.id
                  ? "bg-primary text-dark shadow-lg shadow-primary/30"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
          Filters
        </h3>
        <div className="flex flex-wrap gap-3">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.vegetarian}
              onChange={(e) => updateFilter("vegetarian", e.target.checked)}
              className="w-4 h-4 accent-primary cursor-pointer"
            />
            <span className="text-sm text-gray-300 group-hover:text-white transition">
              🌱 Vegetarian Only
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.budgetFriendly}
              onChange={(e) => updateFilter("budgetFriendly", e.target.checked)}
              className="w-4 h-4 accent-primary cursor-pointer"
            />
            <span className="text-sm text-gray-300 group-hover:text-white transition">
              💰 Budget Friendly
            </span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.hasAlcohol === true}
              onChange={(e) =>
                updateFilter("hasAlcohol", e.target.checked ? true : null)
              }
              className="w-4 h-4 accent-primary cursor-pointer"
            />
            <span className="text-sm text-gray-300 group-hover:text-white transition">
              🍷 Alcoholic
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
