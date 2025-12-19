// lib/icons.ts
export const iconMap: { [key: string]: string } = {
  utensils: "🍽️",
  bus: "🚌",
  home: "🏠",
  zap: "⚡",
  "shopping-bag": "🛍️",
  activity: "📊",
  film: "🎬",
  briefcase: "💼",
  gift: "🎁",
  "trending-up": "📈",
  car: "🚗",
};

export function getIcon(iconName: string | null): string {
  if (!iconName) return "📁";
  const validIcons = [
    "utensils",
    "bus",
    "home",
    "zap",
    "shopping-bag",
    "activity",
    "film",
    "briefcase",
    "gift",
    "trending-up",
    "car"
  ];
  return validIcons.includes(iconName) ? iconMap[iconName] || "📁" : iconName;
}
