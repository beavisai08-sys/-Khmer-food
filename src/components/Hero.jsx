import { Link } from "react-router-dom";
import food from "../assets/img/image.png";

function Hero() {
  return (
    <section className="bg-emerald-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">

        {/* Text */}
        <div>
          <p className="mb-4 font-semibold uppercase tracking-wider text-emerald-600">
            Authentic Cambodian Food
          </p>

          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
            Discover the
            <span className="text-emerald-600"> Taste of Cambodia</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Enjoy delicious traditional Cambodian dishes prepared with
            authentic Khmer ingredients and flavors.
          </p>

          <div className="mt-8">
            <Link
              to="/foods"
              className="inline-block rounded-full bg-emerald-600 px-7 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Explore Foods
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <img
            src={food}
            alt="Cambodian food"
            className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[500px]"
          />

          <div className="absolute bottom-5 left-5 rounded-2xl bg-white px-5 py-4 shadow-lg">
            <p className="text-sm text-gray-500">
              Traditional Flavor
            </p>

            <p className="font-bold text-emerald-600">
              Made with Love ❤️
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;