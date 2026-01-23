import type { Artwork, GalleryItem } from "../types/types";
const STORAGE_KEY = "favorites";

export const toggleFavorite = (artwork: Artwork): GalleryItem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  let favorites: GalleryItem[] = stored ? JSON.parse(stored) : [];

  const exists = favorites.some((item) => item.id === artwork.id);

  if (exists) {
    favorites = favorites.filter((item) => item.id !== artwork.id);
  } else {
    const newItem: GalleryItem = {
      ...artwork,
      isFavorite: true,
      note: "",
    };
    favorites.push(newItem);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  return favorites;
};

export const getGallery = (): GalleryItem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as GalleryItem[]) : [];
};
// export const updateGalleryNote = (id: number, note: string) => {
//   const favorites: GalleryItem[] = getGallery();
//   const updated = favorites.map((item) =>
//     item.id === id ? { ...item, note } : item,
//   );
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
//   return updated;
// };
