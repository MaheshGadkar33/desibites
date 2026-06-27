import { clearCart, removeItem } from "../utils/cartSlice";
import { MENUIMAGE } from "../utils/constats";
import { useDispatch, useSelector } from "react-redux";

const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  const handleRemove = (item) => {
    dispatch(removeItem(item));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + (item.price || 0),
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col justify-center items-center">
        <div className="bg-white p-10 rounded-3xl shadow-lg text-center">
          <h1 className="text-4xl mb-4">🛒</h1>

          <h2 className="text-2xl font-bold text-gray-800">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some delicious items to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">🛒 Your Cart</h1>

          <p className="text-gray-500 mt-1">{cartItems.length} item(s) added</p>
        </div>

        <button
          onClick={handleClearCart}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl shadow transition"
        >
          Clear Cart
        </button>
      </div>

      {/* Cart Items */}
      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
        {cartItems.map((item) => (
          <div
            data-testid="cartItem"
            key={item.id}
            className="flex justify-between gap-4 p-5 border-b border-gray-100 last:border-none"
          >
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-800">
                {item.name}
              </h3>

              <p className="font-bold text-orange-600 mt-2">
                ₹{item.price / 100}
              </p>
            </div>

            {item.imageId && (
              <div className="relative">
                <img
                  className="w-36 h-28 rounded-2xl object-cover shadow-md"
                  src={MENUIMAGE + item.imageId}
                  alt={item.name}
                />

                <button
                  className="absolute left-1/2 -translate-x-1/2 bottom-[-12px] bg-white text-red-600 font-bold px-5 py-2 rounded-xl shadow-lg border border-gray-200 hover:bg-red-50 transition"
                  onClick={() => handleRemove(item)}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 bg-white rounded-3xl shadow-lg p-6">
        <div className="flex justify-between items-center text-lg">
          <span className="font-medium text-gray-700">Total Items</span>

          <span className="font-bold">{cartItems.length}</span>
        </div>

        <div className="flex justify-between items-center text-2xl mt-4">
          <span className="font-bold text-gray-800">Total Amount</span>

          <span className="font-bold text-green-600">
            ₹{(totalAmount / 100).toFixed(2)}
          </span>
        </div>

        <button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-2xl font-semibold text-lg hover:opacity-90 transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
