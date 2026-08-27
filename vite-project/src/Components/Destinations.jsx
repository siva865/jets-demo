import { motion } from "framer-motion";

const destinations = [
  {
    number: "01",
    city: "Dubai",
    country: "United Arab Emirates",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "02",
    city: "Monaco",
    country: "Principality of Monaco",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "03",
    city: "Miami",
    country: "United States",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=90",
  },
  {
    number: "04",
    city: "New York",
    country: "United States",
    image:
      "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=1200&q=90",
  },
];

const Destinations = () => {
  return (
    <section
      id="destinations"
      className="bg-[#dedbd3] px-6 py-28 md:px-10 md:py-40 lg:px-14"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-20">
          <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-black/45">
            04 — Destinations
          </p>

          <h2 className="max-w-5xl text-6xl font-light leading-[0.85] tracking-[-0.06em] md:text-8xl lg:text-[9vw]">
            Wherever
            <br />
            you desire.
          </h2>
        </div>

        <div className="divide-y divide-black/15 border-y border-black/15">
          {destinations.map((destination) => (
            <motion.div
              key={destination.city}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="group relative flex items-center justify-between py-7 md:py-10"
            >
              <div className="flex items-center gap-6 md:gap-14">
                <span className="text-[10px] text-black/40">
                  {destination.number}
                </span>

                <div>
                  <h3 className="text-3xl font-light tracking-[-0.04em] md:text-5xl">
                    {destination.city}
                  </h3>

                  <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-black/40">
                    {destination.country}
                  </p>
                </div>
              </div>

              <div className="relative hidden h-24 w-40 overflow-hidden md:block lg:h-28 lg:w-52">
                <img
                  src={destination.image}
                  alt={destination.city}
                  className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;