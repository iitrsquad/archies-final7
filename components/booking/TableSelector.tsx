'use client';

import { Table } from "@/types";

interface TableSelectorProps {
  tables: Table[];
  selectedId: string;
  onChange: (id: string) => void;
  error?: string;
}

export default function TableSelector({
  tables,
  selectedId,
  onChange,
  error,
}: TableSelectorProps) {
  const groupedTables = {
    table: tables.filter((t) => t.type === "table"),
    cabin: tables.filter((t) => t.type === "cabin"),
    bar: tables.filter((t) => t.type === "bar"),
  };

  return (
    <div>
      <label className="block text-sm font-semibold mb-4 text-white">
        Select Your Spot <span className="text-red-500">*</span>
      </label>

      {groupedTables.table.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm text-gray-400 mb-3 uppercase tracking-wide">
            Regular Tables
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {groupedTables.table.map((table) => (
              <button
                key={table.id}
                type="button"
                onClick={() => onChange(table.id)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedId === table.id
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-gray-700 hover:border-primary/50 bg-dark-card"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-white">{table.name}</div>
                  <div className="text-xs text-gray-400">
                    <span className="inline-flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                      {table.capacity}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  Capacity: Up to {table.capacity} guests
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {groupedTables.cabin.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm text-gray-400 mb-3 uppercase tracking-wide">
            Private Cabins
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {groupedTables.cabin.map((cabin) => (
              <button
                key={cabin.id}
                type="button"
                onClick={() => onChange(cabin.id)}
                className={`p-5 rounded-lg border-2 text-left transition-all ${
                  selectedId === cabin.id
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-gray-700 hover:border-primary/50 bg-dark-card"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold text-lg text-white">
                    {cabin.name}
                  </div>
                  {cabin.price_per_hour && cabin.price_per_hour > 0 && (
                    <div className="text-right">
                      <div className="text-primary font-bold text-lg">
                        ₹{cabin.price_per_hour}
                      </div>
                      <div className="text-xs text-gray-400">per hour</div>
                    </div>
                  )}
                </div>
                {cabin.description && (
                  <div className="text-sm text-gray-400 mb-3">
                    {cabin.description}
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                  <span>Up to {cabin.capacity} guests</span>
                </div>
                {cabin.features && cabin.features.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {cabin.features.map((feature, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-gray-800 rounded-full text-gray-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {groupedTables.bar.length > 0 && (
        <div>
          <h3 className="text-sm text-gray-400 mb-3 uppercase tracking-wide">
            Bar Counter
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {groupedTables.bar.map((seat) => (
              <button
                key={seat.id}
                type="button"
                onClick={() => onChange(seat.id)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedId === seat.id
                    ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                    : "border-gray-700 hover:border-primary/50 bg-dark-card"
                }`}
              >
                <div className="font-semibold text-white mb-1">{seat.name}</div>
                <div className="text-xs text-gray-400">Direct bar service</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="mt-3 p-3 bg-red-900/20 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}