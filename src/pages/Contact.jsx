function Contact() {
  return (
    <main>

      <section className="bg-emerald-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">

          <p className="font-semibold text-emerald-600">
            Contact Us
          </p>

          <h1 className="mt-2 text-4xl font-bold md:text-5xl">
            Get In Touch
          </h1>

        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 md:px-8">

        <div className="grid gap-10 md:grid-cols-2">

          {/* Information */}
          <div>

            <h2 className="text-3xl font-bold">
              Let's Talk
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Have questions about our food? Contact us and we will
              be happy to help.
            </p>

            <div className="mt-8 space-y-5">

              <div>
                <h3 className="font-bold">
                  📍 Address
                </h3>

                <p className="mt-1 text-gray-600">
                  Phnom Penh, Cambodia
                </p>
              </div>

              <div>
                <h3 className="font-bold">
                  📞 Phone
                </h3>

                <p className="mt-1 text-gray-600">
                  +855 12 345 678
                </p>
              </div>

              <div>
                <h3 className="font-bold">
                  ✉️ Email
                </h3>

                <p className="mt-1 text-gray-600">
                  info@khmertaste.com
                </p>
              </div>

            </div>

          </div>

          {/* Form */}
          <form className="rounded-2xl bg-white p-6 shadow-lg">

            <div>
              <label className="mb-2 block font-medium">
                Name
              </label>

              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-medium">
                Email
              </label>

              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block font-medium">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Your message"
                className="w-full resize-none rounded-lg border px-4 py-3 outline-none focus:border-emerald-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-emerald600 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Send Message
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}

export default Contact;