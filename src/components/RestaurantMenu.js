import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import LoadingPage from "./LoadingPage";
import RestaurantCategory from "./RestaurantCategory";
import { useEffect, useState } from "react";

const RestaurantMenu = () => {
  const [showIndex, setShowIndex] = useState(0);
  const [searchText, setSearchText] = useState("");

  const { resId } = useParams();
  const restInfo = useRestaurantMenu(resId);

  useEffect(() => {
    console.log("searchText", searchText);
  }, [searchText]);

  // console.log("resId", resId);

  // console.table("restInfo", restInfo);
  // console.log("restInfo", restInfo);

  if (!restInfo) return <LoadingPage />;

  const {
    name,
    cuisines,
    costForTwoMessage,
    avgRating,
    sla,
    locality,
    aggregatedDiscountInfo,
  } = restInfo[2].card.card.info;

  // const { itemCards } = restInfo[5].groupedCard.cardGroupMap.REGULAR.cards;
  // console.log(restInfo[5].groupedCard.cardGroupMap.REGULAR.cards);

  // console.log("👉 restInfo", restInfo[2].card.card.info);

  const freeDelivery = aggregatedDiscountInfo?.header;

  const itemCategories =
    restInfo[5].groupedCard.cardGroupMap.REGULAR.cards.filter(
      (c) =>
        c.card.card["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );

  // console.log("👉", itemCategories);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Restaurant Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-orange-500 to-red-500"></div>

        <div className="p-6">
          {/* Name */}
          <h1 className="text-3xl font-bold text-gray-800">{name}</h1>

          {/* Rating + Cost */}
          <div className="flex flex-wrap items-center gap-3 mt-3">
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              ⭐ {avgRating}
            </span>

            <span className="text-gray-500">•</span>

            <span className="text-gray-700 font-medium">
              {costForTwoMessage}
            </span>
          </div>

          {/* Cuisines */}
          <p className="text-orange-500 mt-4 font-medium">
            {cuisines?.join(", ")}
          </p>

          {/* Outlet + Time */}
          <div className="mt-4 space-y-1 text-gray-600">
            <p>
              📍 <span className="font-medium">{locality}</span>
            </p>

            <p>🚚 {sla?.slaString}</p>
          </div>

          {/* Delivery Offer */}
          <div className="mt-5 p-3 bg-orange-50 rounded-xl border border-orange-100">
            <p className="text-orange-600 font-medium">
              🎉 {freeDelivery || "ONE Free delivery on orders above ₹199"}
            </p>
          </div>
        </div>
      </div>

      {/* MENU Heading */}
      <div className="flex items-center justify-center mt-10 mb-6">
        <div className="border-t border-gray-300 w-20"></div>

        <span className="mx-4 text-gray-500 tracking-[0.3em] text-sm font-semibold">
          MENU
        </span>

        <div className="border-t border-gray-300 w-20"></div>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="🔍 Search for dishes..."
          className="w-full px-5 py-4 rounded-2xl bg-white shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Item categories */}
      <div className="space-y-4">
        {itemCategories.map((category, index) => (
          //Controlled Component
          <RestaurantCategory
            key={category?.card?.card?.categoryId}
            data={category}
            showItems={index === showIndex}
            onCategoryClick={() => setShowIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default RestaurantMenu;
