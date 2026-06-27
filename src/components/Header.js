import { useContext, useState } from "react";
import { LOGO_URL } from "../utils/constats";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../utils/themeSlice";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");
  const onLineStatus = useOnlineStatus();
  const { loggedInUser } = useContext(UserContext);

  //subscribing to store using selector
  const cartItems = useSelector((store) => store.cart.items);

  const isDarkMode = useSelector((store) => store.toggleTheme.isDarkMode);
  // console.log(isDarkMode);

  const dispatch = useDispatch();

  const favoritesRestaurants = useSelector(
    (store) => store.favorites.restaurants,
  );

  const handleToggleTheme = () => {
    // console.log("clicked");
    dispatch(toggleTheme());
  };

  // console.log("favoritesRestaurants", favoritesRestaurants);

  return (
    <header
      className={`sticky top-0 z-50 border-b shadow-md ${
        isDarkMode
          ? "bg-gray-900 border-gray-700 text-white"
          : "bg-white border-gray-200 text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            className="w-14 h-14 object-contain hover:scale-105 transition-all duration-300"
            src={LOGO_URL}
            alt="Logo"
          />

          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              DesiBites
            </h1>
            <p
              className={`text-xs ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Taste of India
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <ul
            className={`flex items-center gap-4 text-base font-medium ${
              isDarkMode ? "text-gray-200" : "text-gray-700"
            }`}
          >
            <li
              className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm ${
                isDarkMode
                  ? "bg-gray-800 text-gray-200"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Status
              <span>{onLineStatus ? "🟢" : "🔴"}</span>
            </li>

            <li>
              <Link
                to="/"
                className="hover:text-orange-500 transition-colors duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-orange-500 transition-colors duration-300"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-orange-500 transition-colors duration-300"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                to="/grocery"
                className="hover:text-orange-500 transition-colors duration-300"
              >
                Grocery
              </Link>
            </li>

            <li>
              <Link
                to="/cart"
                className="px-3 py-2 rounded-lg bg-orange-50 text-orange-600 font-semibold hover:bg-orange-100 transition"
              >
                🛒 {cartItems.length}
              </Link>
            </li>

            <li>
              <Link
                to="/favorites"
                className="px-3 py-2 rounded-lg bg-red-50 text-red-500 font-semibold hover:bg-red-100 transition"
              >
                ❤️ {favoritesRestaurants.length}
              </Link>
            </li>

            <li
              className={`px-3 py-2 rounded-lg text-sm font-semibold ${
                isDarkMode
                  ? "bg-gray-800 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              👤 {loggedInUser}
            </li>

            <li>
              <button
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-all duration-300 shadow"
                onClick={() =>
                  setBtnName(btnName === "Login" ? "Logout" : "Login")
                }
              >
                {btnName}
              </button>
            </li>

            <li>
              <button
                onClick={handleToggleTheme}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all ${
                  isDarkMode
                    ? "border-yellow-400 hover:bg-yellow-400 hover:text-black"
                    : "border-orange-400 hover:bg-orange-500 hover:text-white"
                }`}
              >
                {isDarkMode ? "🌙" : "☀️"}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
