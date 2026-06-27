const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>

          <p className="text-xl text-orange-100">
            We'd love to hear from you. Send us your feedback, questions, or
            suggestions.
          </p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Get In Touch
          </h2>

          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                First Name
              </label>

              <input
                data-testid="firstName"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                type="text"
                placeholder="Enter your first name"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Last Name
              </label>

              <input
                data-testid="lastName"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                type="text"
                placeholder="Enter your last name"
              />
            </div>

            <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-[1.02] transition-all duration-300">
              Submit
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="font-bold text-lg">Location</h3>
            <p className="text-gray-500 mt-2">India</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <div className="text-4xl mb-3">📞</div>
            <h3 className="font-bold text-lg">Phone</h3>
            <p className="text-gray-500 mt-2">+91 XXXXX XXXXX</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <div className="text-4xl mb-3">✉️</div>
            <h3 className="font-bold text-lg">Email</h3>
            <p className="text-gray-500 mt-2">support@desibites.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
