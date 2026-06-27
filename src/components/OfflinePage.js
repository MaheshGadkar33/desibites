const OfflinePage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center text-5xl">
            📡
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          You Are Offline
        </h1>

        {/* Message */}
        <p className="text-gray-500 mb-6">
          Please check your internet connection and try again.
        </p>

        {/* Retry Button */}
        <button
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-all duration-300"
          onClick={() => window.location.reload()}
        >
          Retry Connection
        </button>

        {/* Status */}
        <p className="text-sm text-gray-400 mt-6 animate-pulse">
          Waiting for network connection...
        </p>
      </div>
    </div>
  );
};

export default OfflinePage;
