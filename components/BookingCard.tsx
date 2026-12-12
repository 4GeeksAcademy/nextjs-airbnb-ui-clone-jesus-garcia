"use client";

import { useState } from "react";
import { formatPrice, formatRating } from "@/lib/format";
import type { Room } from "@/types";
import { GuestStepper } from "./GuestStepper";
import { StarIcon } from "./icons/StarIcon";

type BookingCardProps = {
  room: Room;
};

export const BookingCard = ({ room }: BookingCardProps) => {
  const [guests, setGuests] = useState(room.minGuests);
  const [isRequested, setIsRequested] = useState(false);

  return (
    <aside
      aria-label="Reserva"
      className="mt-8 rounded-2xl border border-line bg-white p-4 shadow-lg md:sticky md:top-24 md:mt-6"
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-xl font-semibold text-ink">
          {formatPrice(room.pricePerNight)} €{" "}
          <span className="text-sm font-normal text-muted">por noche</span>
        </p>
        <p className="flex items-center gap-1 text-sm text-ink">
          <StarIcon className="h-3.5 w-3.5" />
          {formatRating(room.rating)}
        </p>
      </div>
      <div className="mt-4 rounded-xl border border-line p-3">
        <GuestStepper
          value={guests}
          min={room.minGuests}
          max={room.maxGuests}
          onChange={setGuests}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        Máximo {room.maxGuests} huéspedes por reserva.
      </p>
      <button
        type="button"
        disabled={isRequested}
        onClick={() => setIsRequested(true)}
        className="mt-4 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white transition hover:bg-brand-strong disabled:cursor-default disabled:bg-brand-strong"
      >
        {isRequested ? "Solicitud enviada" : "Reservar"}
      </button>
      {isRequested ? (
        <p role="status" className="mt-2 text-center text-xs text-muted">
          Te hemos reservado {guests} {guests === 1 ? "huésped" : "huéspedes"} por{" "}
          {formatPrice(room.pricePerNight)} € la noche.
        </p>
      ) : (
        <p className="mt-2 text-center text-xs text-muted">
          No se te cobrará todavía.
        </p>
      )}
    </aside>
  );
};
