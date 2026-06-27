import { useDispatch, useSelector } from "react-redux";
import { CDN_URL } from "../utils/constats";
import {
  addFavoritesRestaurants,
  removeFavoriteRestaurants,
} from "../utils/favoritesSlice";

const RestAurentCard = ({ restData, showRemoveButton = false }) => {
  const { name, cuisines, avgRating, sla, cloudinaryImageId } = restData?.info;

  // console.log("🧨🧨restData", restData);

  const dispatch = useDispatch();
  const favoritesRestaurants = useSelector(
    (store) => store.favorites.restaurants,
  );

  const isFavorite = favoritesRestaurants.some(
    (restaurant) => restaurant.id === restData?.info?.id,
  );

  // console.log(name, isFavorite);

  const handleFavoriteToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFavorite) {
      //remove from store
      dispatch(removeFavoriteRestaurants(restData?.info?.id));
    } else {
      //add to store
      dispatch(addFavoritesRestaurants(restData?.info));
    }
  };

  const handleremovefavorites = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(removeFavoriteRestaurants(restData?.info?.id));
  };

  return (
    <div
      data-testid="restCard"
      className="group w-full bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
    >
      {/* Restaurant Image */}
      <div className="relative overflow-hidden">
        <img
          className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-xl font-bold text-white truncate">{name}</h3>
        </div>

        {showRemoveButton ? (
          <button
            data-testid="removeBtn"
            onClick={handleremovefavorites}
            className="absolute top-3 right-3 z-10 bg-white text-red-600 p-2 rounded-full shadow-lg hover:scale-110 transition"
          >
            🗑️
          </button>
        ) : (
          <button
            data-testid="favoriteBtn"
            onClick={handleFavoriteToggle}
            className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition"
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4">
        {/* Cuisine */}
        <p className="text-gray-500 text-sm line-clamp-2 min-h-[40px]">
          {cuisines?.join(", ")}
        </p>

        {/* Rating + Delivery */}
        <div className="flex justify-between items-center mt-4">
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow">
            ⭐ {avgRating}
          </span>

          <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
            🚚 {sla?.deliveryTime} min
          </span>
        </div>
      </div>
    </div>
  );
};

// Higher Order Component
export const withTopRatingLabel = (RestAurentCard) => {
  return (props) => {
    return (
      <div className="relative">
        <span className="absolute top-3 left-3 z-20 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
          🔥 Top Rated
        </span>

        <RestAurentCard {...props} />
      </div>
    );
  };
};

export default RestAurentCard;
