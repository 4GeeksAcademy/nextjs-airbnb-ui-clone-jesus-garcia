export type CategoryId =
  | "todas"
  | "playa"
  | "mansiones"
  | "tendencias"
  | "cabanas"
  | "piscinas"
  | "vistas";

export type ListingCategory = Exclude<CategoryId, "todas">;

export type PhotoTone =
  | "sunset"
  | "sea"
  | "forest"
  | "sand"
  | "lavender"
  | "stone"
  | "mint"
  | "dusk";

export type AmenityIcon =
  | "wifi"
  | "kitchen"
  | "pool"
  | "parking"
  | "tv"
  | "ac"
  | "washer"
  | "workspace";

export type SortOrder = "asc" | "desc";

export type IconProps = {
  className?: string;
};

export interface Amenity {
  id: string;
  label: string;
  icon: AmenityIcon;
}

export interface Host {
  name: string;
  initials: string;
  yearsHosting: number;
  isSuperhost: boolean;
}

export interface Listing {
  id: string;
  title: string;
  location: string;
  category: ListingCategory;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  photoTone: PhotoTone;
  isGuestFavorite: boolean;
}

export interface Room extends Listing {
  roomType: string;
  summary: string;
  minGuests: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  gallery: PhotoTone[];
  amenities: Amenity[];
  host: Host;
}
