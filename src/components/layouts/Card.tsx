import type { Artwork, GalleryItem } from "../../types/types";

type Props = {
  artwork: Artwork | GalleryItem;
  onToggleFavorite?: (art: Artwork) => void;
  showFavoriteButton?: boolean;
  children?: React.ReactNode;
};

export const Card = ({
  artwork,
  onToggleFavorite,
  showFavoriteButton = true,
  children,
}: Props) => {
  const imageUrl = artwork.image_id
    ? `https://www.artic.edu/iiif/2/${artwork.image_id}/full/843,/0/default.jpg`
    : "/placeholder.png";
  const favoriteStatus = "isFavorite" in artwork ? artwork.isFavorite : false;
  return (
    <>
      <div className="cursor-pointer group bg-white shadow-md overflow-hidden rounded-lg">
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
            {artwork.artist_title == null ? (
              <p className="text-gray-600 line-clamp-1">unknown</p>
            ) : (
              <p className="text-gray-600 line-clamp-1">
                {artwork.artist_title}
              </p>
            )}

            {artwork.date_display === "" ? (
              <p className="text-gray-600 line-clamp-1">unknown</p>
            ) : (
              <p className="text-gray-600 line-clamp-1">
                {artwork.date_display}
              </p>
            )}
          </div>
          <div>
            {showFavoriteButton && (
              <button
                className="bg-amber-800 cursor-pointer text-white w-full px-3 py-2 rounded-lg mt-3"
                onClick={() => onToggleFavorite?.(artwork)}
              >
                <i
                  className={
                    favoriteStatus
                      ? "fa-solid fa-heart pr-3"
                      : "fa-regular fa-heart pr-3"
                  }
                />
                {favoriteStatus ? "Added" : "Add to Gallery"}
              </button>
            )}
            {children && (
              <div className="mt-2 border-t pt-4 border-gray-300">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
