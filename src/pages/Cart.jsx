import { Link } from "react-router-dom";

import { IoMdTrash } from "react-icons/io";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  return (
    <main className="min-h-screen">

      {/* Header */}
      <section className="bg-orange-50 py-16">

        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">

          <h1 className="text-4xl font-bold">
            Your Cart
          </h1>

          <p className="mt-3 text-gray-600">
            Review your selected foods.
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">

        {/* Empty */}
        {cartItems.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">

            <div className="text-6xl">
              🛒
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="mt-3 text-gray-500">
              Add some delicious Khmer foods to your cart.
            </p>

            <Link
              to="/foods"
              className="mt-7 inline-block rounded-full bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Browse Foods
            </Link>

          </div>
        ) : (

          <div className="grid gap-8 lg:grid-cols-3">

            {/* Items */}
            <div className="space-y-5 lg:col-span-2">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >

                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-32 w-full rounded-xl object-cover sm:w-32"
                  />

                  {/* Info */}
                  <div className="flex-1">

                    <p className="text-sm text-orange-600">
                      {item.category}
                    </p>

                    <h3 className="text-xl font-bold">
                      {item.name}
                    </h3>

                    <p className="mt-1 font-semibold text-orange-600">
                      ${item.price.toFixed(2)}
                    </p>

                  </div>

                  {/* Quantity */}
                  <div className="flex items-center">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="h-9 w-9 rounded-l-lg bg-gray-200"
                    >
                      -
                    </button>

                    <div className="flex h-9 w-12 items-center justify-center border-y">
                      {item.quantity}
                    </div>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="h-9 w-9 rounded-r-lg bg-gray-200"
                    >
                      +
                    </button>

                  </div>

                  {/* Item Total */}
                  <div className="font-bold">
                    $
                    {(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                    className="text-xl text-red-500 hover:text-red-700"
                  >
                    <IoMdTrash />
                  </button>

                </div>

              ))}

            </div>

            {/* Summary */}
            <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">

              <h2 className="text-2xl font-bold">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-gray-600">
                <span>Subtotal</span>

                <span>
                  ${cartTotal.toFixed(2)}
                </span>
              </div>

              <div className="mt-3 flex justify-between text-gray-600">
                <span>Delivery</span>

                <span>
                  $2.00
                </span>
              </div>

              <div className="my-5 border-t"></div>

              <div className="flex justify-between text-xl font-bold">

                <span>
                  Total
                </span>

                <span className="text-orange-600">
                  ${(cartTotal + 2).toFixed(2)}
                </span>

              </div>

             <Link to="/checkout"className="mt-6 block w-full rounded-full bg-orange-600 py-3 text-center font-semibold text-white transition hover:bg-orange-700">
                  Checkout
            </Link>

            </div>

          </div>

        )}

      </section>

    </main>
  );
}

export default Cart;