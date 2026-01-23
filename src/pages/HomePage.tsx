import { useEffect, useState } from "react";
import { Card } from "../components/layouts/Card";
import type { Artwork } from "../types/types";
import { searchArtworks } from "../api/artwork";
import { getGallery, toggleFavorite } from "../helper/saveToGallery";
import image from "../assets/pexels-riciardus-69903.jpg";

export const HomePage = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(false);
  const [artWorks, setArtworks] = useState<Artwork[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [favorites, setFavorites] = useState<Artwork[]>([]);

  useEffect(() => {
    setFavorites(getGallery());
  }, []);
  console.log(favorites);
  useEffect(() => {
    const delay = setTimeout(() => {
      loadArtworks(1, search, true);
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  const loadArtworks = async (
    pageNumber: number,
    query?: string,
    replace = false,
  ) => {
    setLoading(true);
    try {
      const data = await searchArtworks({ page: pageNumber, search: query });

      if (replace) {
        setArtworks(data);
      } else {
        setArtworks((prev) => [...prev, ...data]);
      }

      // Update the current page state so "Load More" knows what's next
      setPage(pageNumber);

      // The Art Institute of Chicago API returns 'data'.
      // If it's empty or short, we've reached the end.
      if (data.length === 0) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const handleToggleFavorite = (art: Artwork) => {
    const updated = toggleFavorite(art);
    setFavorites(updated);
  };

  const handleLoadMore = () => {
    loadArtworks(page + 1, search);
  };

  return (
    <>
      <div className="h-96 w-full mb-12">
        <img
          className="w-full h-full object-cover object-center"
          src={image}
        ></img>
      </div>
      <div className="px-4 md:px-8 py-4 max-w-7xl mx-auto">
        <p className="pb-4">Find your things you have in mind</p>
        <input
          className="w-full border border-gray-500 rounded-lg px-3 py-2 mb-4"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          placeholder="search your favourite arts"
        ></input>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-3">
          {artWorks.map((art) => {
            // Check if this specific artwork ID exists in our favorites state
            const isSaved = favorites.some((fav) => fav.id === art.id);

            return (
              <Card
                onToggleFavorite={handleToggleFavorite}
                key={art.id}
                artwork={{ ...art, isFavorite: isSaved }} // Pass the status here!
              />
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>
    </>
  );
};
