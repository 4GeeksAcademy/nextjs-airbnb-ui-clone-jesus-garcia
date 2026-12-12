import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

export const metadata: Metadata = {
  title: "Alojamientos únicos",
  description:
    "Busca alojamientos por destino, filtra por categoría y descubre tu próxima estancia.",
};

export default function HomePage() {
  return <HomeView />;
}
