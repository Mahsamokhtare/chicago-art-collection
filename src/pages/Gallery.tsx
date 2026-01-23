// import { Card } from "../components/layouts/Card";

import { useEffect, useState } from "react";
import { getGallery, toggleFavorite } from "../helper/saveToGallery";
import type { GalleryItem } from "../types/types";
import { Card } from "../components/layouts/Card";
import image from "../assets/pexels-riciardus-69903.jpg";

export const Gallery = () => {
  const [artworks, setArtworks] = useState<GalleryItem[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setArtworks(getGallery());
  }, []);

  const handleNoteChange = (id: number, newNote: string) => {
    const updatedItems = artworks.map((item) =>
      item.id === id ? { ...item, note: newNote } : item,
    );

    setArtworks(updatedItems);
    localStorage.setItem("favorites", JSON.stringify(updatedItems));
  };

  const handleDelete = (art: GalleryItem) => {
    const updated = toggleFavorite(art);
    setArtworks(updated);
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
        <p className="text-center text-3xl md:text-4xl pb-4">Your Gallery</p>

        {artworks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="text-6xl mb-4">🖼️</div>
            <h3 className="text-xl font-semibold mb-2">
              Your Gallery is Empty
            </h3>
            <p className="text-gray-600 max-w-md">
              Start exploring the Art Institute of Chicago's collection and add
              your favorite artworks to build your personal gallery.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-3">
            {artworks.map((art) => (
              <Card key={art.id} artwork={art} showFavoriteButton={false}>
                <label className="text-sm text-gray-800 pl-1">
                  Personal note
                </label>

                <textarea
                  onChange={(e) => handleNoteChange(art.id, e.target.value)}
                  rows={3}
                  value={art.note || ""}
                  placeholder="What do you love about this piece?"
                  className="border-gray-400 border w-full mt-2 p-2"
                />

                <button
                  onClick={() => handleDelete(art)}
                  className="bg-amber-800 cursor-pointer text-white w-full px-3 py-2 rounded-lg mt-3"
                >
                  Delete from Gallery
                </button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
