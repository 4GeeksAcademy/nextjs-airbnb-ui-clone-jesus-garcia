import type { Room } from "@/types";

const priceFormatter = new Intl.NumberFormat("es-ES");

export const formatPrice = (value: number) => priceFormatter.format(value);

export const formatRating = (value: number) => value.toFixed(2).replace(".", ",");

const plural = (value: number, singular: string, pluralForm: string) =>
  `${value} ${value === 1 ? singular : pluralForm}`;

export const formatRoomSpecs = (room: Room) =>
  [
    plural(room.maxGuests, "huésped", "huéspedes"),
    plural(room.bedrooms, "dormitorio", "dormitorios"),
    plural(room.beds, "cama", "camas"),
    plural(room.baths, "baño", "baños"),
  ].join(" · ");
