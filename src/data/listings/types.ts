export type Region =
  | "Pattaya"
  | "Manila"
  | "Bangkok"
  | "Tokyo"
  | "Chiang Mai"
  | "Sydney"
  | "Montreal"
  | "Paris";

export type Place =
  | "Pattaya"
  | "Makati"
  | "BGC"
  | "Poblacion"
  | "Mandaluyong"
  | "Pasay"
  | "Ortigas"
  | "Watthana"
  | "Khet Phra Nakhon"
  | "Bang Rak"
  | "Khet Khlong Toei"
  | "Tokyo"
  | "Amphoe Mueang Chiang Mai"
  | "Sydney"
  | "Ville-Marie"
  | "Vieux-Montréal"
  | "Griffintown"
  | "Plateau-Mont-Royal"
  | "Paris";

export interface ListingItem {
  originalPricePerNight: number | undefined;
  id: string;
  title: string;
  place: Place;
  region: Region;
  priceText: string;
  rating: number;
  image: string;
  isGuestFavorite?: boolean;
  isFeaturedHotel?: boolean;

  images?: string[];
  pricePerNight?: number;
  propertyType?: string;
  guests?: number;
  bedrooms?: number;
  beds?: number;
  baths?: number;
  priceBadgeText?: string;
  hostName?: string;
  description?: string;
}

export interface ListingSection {
  id: string;
  title: string;
  subtitle?: string;
  region: Region;
  items: ListingItem[];
}

export interface DestinationItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  query: string;
}