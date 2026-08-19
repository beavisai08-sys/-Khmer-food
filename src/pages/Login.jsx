import { useState } from "react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const location = useLocation();

  // Where did user come from?
  const from =
    location.state?.from?.pathname || "/";

  // Form data
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // Error
  const [error, setError] = useState("");

  // Handle input
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // Login
  const handleSubmit = (e) => {

    e.preventDefault();

    // Get users
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    // Find user
    const user = users.find(
      (item) =>
        item.email === form.email &&
        item.password === form.password
    );

    // User not found
    if (!user) {

      setError(
        "Invalid email or password."
      );

      return;
    }

    // Save current user
    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    // Go back to previous page
    navigate(from, {
      replace: true,
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-50 px-4 py-12">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        {/* Logo */}
        <div className="text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-2xl">
            🍜
          </div>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-gray-500">
            Login to your KhmerTaste account
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8"
        >

          {/* Email */}
          <div>

            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />

          </div>

          {/* Password */}
          <div className="mt-5">

            <label className="mb-2 block font-medium">
              Password
            </label>

            <input
              required
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            Login
          </button>

        </form>

        {/* Register */}
        <p className="mt-6 text-center text-gray-600">

          Don't have an account?

          {" "}

          <Link
            to="/register"
            state={{
              from: location.state?.from,
            }}
            className="font-semibold text-orange-600 hover:text-orange-700"
          >
            Register
          </Link>

        </p>

      </div>

    </main>
  );
}

export default Login;