import ItemList from "./ItemList";

const RestaurantCategory = ({ data, showItems, onCategoryClick }) => {
  const { title, itemCards } = data.card.card;

  const handleAccordion = () => {
    onCategoryClick();
  };

  useEffect(() => {
    const filterData = itemCards.filter((item) => {
      return item.card.info.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
    });
  }, []);

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
        showItems
          ? "border-orange-200 shadow-xl bg-white"
          : "border-gray-200 shadow-md bg-white hover:shadow-lg"
      }`}
    >
      {/* Accordion Header */}
      <div
        onClick={handleAccordion}
        className="flex justify-between items-center px-6 py-5 cursor-pointer transition-all duration-300 hover:bg-orange-50"
      >
        <div>
          <h2 className="font-bold text-lg text-gray-800">{title}</h2>

          <p className="text-sm text-gray-500 mt-1">{itemCards.length} items</p>
        </div>

        <span
          className={`text-xl transition-transform duration-300 ${
            showItems ? "rotate-180 text-orange-500" : "text-gray-500"
          }`}
        >
          ⌄
        </span>
      </div>

      {/* Accordion Body */}
      {showItems && (
        <div className="px-6 pb-4 border-t border-gray-100">
          {itemCards.map((item) => (
            <ItemList key={item.card.info.id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RestaurantCategory;
