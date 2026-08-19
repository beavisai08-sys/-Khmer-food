import { Link } from "react-router-dom";
import { IoMdCart } from "react-icons/io";
import { useCart } from "../context/CartContext";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(food, 1);
    alert(`${food.name} added to cart!`);
  };

  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl ">

      {/* Image */}
      <Link to={`/foods/${food.id}`}>
        <div className="relative overflow-hidden">

          <img
            src={food.image}
            alt={food.name}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
          />

          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-orange-600 shadow">
            {food.category}
          </span>

        </div>
      </Link>

      {/* Content */}
      <div className="p-5">

        <Link to={`/foods/${food.id}`}>
          <h3 className="text-xl font-bold text-gray-900 transition hover:text-orange-600">
            {food.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
          {food.description}
        </p>

        <div className="mt-5 flex items-center justify-between">

          <span className="text-xl font-bold text-orange-600">
            ${food.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-700 active:scale-95"
          >
            <IoMdCart />
            Add
          </button>

        </div>

      </div>

    </div>
  );
}

export default FoodCard;