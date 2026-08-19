import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import foods from "../data/data";
import { useCart } from "../context/CartContext";

function FoodDetail() {
  const { id } = useParams();

  const food = foods.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  if (!food) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">

          <h1 className="text-3xl font-bold">
            Food Not Found
          </h1>

          <Link
            to="/foods"
            className="mt-5 inline-block text-orange-600"
          >
            ← Back to Foods
          </Link>

        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(food, quantity);

    alert(`${food.name} added to cart!`);
  };

  return (
    <main className="min-h-screen">

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20">

        <div className="grid items-center gap-10 md:grid-cols-2">

          {/* Image */}
          <div>

            <img
              src={food.image}
              alt={food.name}
              className="h-[400px] w-full rounded-3xl object-cover shadow-lg md:h-[550px]"
            />

          </div>

          {/* Details */}
          <div>

            <p className="font-semibold text-orange-600">
              {food.category}
            </p>

            <h1 className="mt-2 text-4xl font-bold text-gray-900 md:text-5xl">
              {food.name}
            </h1>

            <p className="mt-6 leading-8 text-gray-600">
              {food.description}
            </p>

            <div className="mt-6 text-3xl font-bold text-orange-600">
              ${food.price.toFixed(2)}
            </div>

            {/* Quantity */}
            <div className="mt-8">

              <p className="mb-3 font-semibold">
                Quantity
              </p>

              <div className="flex items-center">

                <button
                  onClick={() =>
                    setQuantity(
                      Math.max(1, quantity - 1)
                    )
                  }
                  className="h-10 w-10 rounded-l-lg bg-gray-200 text-xl"
                >
                  -
                </button>

                <div className="flex h-10 w-14 items-center justify-center border-y bg-white font-semibold">
                  {quantity}
                </div>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="h-10 w-10 rounded-r-lg bg-gray-200 text-xl"
                >
                  +
                </button>

              </div>

            </div>

            {/* Total */}
            <p className="mt-6 text-lg">
              Total:

              <span className="ml-2 font-bold text-orange-600">
                ${(food.price * quantity).toFixed(2)}
              </span>
            </p>

            {/* Add Cart */}
            <button
              onClick={handleAddToCart}
              className="mt-7 w-full rounded-full bg-orange-600 px-7 py-4 font-semibold text-white transition hover:bg-orange-700 md:w-auto"
            >
              🛒 Add to Cart
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default FoodDetail;