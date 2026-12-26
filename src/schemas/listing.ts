import { z } from "zod";

export const listingSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  location: z.string().min(1),
  pricePerNight: z.number().nonnegative(),
  rating: z.number().min(0).max(5),
  category: z.string().min(1),
  images: z.array(z.string().url()).min(1),
});

export const listingsResponseSchema = z.array(listingSchema);

export type Listing = z.infer<typeof listingSchema>;