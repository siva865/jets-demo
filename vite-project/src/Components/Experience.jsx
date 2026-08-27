import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="bg-[#111] text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative h-[70vh] overflow-hidden lg:h-[100vh]">
          <motion.img
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4 }}
            src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=1800&q=90"
            alt="Private aviation experience"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex items-center px-6 py-24 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="max-w-xl"
          >
            <p className="mb-8 text-[10px] uppercase tracking-[0.25em] text-white/40">
              02 — The Experience
            </p>

            <h2 className="text-5xl font-light leading-[0.9] tracking-[-0.05em] md:text-7xl">
              Travel without compromise.
            </h2>

            <p className="mt-10 text-sm leading-7 text-white/55 md:text-base">
              From departure to arrival, every detail is designed around you.
              Access exceptional aircraft, seamless service and destinations
              beyond the ordinary.
            </p>

            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-white/15 pt-8">
              <div>
                <p className="text-3xl font-light">24/7</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-white/40">
                  Global Assistance
                </p>
              </div>

              <div>
                <p className="text-3xl font-light">100+</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-white/40">
                  Destinations
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;