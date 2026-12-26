import { BANGKOK_LISTINGS } from "./bangkok";
import { CHIANG_MAI_LISTINGS } from "./chiang-mai";
import { MANILA_LISTINGS } from "./manila";
import { MONTREAL_LISTINGS } from "./montreal";
import { PARIS_LISTINGS } from "./paris";
import { PATTAYA_LISTINGS } from "./pattaya";
import { SYDNEY_LISTINGS } from "./sydney";
import { TOKYO_LISTINGS } from "./tokyo";
import type { ListingItem, ListingSection, Place, Region } from "./types";

export const ALL_LISTINGS: ListingItem[] = [
  ...PATTAYA_LISTINGS,
  ...MANILA_LISTINGS,
  ...BANGKOK_LISTINGS,
  ...TOKYO_LISTINGS,
  ...CHIANG_MAI_LISTINGS,
  ...SYDNEY_LISTINGS,
  ...MONTREAL_LISTINGS,
  ...PARIS_LISTINGS,
];

export const LISTING_SECTIONS: ListingSection[] = [
  { id: "pattaya", title: "Places to stay in Pattaya", region: "Pattaya", items: PATTAYA_LISTINGS },
  { id: "manila", title: "Popular homes in Manila", region: "Manila", items: MANILA_LISTINGS },
  { id: "bangkok", title: "Popular homes in Bangkok", region: "Bangkok", items: BANGKOK_LISTINGS },
  { id: "tokyo", title: "Homes in Tokyo", region: "Tokyo", items: TOKYO_LISTINGS },
  { id: "chiang-mai", title: "Stay in Chiang Mai", region: "Chiang Mai", items: CHIANG_MAI_LISTINGS },
  { id: "sydney", title: "Check out homes in Sydney", region: "Sydney", items: SYDNEY_LISTINGS },
  { id: "montreal", title: "Stay in Downtown Montreal", region: "Montreal", items: MONTREAL_LISTINGS },
  {
    id: "paris",
    title: "Great hotels in Paris",
    subtitle: "Plus, get Airbnb credit when you stay at a featured hotel.",
    region: "Paris",
    items: PARIS_LISTINGS,
  },
];

export function getListingsByPlace(place: Place): ListingItem[] {
  return ALL_LISTINGS.filter((item) => item.place === place);
}

export function getListingsByRegion(region: Region): ListingItem[] {
  return ALL_LISTINGS.filter((item) => item.region === region);
}