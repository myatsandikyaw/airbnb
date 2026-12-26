import { z } from "zod";

export const searchParamsSchema = z.object({
  location: z.string().trim().optional(),
  category: z.string().trim().optional(),
  guests: z.coerce.number().int().min(1).max(16).optional(),
});

export type SearchParams = z.infer<typeof searchParamsSchema>;