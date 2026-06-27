import { Link, useRouteError } from "react-router-dom";

const Error = () => {
  const err = useRouteError();

  console.log(err);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-lg w-full text-center">
        {/* Error Icon */}
        <div className="text-7xl mb-4">🚧</div>

        {/* Error Code */}
        <h1 className="text-6xl font-bold text-orange-500 mb-2">
          {err?.status || "404"}
        </h1>

        {/* Error Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          {err?.statusText || "Page Not Found"}
        </h2>

        {/* Error Message */}
        <p className="text-gray-500 mb-8">
          The page you are looking for doesn't exist or something went wrong.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          >
            🏠 Go Home
          </Link>

          <button
            onClick={() => window.location.reload()}
            className="border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            🔄 Retry
          </button>
        </div>

        {/* Technical Details */}
        <div className="mt-8 p-3 bg-gray-100 rounded-xl">
          <p className="text-sm text-gray-600">
            Error Code:{" "}
            <span className="font-semibold">{err?.status || "Unknown"}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Error;
