import { z } from "zod";

export const artworkSchema = z.object({
  id: z.number(),
  title: z.string(),
  artist_title: z.string().nullable(),
  date_display: z.string().nullable(),
  image_id: z.string().nullable(),
});

export const ArtworkResponseSchema = z.object({
  data: z.array(artworkSchema),
});
