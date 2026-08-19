import { useState } from "react";
import FoodCard from "../components/FoodCard";
import foods from "../data/data";
import { IoMdSearch, IoMdClose } from "react-icons/io";

function Foods() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Main Food",
    "Breakfast",
    "Noodles",
    "Soup",
    "Traditional",
    "Street Food",
    "Curry",
  ];

  const filteredFoods = foods.filter((food) => {
    const keyword = search.toLowerCase().trim();

    const matchSearch =
      food.name.toLowerCase().includes(keyword) ||
      food.description.toLowerCase().includes(keyword);

    const matchCategory =
      category === "All" ||
      food.category === category;

    return matchSearch && matchCategory;
  });

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <main className="min-h-screen">

      {/* Page Header */}
      <section className="bg-orange-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">

          <p className="font-semibold text-orange-600">
            Our Menu
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">
            Cambodian Foods
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Explore our collection of delicious traditional Cambodian dishes.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">

        {/* Search */}
        <div className="mx-auto max-w-2xl">

          <div className="flex items-center rounded-full border bg-white px-5 py-3 shadow-sm">

            <IoMdSearch className="mr-3 text-2xl text-gray-400" />

            <input
              type="text"
              placeholder="Search Fish Amok, Lok Lak..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent outline-none"
            />

            {search && (
              <button
                onClick={clearSearch}
                className="text-xl text-gray-400 hover:text-gray-700"
              >
                <IoMdClose />
              </button>
            )}

          </div>

        </div>

        {/* Categories */}
        <div className="mt-8 overflow-x-auto pb-3">

          <div className="flex min-w-max justify-center gap-3">

            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2 font-medium transition ${
                  category === item
                    ? "bg-orange-600 text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-orange-100"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        {/* Result */}
        <div className="mt-10 flex items-center justify-between">

          <p className="text-gray-500">
            Showing{" "}
            <span className="font-bold text-gray-900">
              {filteredFoods.length}
            </span>{" "}
            foods
          </p>

          {search && (
            <p className="text-sm text-gray-500">
              Search: "{search}"
            </p>
          )}

        </div>

        {/* Food Grid */}
        {filteredFoods.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
              />
            ))}

          </div>
        ) : (
          <div className="py-20 text-center">

            <div className="text-6xl">
              🍜
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              No food found
            </h2>

            <p className="mt-2 text-gray-500">
              Try another food name or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-6 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Clear Filters
            </button>

          </div>
        )}

      </section>

    </main>
  );
}

export default Foods;