import { useState } from "react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const location = useLocation();

  // Previous page
  const from =
    location.state?.from?.pathname || "/";

  // Form
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Error
  const [error, setError] = useState("");

  // Input
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // Register
  const handleSubmit = (e) => {

    e.preventDefault();

    // Password check
    if (
      form.password !==
      form.confirmPassword
    ) {
      setError(
        "Passwords do not match."
      );

      return;
    }

    // Password length
    if (form.password.length < 6) {

      setError(
        "Password must be at least 6 characters."
      );

      return;
    }

    // Get users
    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    // Check email
    const existingUser = users.find(
      (user) =>
        user.email === form.email
    );

    if (existingUser) {

      setError(
        "This email is already registered."
      );

      return;
    }

    // Create user
    const newUser = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      password: form.password,
    };

    // Save
    localStorage.setItem(
      "users",
      JSON.stringify([
        ...users,
        newUser,
      ])
    );

    // Go login
    navigate("/login", {
      state: {
        from: {
          pathname: from,
        },
      },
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

          <h1 className="mt-4 text-3xl font-bold">
            Create Account
          </h1>

          <p className="mt-2 text-gray-500">
            Join KhmerTaste today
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

          {/* Name */}
          <div>

            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <input
              required
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          {/* Email */}
          <div className="mt-5">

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
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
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
              placeholder="At least 6 characters"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          {/* Confirm */}
          <div className="mt-5">

            <label className="mb-2 block font-medium">
              Confirm Password
            </label>

            <input
              required
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-orange-600 py-3 font-semibold text-white hover:bg-orange-700"
          >
            Create Account
          </button>

        </form>

        {/* Login */}
        <p className="mt-6 text-center text-gray-600">

          Already have an account?

          {" "}

          <Link
            to="/login"
            state={{
              from: location.state?.from,
            }}
            className="font-semibold text-orange-600"
          >
            Login
          </Link>

        </p>

      </div>

    </main>
  );
}

export default Register;