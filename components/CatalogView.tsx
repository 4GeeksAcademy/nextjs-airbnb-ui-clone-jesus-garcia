"use client";

import { useState } from "react";
import { useListings } from "@/hooks/useListings";
import { sortByPrice } from "@/lib/filter";
import type { SortOrder } from "@/types";
import { BottomTabBar } from "./BottomTabBar";
import { EmptyState } from "./EmptyState";
import { ListingGrid } from "./ListingGrid";
import { ListingGridSkeleton } from "./ListingGridSkeleton";
import { MapPlaceholder } from "./MapPlaceholder";
import { Navbar } from "./Navbar";
import { ResultsHeader } from "./ResultsHeader";
import { SearchSummary } from "./SearchSummary";

export const CatalogView = () => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const { rooms, isLoading } = useListings();
  const sortedRooms = sortByPrice(rooms, sortOrder);

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <Navbar>
        <SearchSummary location="Mijas, España" dates="1-3 ene · 2 huéspedes" />
      </Navbar>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <ResultsHeader
          count={sortedRooms.length}
          isLoading={isLoading}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
        <div className="mt-5 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-8">
          <div>
            {isLoading ? (
              <ListingGridSkeleton columns={3} />
            ) : sortedRooms.length > 0 ? (
              <ListingGrid listings={sortedRooms} columns={3} />
            ) : (
              <EmptyState
                title="Sin alojamientos"
                description="No hay alojamientos disponibles en este momento."
              />
            )}
          </div>
          <MapPlaceholder />
        </div>
      </main>
      <BottomTabBar />
    </div>
  );
};
