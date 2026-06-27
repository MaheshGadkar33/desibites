import RestAurentCard, { withTopRatingLabel } from "./RestAurentCard";
import { useState, useEffect, useContext, useRef } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useRestaurantList from "../utils/useRestauarntList";
import useOnlineStatus from "../utils/useOnlineStatus";
import OfflinePage from "./offlinePage";
import UserContext from "../utils/UserContext";
import useDebounce from "../utils/useDebounce";
import useRestaurantSuggestions from "../utils/useRestaurantSuggestions";

const Body = () => {
  const [filteredRestaurent, setFilteredRestaurent] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const { loggedInUser, setUserName } = useContext(UserContext);

  const listOfRest = useRestaurantList();
  const debouncedSearchText = useDebounce(searchText, 300);
  const restaurantSuggestions = useRestaurantSuggestions(
    debouncedSearchText,
    listOfRest,
  );

  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowSuggestions(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    setFilteredRestaurent(listOfRest);
  }, [listOfRest]);

  useEffect(() => {
    // console.log("SeacrhText", searchText);
    const filterData = listOfRest.filter((rest) =>
      rest?.info?.name
        ?.toLowerCase()
        .includes(debouncedSearchText.toLowerCase()),
    );

    setFilteredRestaurent(filterData);
  }, [debouncedSearchText, listOfRest]);

  const RestCardPromoted = withTopRatingLabel(RestAurentCard);

  const handleFilter = () => {
    const filterData = listOfRest.filter((res) => res?.info?.avgRating > 4.2);

    setFilteredRestaurent(filterData);
  };

  const handleSearch = () => {
    const searchData = listOfRest.filter((rest) =>
      rest?.info?.name?.toLowerCase().includes(searchText.toLowerCase()),
    );

    setFilteredRestaurent(searchData);
  };

  const onLineStatus = useOnlineStatus();

  if (!onLineStatus) return <OfflinePage />;

  if (listOfRest?.length === 0) return <Shimmer />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <h1 className="text-5xl font-bold mb-3">🍽️ Discover Amazing Food</h1>

          <p className="text-lg text-orange-100">
            Order from your favorite restaurants near you
          </p>
        </div>
      </div>

      {/* Search & Filter Section */}
      <div className="sticky top-[80px] z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-4 justify-center items-center">
            <div className="relative" ref={dropdownRef}>
              <input
                type="text"
                data-testid="searchInput"
                placeholder="🔍 Search restaurants..."
                className="w-80 px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setShowSuggestions(true);
                }}
              />

              {showSuggestions && restaurantSuggestions.length > 0 && (
                <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg mt-1 z-50">
                  <ul>
                    {restaurantSuggestions.map((restaurant) => (
                      <li
                        onClick={() => {
                          setSearchText(restaurant);
                          setShowSuggestions(false);
                        }}
                        key={restaurant}
                        className="px-4 py-3 cursor-pointer hover:bg-orange-50 border-b last:border-b-0"
                      >
                        {restaurant}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={handleSearch}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
            >
              Search
            </button>

            <button
              onClick={handleFilter}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
            >
              ⭐ Top Rated
            </button>

            <input
              data-testid="userInput"
              type="text"
              placeholder="Update Username"
              value={loggedInUser}
              onChange={(e) => setUserName(e.target.value)}
              className="w-72 px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            />
          </div>

          {/* Result Count */}
          <div className="mt-4 text-center text-gray-600">
            Showing{" "}
            <span className="font-bold text-orange-500">
              {filteredRestaurent.length}
            </span>{" "}
            restaurants
          </div>
        </div>
      </div>

      {/* Restaurant Cards */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {filteredRestaurent.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
            <div className="text-6xl mb-4">🔍</div>

            <h2 className="text-2xl font-bold text-gray-800">
              No Restaurants Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try searching with a different keyword.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurent?.map((restaurant) => (
              <Link
                key={restaurant?.info?.id}
                to={`/restaurants/${restaurant?.info?.id}`}
                className="transition duration-300 hover:-translate-y-2"
              >
                {restaurant?.info?.avgRating > 4.2 ? (
                  <RestCardPromoted restData={restaurant} />
                ) : (
                  <RestAurentCard restData={restaurant} />
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Body;
