import { useState, useEffect } from "react";

const useRestaurantSuggestions = (searchText, listOfRest) => {
  const [restaurantSuggestions, setRestaurantSuggestions] = useState([]);
  useEffect(() => {
    if (!searchText.trim()) {
      setRestaurantSuggestions([]);
      return;
    }

    const filterData = listOfRest.filter((rest) => {
      return rest?.info?.name?.toLowerCase().includes(searchText.toLowerCase());
    });

    // console.log("filterData", filterData);

    const restaurantName = filterData.map((rest) => {
      return rest.info.name;
    });
    // console.log("RestName", restaurantName);

    setRestaurantSuggestions(restaurantName);
  }, [searchText, listOfRest]);
  return restaurantSuggestions;
};

export default useRestaurantSuggestions;
