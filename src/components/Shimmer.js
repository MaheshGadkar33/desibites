import React from "react";

const ShimmerCard = () => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md animate-pulse">
      {/* Image */}
      <div className="h-52 bg-gray-200"></div>

      {/* Content */}
      <div className="p-4">
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>

        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>

        <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>

        <div className="flex justify-between">
          <div className="h-8 w-16 bg-gray-200 rounded-full"></div>

          <div className="h-8 w-20 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

const Shimmer = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array(20)
          .fill("")
          .map((_, index) => (
            <ShimmerCard key={index} />
          ))}
      </div>
    </div>
  );
};

export default Shimmer;
