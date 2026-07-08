export type DietaryType = "Vegetarian" | "Non-Veg";

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  price: number;
  note: string;
  dietary: DietaryType;
  hasPhoto: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  note: string;
  quantity: number;
  dietary: DietaryType;
}

export interface CategoryGroup {
  category: string;
  items: MenuItem[];
}