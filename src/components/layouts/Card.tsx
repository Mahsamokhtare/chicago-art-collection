import { useState } from "react";
import type { Artwork } from "../../types/types";

type Props = {
  artwork: Artwork;
  onSelect?: (art: Artwork) => void;
};

export const Card = ({ artwork, onSelect }: Props) => {
  const [isAdded, setAdded] = useState(false);
  const imageUrl = artwork.image_id
    ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
    : "/placeholder.png";
  return (
    <>
      <div
        onClick={() => onSelect?.(artwork)}
        className="cursor-pointer group bg-white shadow-md overflow-hidden rounded-lg"
      >
        <div className=" h-96 w-full overflow-hidden bg-gray-100">
          <img
            src={imageUrl}
            alt={artwork.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-evenly px-4 py-6 gap-4">
          <div className="space-y-2">
            <p className="text-2xl font-bold line-clamp-1">{artwork.title}</p>
            <p className="text-gray-600 line-clamp-1">{artwork.artist_title}</p>
            <p className="text-gray-600 line-clamp-1">{artwork.date_display}</p>
          </div>
          <div>
            <button
              onClick={() => setAdded(!isAdded)}
              className="cursor-pointer bg-amber-800 text-center text-white w-full px-3 py-2 rounded-lg"
            >
              <i
                className={
                  !isAdded
                    ? "fa-regular fa-heart pr-3"
                    : "fa-solid fa-heart pr-3 text-white"
                }
              ></i>
              {!isAdded ? "Add to Gallery" : "Added to Gallery"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
