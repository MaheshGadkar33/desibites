const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold mb-4">About DesiBites</h1>

          <p className="text-xl text-orange-100 max-w-3xl mx-auto">
            Discover delicious food from your favorite restaurants and get it
            delivered right to your doorstep.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Who We Are</h2>

          <p className="text-gray-600 leading-8 text-lg">
            DesiBites is a modern food ordering platform designed to help users
            explore restaurants, discover amazing dishes, and order food with a
            seamless experience.
          </p>

          <p className="text-gray-600 leading-8 text-lg mt-4">
            This project is built using React, Redux Toolkit, React Router,
            Custom Hooks, and Tailwind CSS while following modern frontend
            development practices.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-5xl mb-4">🍽️</div>

            <h3 className="text-xl font-bold mb-2">Explore Restaurants</h3>

            <p className="text-gray-500">
              Browse restaurants and discover your favorite meals.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-5xl mb-4">❤️</div>

            <h3 className="text-xl font-bold mb-2">Save Favorites</h3>

            <p className="text-gray-500">
              Keep track of your favorite restaurants for quick access.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all duration-300">
            <div className="text-5xl mb-4">🛒</div>

            <h3 className="text-xl font-bold mb-2">Easy Ordering</h3>

            <p className="text-gray-500">
              Add items to cart and manage your orders effortlessly.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Tech Stack</h2>

          <div className="flex flex-wrap gap-3">
            {[
              "React",
              "Redux Toolkit",
              "React Router",
              "Tailwind CSS",
              "Jest",
              "React Testing Library",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
