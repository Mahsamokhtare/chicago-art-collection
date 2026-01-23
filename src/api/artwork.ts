import axios from "axios";
import { ArtworkResponseSchema } from "../schema/schema";

export const api = axios.create({
  baseURL: "https://api.artic.edu/api/v1",
});
type FetchArtworksParams = {
  page?: number;
  search?: string;
};

export async function searchArtworks({
  page = 1,
  search,
}: FetchArtworksParams) {
  try {
    const res = await api.get("/artworks/search", {
      params: {
        q: search,
        fields: "id,title,artist_title,date_display,image_id",
        page,
      },
    });

    const searchData = ArtworkResponseSchema.parse(res.data);
    return searchData.data;
  } catch (error) {
    console.error("Invalid artwork data or API error:", error);
    throw new Error("Failed to fetch artworks");
  }
}
