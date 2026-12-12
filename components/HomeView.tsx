"use client";

import { useState } from "react";
import { useListings } from "@/hooks/useListings";
import { matchesQuery } from "@/lib/filter";
import type { CategoryId } from "@/types";
import { BottomTabBar } from "./BottomTabBar";
import { CategoryFilters } from "./CategoryFilters";
import { EmptyState } from "./EmptyState";
import { ListingGrid } from "./ListingGrid";
import { ListingGridSkeleton } from "./ListingGridSkeleton";
import { Navbar } from "./Navbar";
import { SearchBar } from "./SearchBar";
import { SectionHeader } from "./SectionHeader";

export const HomeView = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId>("todas");
  const { rooms, isLoading } = useListings();

  const visibleRooms = rooms.filter(
    (room) =>
      (category === "todas" || room.category === category) &&
      matchesQuery(room, query),
  );
  const hasFilters = query.trim() !== "" || category !== "todas";
  const resultsLabel = `${visibleRooms.length} ${
    visibleRooms.length === 1 ? "alojamiento" : "alojamientos"
  } ${hasFilters ? "para tu búsqueda" : "disponibles"}`;

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <Navbar>
        <SearchBar value={query} onChange={setQuery} />
      </Navbar>
      <div className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4">
          <CategoryFilters active={category} onChange={setCategory} />
        </div>
      </div>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader
          title="Alojamientos disponibles"
          subtitle={isLoading ? "Cargando alojamientos…" : resultsLabel}
          action={{ label: "Ver todos los alojamientos", href: "/catalog" }}
        />
        <div className="mt-4">
          {isLoading ? (
            <ListingGridSkeleton />
          ) : visibleRooms.length > 0 ? (
            <ListingGrid listings={visibleRooms} />
          ) : (
            <EmptyState
              title="Sin resultados"
              description="Prueba con otra categoría o busca por otro destino."
              action={{ label: "Ver todo el catálogo", href: "/catalog" }}
            />
          )}
        </div>
      </main>
      <BottomTabBar />
    </div>
  );
};
