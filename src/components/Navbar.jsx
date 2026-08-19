import { useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  IoMdSearch,
  IoMdCart,
  IoMdMenu,
  IoMdClose,
} from "react-icons/io";

import { useCart } from "../context/CartContext";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const { cartCount } = useCart();

  // Get current logged-in user
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");

    navigate("/login");

    window.location.reload();
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "font-semibold text-orange-600"
      : "text-gray-700 transition hover:text-orange-600";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-xl">
            🍜
          </div>

          <span className="text-xl font-bold text-gray-900">
            Khmer
            <span className="text-orange-600">
              Taste
            </span>
          </span>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <nav className="hidden items-center gap-8 md:flex">

          <NavLink
            to="/"
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/foods"
            className={navLinkClass}
          >
            Foods
          </NavLink>

          <NavLink
            to="/about"
            className={navLinkClass}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={navLinkClass}
          >
            Contact
          </NavLink>

        </nav>

        {/* ================= RIGHT SIDE ================= */}
        <div className="hidden items-center gap-4 md:flex">

          {/* Search */}
          <button
            className="text-2xl text-gray-700 transition hover:text-orange-600"
          >
            <IoMdSearch />
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-2xl text-gray-700 transition hover:text-orange-600"
          >
            <IoMdCart />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* ================= USER ================= */}
          {currentUser ? (
            <div className="flex items-center gap-3">

              <span className="text-sm font-semibold text-gray-700">
                Hi, {currentUser.name}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-full border border-orange-600 px-4 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-600 hover:text-white"
              >
                Logout
              </button>

            </div>
          ) : (
            <div className="flex items-center gap-3">

              {/* Login */}
              <Link
                to="/login"
                className="font-semibold text-gray-700 transition hover:text-orange-600"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                to="/register"
                className="rounded-full bg-orange-600 px-5 py-2 font-semibold text-white transition hover:bg-orange-700"
              >
                Register
              </Link>

            </div>
          )}

        </div>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          onClick={() => setOpen(!open)}
          className="text-3xl md:hidden"
        >
          {open ? <IoMdClose /> : <IoMdMenu />}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}
      {open && (
        <div className="border-t bg-white px-6 py-5 md:hidden">

          <nav className="flex flex-col gap-5">

            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/foods"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Foods
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className={navLinkClass}
            >
              Contact
            </NavLink>

            {/* Cart */}
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="font-semibold text-gray-700"
            >
              🛒 Cart ({cartCount})
            </Link>

            {/* User */}
            {currentUser ? (
              <>

                <div className="border-t pt-4 font-semibold">
                  👤 Hi, {currentUser.name}
                </div>

                <button
                  onClick={() => {
                    handleLogout();
                    setOpen(false);
                  }}
                  className="w-full rounded-full border border-orange-600 py-2 font-semibold text-orange-600"
                >
                  Logout
                </button>

              </>
            ) : (
              <>

                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-orange-600 py-3 text-center font-semibold text-white"
                >
                  Register
                </Link>

              </>
            )}

          </nav>

        </div>
      )}

    </header>
  );
}

export default Navbar;