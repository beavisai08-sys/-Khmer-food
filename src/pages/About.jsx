import food from "../assets/img/cam.jpg";
function About() {
  return (
    <main>

      <section className="bg-emerald-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">

          <p className="font-semibold text-emerald-600">
            About Us
          </p>

          <h1 className="mt-2 text-4xl font-bold md:text-5xl">
            Our Khmer Food Story
          </h1>

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">

        <div className="grid gap-10 md:grid-cols-2">

          <img
            src={food}
            alt="Cambodian food"
            className="h-[450px] w-full rounded-3xl object-cover"
          />

          <div>

            <h2 className="text-3xl font-bold">
              Traditional Food, Modern Experience
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              KhmerTaste is a concept website created to showcase
              Cambodian traditional food in a modern digital experience.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Cambodian cuisine contains many unique flavors, ingredients
              and cooking traditions. We want to make these foods easier
              to discover and enjoy.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">

              <div className="rounded-xl bg-emerald-50 p-5 text-center">
                <h3 className="text-2xl font-bold text-emerald-600">
                  10+
                </h3>

                <p className="mt-1 text-sm text-gray-600">
                  Foods
                </p>
              </div>

              <div className="rounded-xl bg-emerald-50 p-5 text-center">
                <h3 className="text-2xl font-bold text-emerald-600">
                  100%
                </h3>

                <p className="mt-1 text-sm text-gray-600">
                  Khmer Style
                </p>
              </div>

              <div className="rounded-xl bg-emerald-50 p-5 text-center">
                <h3 className="text-2xl font-bold text-emerald-600">
                  ❤️
                </h3>

                <p className="mt-1 text-sm text-gray-600">
                  Made With Love
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;