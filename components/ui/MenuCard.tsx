import Image from "next/image";
import { MenuItem } from "@/types";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="bg-dark-card border border-gray-800 rounded-xl overflow-hidden hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20 group">
      <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {item.category === "food"
              ? "🍽️"
              : item.category === "drinks"
                ? "🥤"
                : item.category === "cocktails"
                  ? "🍹"
                  : "🍕"}
          </div>
        )}

        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase text-primary">
          {item.category}
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-white group-hover:text-primary transition">
            {item.name}
          </h3>
          <span className="text-primary font-bold text-xl whitespace-nowrap ml-2">
            ₹{item.price}
          </span>
        </div>

        {item.description && (
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">
            {item.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {item.is_vegetarian && (
            <span className="text-xs px-2.5 py-1 bg-green-900/30 text-green-400 rounded-full border border-green-700/50 flex items-center gap-1">
              <span>🌱</span> Veg
            </span>
          )}
          {item.is_budget_friendly && (
            <span className="text-xs px-2.5 py-1 bg-yellow-900/30 text-yellow-400 rounded-full border border-yellow-700/50 flex items-center gap-1">
              <span>💰</span> Budget
            </span>
          )}
          {item.has_alcohol && (
            <span className="text-xs px-2.5 py-1 bg-purple-900/30 text-purple-400 rounded-full border border-purple-700/50 flex items-center gap-1">
              <span>🍷</span> Alcoholic
            </span>
          )}
          {item.tags?.slice(0, 2).map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 bg-primary/10 text-primary rounded-full border border-primary/30"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}