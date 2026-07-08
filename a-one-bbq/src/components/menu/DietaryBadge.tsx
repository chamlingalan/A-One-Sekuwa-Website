import type { DietaryType } from "@/types";
import Badge from "@/components/ui/Badge";

interface DietaryBadgeProps {
  dietary: DietaryType;
}

export default function DietaryBadge({ dietary }: DietaryBadgeProps) {
  return (
    <Badge variant={dietary === "Vegetarian" ? "veg" : "nonveg"}>
      {dietary === "Vegetarian" ? "Veg" : "Non-Veg"}
    </Badge>
  );
}