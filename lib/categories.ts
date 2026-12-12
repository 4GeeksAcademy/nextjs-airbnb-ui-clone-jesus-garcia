import type { CategoryId } from "@/types";

export type Category = {
  id: CategoryId;
  label: string;
  icon: string;
};

export const categories: Category[] = [
  { id: "todas", label: "Todo", icon: "🏠" },
  { id: "playa", label: "Playa", icon: "🏖️" },
  { id: "mansiones", label: "Mansiones", icon: "🏛️" },
  { id: "tendencias", label: "Tendencias", icon: "🔥" },
  { id: "cabanas", label: "Cabañas", icon: "🌲" },
  { id: "piscinas", label: "Piscinas", icon: "🏊" },
  { id: "vistas", label: "Vistas", icon: "🌅" },
];
