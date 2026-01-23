import type { artworkSchema } from "../schema/schema";
import { z } from "zod";

export type Artwork = z.infer<typeof artworkSchema>;
export type GalleryItem = Artwork & {
  note?: string;
  isFavorite: boolean;
};
