function Footer() {
  return (
    <footer className="bg-gray-900 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-8">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold">
            Khmer<span className="text-emerald-500">Taste</span>
          </h2>

          <p className="mt-4 leading-7 text-gray-400">
            Discover the authentic taste of Cambodian traditional food.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="mb-4 font-bold">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Home</li>
            <li>Foods</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-bold">
            Contact
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>📍 Phnom Penh, Cambodia</li>
            <li>📞 +855 12 345 678</li>
            <li>✉️ info@khmertaste.com</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="mb-4 font-bold">
            Follow Us
          </h3>

          <div className="flex gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800">
              f
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800">
              ig
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800">
              t
            </div>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
        © 2026 KhmerTaste. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;