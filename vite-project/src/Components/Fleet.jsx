import { motion } from "framer-motion";
import { GoArrowUpRight } from "react-icons/go";

const aircraft = [
  {
    name: "Light Jets",
    description: "Efficient. Agile. Effortless.",
    image:
      "https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1600&q=90",
  },
  {
    name: "Midsize Jets",
    description: "Comfort for longer journeys.",
    image:
      "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1600&q=90",
  },
  {
    name: "Heavy Jets",
    description: "Ultimate long-range luxury.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=90",
  },
];

const Fleet = () => {
  return (
    <section id="fleet" className="bg-[#f3f1ec] px-6 py-28 md:px-10 md:py-40 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-20 flex items-end justify-between">
          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-black/45">
              03 — Our Fleet
            </p>

            <h2 className="text-6xl font-light tracking-[-0.06em] md:text-8xl">
              Aircraft.
            </h2>
          </div>

          <p className="hidden max-w-xs text-sm leading-6 text-black/50 md:block">
            A carefully selected range of aircraft for every journey and every
            occasion.
          </p>
        </div>

        <div className="space-y-8">
          {aircraft.map((plane, index) => (
            <motion.div
              key={plane.name}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative h-[55vh] overflow-hidden bg-black md:h-[70vh]"
            >
              <img
                src={plane.image}
                alt={plane.name}
                className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between text-white md:bottom-10 md:left-10 md:right-10">
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/60">
                    0{index + 1}
                  </p>

                  <h3 className="text-4xl font-light tracking-[-0.04em] md:text-6xl">
                    {plane.name}
                  </h3>

                  <p className="mt-3 text-sm text-white/60">
                    {plane.description}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition-all duration-500 group-hover:bg-white group-hover:text-black">
                  <GoArrowUpRight size={19} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;