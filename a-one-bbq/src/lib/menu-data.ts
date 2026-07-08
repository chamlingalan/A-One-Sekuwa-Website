import type { MenuItem, CategoryGroup } from "@/types";

export const menuItems: MenuItem[] = [
  { id: "chowmein-buff", category: "Chowmein", name: "Buff Chowmein", price: 150, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "chowmein-chicken", category: "Chowmein", name: "Chicken Chowmein", price: 150, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "chowmein-veg", category: "Chowmein", name: "Veg Chowmein", price: 100, note: "", dietary: "Vegetarian", hasPhoto: true },

  { id: "momo-chicken", category: "Momo", name: "Chicken Momo", price: 130, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "momo-buff", category: "Momo", name: "Buff Momo", price: 120, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "momo-fry-chicken", category: "Momo", name: "Fry Chicken Momo", price: 140, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "momo-fry-buff", category: "Momo", name: "Fry Buff Momo", price: 130, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "momo-pork", category: "Momo", name: "Pork Momo", price: 130, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "momo-fry-pork", category: "Momo", name: "Fry Pork Momo", price: 140, note: "", dietary: "Non-Veg", hasPhoto: true },

  { id: "sekuwa-buff", category: "Sekuwa", name: "Buff Sekuwa", price: 200, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "sekuwa-pork", category: "Sekuwa", name: "Pork Sekuwa", price: 200, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "sekuwa-chicken", category: "Sekuwa", name: "Chicken Sekuwa", price: 650, note: "per kg", dietary: "Non-Veg", hasPhoto: true },

  { id: "biryani-chicken-half", category: "Biryani", name: "Chicken Biryani (Half)", price: 180, note: "Half Portion", dietary: "Non-Veg", hasPhoto: true },
  { id: "biryani-chicken-full", category: "Biryani", name: "Chicken Biryani (Full)", price: 270, note: "Full Portion", dietary: "Non-Veg", hasPhoto: true },

  { id: "main-veg-fry-rice", category: "Main Course", name: "Veg Fry Rice", price: 100, note: "", dietary: "Vegetarian", hasPhoto: true },
  { id: "main-chicken-fry-rice", category: "Main Course", name: "Chicken Fry Rice", price: 150, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "main-buff-fry-rice", category: "Main Course", name: "Buff Fry Rice", price: 150, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "main-pork-fry-rice", category: "Main Course", name: "Pork Fry Rice", price: 150, note: "", dietary: "Non-Veg", hasPhoto: true },

  { id: "sausage-buff", category: "Sausage", name: "Buff Sausage", price: 30, note: "", dietary: "Non-Veg", hasPhoto: true },
  { id: "sausage-chicken", category: "Sausage", name: "Chicken Sausage", price: 35, note: "", dietary: "Non-Veg", hasPhoto: true },

  { id: "others-chicken-roast", category: "Others", name: "Chicken Roast", price: 249, note: "", dietary: "Non-Veg", hasPhoto: false },
  { id: "others-sadeko-peanuts", category: "Others", name: "Sadeko Peanuts", price: 99, note: "", dietary: "Vegetarian", hasPhoto: false },
];

export function getCategoryGroups(): CategoryGroup[] {
  const groups = new Map<string, MenuItem[]>();
  for (const item of menuItems) {
    if (!groups.has(item.category)) {
      groups.set(item.category, []);
    }
    groups.get(item.category)!.push(item);
  }
  return Array.from(groups.entries()).map(([category, items]) => ({
    category,
    items,
  }));
}

export function getCategoryImage(category: string): string {
  const map: Record<string, string> = {
    Chowmein: "/images/menu/chowmein.jpg",
    Momo: "/images/menu/momo.jpg",
    Sekuwa: "/images/menu/sekuwa.jpg",
    Biryani: "/images/menu/biryani.jpg",
    "Main Course": "/images/menu/fry-rice.jpg",
    Sausage: "/images/menu/sausage.jpg",
    Others: "/images/menu/others.jpg",
  };
  return map[category] || "/images/menu/default.jpg";
}