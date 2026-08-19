import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, cartTotal } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Order placed successfully! 🎉");
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen px-4 py-20 text-center">

        <div className="text-6xl">
          🛒
        </div>

        <h1 className="mt-5 text-3xl font-bold">
          Your cart is empty
        </h1>

        <Link
          to="/foods"
          className="mt-6 inline-block rounded-full bg-orange-600 px-7 py-3 font-semibold text-white"
        >
          Browse Foods
        </Link>

      </main>
    );
  }

  return (
    <main className="min-h-screen">

      {/* Header */}
      <section className="bg-orange-50 py-14">

        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">

          <p className="font-semibold text-orange-600">
            Checkout
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Complete Your Order
          </h1>

        </div>

      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">

        <div className="grid gap-8 lg:grid-cols-3">

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2"
          >

            <h2 className="text-2xl font-bold">
              Delivery Information
            </h2>

            {/* Name */}
            <div className="mt-6">

              <label className="mb-2 block font-medium">
                Full Name
              </label>

              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* Phone */}
            <div className="mt-5">

              <label className="mb-2 block font-medium">
                Phone Number
              </label>

              <input
                required
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="012 345 678"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* Address */}
            <div className="mt-5">

              <label className="mb-2 block font-medium">
                Delivery Address
              </label>

              <textarea
                required
                name="address"
                value={form.address}
                onChange={handleChange}
                rows="4"
                placeholder="Enter your delivery address"
                className="w-full resize-none rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* Note */}
            <div className="mt-5">

              <label className="mb-2 block font-medium">
                Order Note
              </label>

              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                rows="3"
                placeholder="Optional note..."
                className="w-full resize-none rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-orange-600 py-4 font-semibold text-white transition hover:bg-orange-700"
            >
              Place Order
            </button>

          </form>

          {/* Summary */}
          <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">

            <h2 className="text-2xl font-bold">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3"
                >

                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      x {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                </div>
              ))}

            </div>

            <div className="my-5 border-t"></div>

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="mt-3 flex justify-between text-gray-600">
              <span>Delivery</span>
              <span>$2.00</span>
            </div>

            <div className="my-5 border-t"></div>

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>

              <span className="text-orange-600">
                ${(cartTotal + 2).toFixed(2)}
              </span>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Checkout;