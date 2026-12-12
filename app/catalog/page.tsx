import type { Metadata } from "next";
import { CatalogView } from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Catálogo de alojamientos",
  description:
    "Resultados de alojamientos con orden por precio y vista de mapa.",
};

export default function CatalogPage() {
  return <CatalogView />;
}
