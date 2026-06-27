import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";
import LoadingPage from "./components/LoadingPage";
import UserContext from "./utils/UserContext";
import CartPage from "./components/CartPage";
import { Provider, useSelector } from "react-redux";
import appStore from "./utils/appStore";
import Favorites from "./components/FavoritesPage";
import FavoritesPage from "./components/FavoritesPage";
// import Grocery from "./components/Grocery";
const Grocery = lazy(() => import("./components/Grocery"));

const AppLayout = () => {
  const [userName, setUserName] = useState("");

  const isDarkMode = useSelector((store) => store.toggleTheme.isDarkMode);

  //username from api
  useEffect(() => {
    const data = {
      name: "Mahesh Gadkar",
    };
    setUserName(data.name);
  }, []);
  return (
    <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
      <div
        className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}
      >
        <Header />
        <Outlet />
        {/* Footer */}

        <footer
          className={`mt-10 ${
            isDarkMode
              ? "bg-gray-950 border-t border-gray-800"
              : "bg-white border-t border-gray-200"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-orange-500">
                  DesiBites 🍽️
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Delicious food delivered to your doorstep.
                </p>
              </div>

              <div className="flex gap-6 text-sm font-medium">
                <span>Home</span>

                <span>About</span>

                <span>Contact</span>

                <span>Favorites</span>
              </div>
            </div>

            <div className="mt-6 text-center text-sm text-gray-500">
              © {new Date().getFullYear()} DesiBites. Built with React &
              Tailwind CSS.
            </div>
          </div>
        </footer>
      </div>
    </UserContext.Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/favorites",
        element: <FavoritesPage />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<LoadingPage />}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/restaurants/:resId",
        element: <RestaurantMenu />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(jsxHeading);
root.render(
  <Provider store={appStore}>
    <RouterProvider router={appRouter} />
  </Provider>,
);

// console.log(heading);
// console.log(jsxHeading);
