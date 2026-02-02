'use client';

const addOns = [
  { id: "birthday", label: "Birthday Setup", icon: "🎂", description: "Cake + decorations" },
  { id: "candle_light", label: "Candle Light Dinner", icon: "🕯️", description: "Romantic ambiance" },
  { id: "music", label: "Bluetooth Speaker", icon: "🎵", description: "Control your music" },
  { id: "decoration", label: "Special Decoration", icon: "🎈", description: "Custom setup" },
];

interface AddOnsSelectorProps {
  selected: string[];
  onChange: (selected: string[]) => void;
}

export default function AddOnsSelector({ selected, onChange }: AddOnsSelectorProps) {
  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div>
      <label className="block text-sm font-semibold mb-4 text-white">
        Add-ons <span className="text-gray-500 font-normal">(Optional)</span>
      </label>
      <div className="grid grid-cols-2 gap-3">
        {addOns.map((addon) => (
          <button
            key={addon.id}
            type="button"
            onClick={() => toggle(addon.id)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selected.includes(addon.id)
                ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                : "border-gray-700 hover:border-primary/50 bg-dark-card"
            }`}
          >
            <div className="text-3xl mb-2">{addon.icon}</div>
            <div className="font-semibold text-sm text-white mb-1">
              {addon.label}
            </div>
            <div className="text-xs text-gray-400">{addon.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
}