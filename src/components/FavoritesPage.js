import { useSelector } from "react-redux";
import RestAurentCard from "./RestAurentCard";
import { Link } from "react-router-dom";

const FavoritesPage = () => {
  const favoritesRestaurants = useSelector(
    (store) => store.favorites.restaurants,
  );

  if (favoritesRestaurants.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="bg-white p-10 rounded-3xl shadow-lg text-center">
          <div className="text-7xl mb-4">❤️</div>

          <h1 className="text-3xl font-bold text-gray-800">No Favorites Yet</h1>

          <p className="text-gray-500 mt-3">
            Start adding your favorite restaurants and they'll appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-4xl font-bold">❤️ Favorite Restaurants</h1>

          <p className="mt-2 text-pink-100">
            {favoritesRestaurants.length} restaurant
            {favoritesRestaurants.length > 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoritesRestaurants.map((restaurant) => (
            <Link
              key={restaurant.id}
              to={`/restaurants/${restaurant.id}`}
              className="transition duration-300 hover:-translate-y-2"
            >
              <RestAurentCard
                restData={{ info: restaurant }}
                showRemoveButton={true}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FavoritesPage;
