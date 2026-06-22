import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse lg:flex-row items-center justify-between">

        {/* Left Content */}
        <div className="lg:w-1/2">

          <h1 className="text-5xl font-bold leading-tight">
            Discover Amazing Products
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Shop electronics, fashion, home essentials and much more
            at unbeatable prices.
          </p>

          <div className="mt-8 flex gap-4">

            <Link
              to="/products"
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Shop Now
            </Link>

            <Link
              to="/products"
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
            >
              Explore
            </Link>

          </div>

        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 flex justify-center mb-10 lg:mb-0">

          <img
            src="/E-commerce.jpg"
            alt="Hero"
            className="w-full max-w-md"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;