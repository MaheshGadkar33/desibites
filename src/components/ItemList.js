import { useDispatch } from "react-redux";
import { MENUIMAGE } from "../utils/constats";
import { addItem } from "../utils/cartSlice";

const ItemList = ({ data }) => {
  const { name, price, ratings, imageId } = data.card.info;

  const { rating, ratingCountV2 } = ratings?.aggregatedRating || {};

  const dispatch = useDispatch();

  const handleAddItem = (item) => {
    // console.log(item);

    //dispatch an action
    dispatch(addItem(item));
  };

  return (
    <div className="flex justify-between gap-4 py-6 border-b border-gray-100 last:border-none hover:bg-gray-50 transition-all duration-300 rounded-xl px-2">
      {/* Left */}
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 text-lg">{name}</h3>

        <p className="font-bold mt-2 text-gray-900 text-lg">₹{price / 100}</p>

        {rating && (
          <div className="mt-2">
            <span className="inline-flex items-center bg-green-50 text-green-600 px-2 py-1 rounded-full text-sm font-medium">
              ⭐ {rating}
              <span className="ml-1 text-gray-500">({ratingCountV2})</span>
            </span>
          </div>
        )}
      </div>

      {/* Right */}
      {imageId && (
        <div className="relative flex-shrink-0">
          <img
            className="w-36 h-28 rounded-2xl object-cover shadow-md"
            src={MENUIMAGE + imageId}
            alt={name}
          />

          <button
            className="absolute left-1/2 -translate-x-1/2 bottom-[-12px] bg-white text-green-600 font-bold px-8 py-2 rounded-xl shadow-lg border border-gray-200 hover:bg-green-50 hover:scale-105 transition-all duration-300"
            onClick={() => handleAddItem(data.card.info)}
          >
            ADD
          </button>
        </div>
      )}
    </div>
  );
};

export default ItemList;
