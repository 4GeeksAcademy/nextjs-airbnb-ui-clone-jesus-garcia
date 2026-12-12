"use client";

import Link from "next/link";
import { useRoom } from "@/hooks/useRoom";
import { AmenitiesGrid } from "./AmenitiesGrid";
import { BookingCard } from "./BookingCard";
import { HostRow } from "./HostRow";
import { RatingSummary } from "./RatingSummary";
import { RoomDetailSkeleton } from "./RoomDetailSkeleton";
import { RoomGallery } from "./RoomGallery";
import { RoomHeader } from "./RoomHeader";
import { RoomNotFound } from "./RoomNotFound";

type RoomDetailProps = {
  roomId: string;
};

export const RoomDetail = ({ roomId }: RoomDetailProps) => {
  const { room, isLoading } = useRoom(roomId);

  if (isLoading) return <RoomDetailSkeleton />;
  if (!room) return <RoomNotFound />;

  return (
    <div className="min-h-screen bg-white pb-10">
      <RoomGallery photos={room.gallery} title={room.title} />
      <nav aria-label="Migas de pan" className="mx-auto hidden max-w-7xl px-6 pt-6 md:block">
        <Link href="/catalog" className="text-sm text-muted transition hover:text-ink hover:underline">
          ← Volver al catálogo
        </Link>
      </nav>
      <div className="mx-auto mt-6 max-w-7xl px-4 md:grid md:grid-cols-[minmax(0,1fr)_360px] md:items-start md:gap-10 md:px-6">
        <div>
          <RoomHeader room={room} />
          <RatingSummary
            rating={room.rating}
            reviewCount={room.reviewCount}
            isGuestFavorite={room.isGuestFavorite}
          />
          <HostRow host={room.host} />
          <AmenitiesGrid amenities={room.amenities} />
        </div>
        <BookingCard room={room} />
      </div>
    </div>
  );
};
