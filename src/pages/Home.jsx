import Hero from "../components/Hero";
import FoodCard from "../components/FoodCard";
import foods from "../data/data";
import { Link } from "react-router-dom";

function Home() {
  const popularFoods = foods.slice(0, 4);

  return (
    <>
      <Hero />

      {/* Popular Foods */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">

        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="font-semibold text-emerald-600">
              Our Menu
            </p>

            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Popular Khmer Foods
            </h2>
          </div>

          <Link
            to="/foods"
            className="hidden font-semibold text-emerald-600 hover:text-emerald-700 sm:block"
          >
            View All →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>

      </section>

      {/* About Section */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8">

          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80"
            alt="Khmer food"
            className="h-[400px] w-full rounded-3xl object-cover"
          />

          <div>
            <p className="font-semibold text-emerald-600">
              About KhmerTaste
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Taste the Tradition of Cambodia
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Cambodian cuisine has a rich history and unique flavors.
              At KhmerTaste, we want to bring traditional Cambodian dishes
              to everyone through delicious and simple food experiences.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-block rounded-full bg-emerald600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Learn More
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;