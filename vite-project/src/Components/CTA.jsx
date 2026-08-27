import { motion } from "framer-motion";
import { GoArrowUpRight } from "react-icons/go";

const CTA = () => {
  return (
    <section
      id="contact"
      className="relative min-h-[80vh] overflow-hidden bg-black text-white"
    >
      <img
        src="https://images.unsplash.com/photo-1559268950-2d7ceb2efa3a?auto=format&fit=crop&w=2400&q=90"
        alt="Private jet"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />

      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 flex min-h-[80vh] flex-col justify-between px-6 py-10 md:px-10 md:py-14 lg:px-14">
        <div className="flex justify-between">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/60">
            06 — Begin Your Journey
          </p>

          <p className="hidden text-[10px] uppercase tracking-[0.2em] text-white/50 md:block">
            Available Worldwide
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="max-w-6xl text-6xl font-light leading-[0.8] tracking-[-0.07em] md:text-8xl lg:text-[9vw]">
            Your next
            <br />
            journey awaits.
          </h2>

          <a
            href="mailto:charter@tenxreservedjets.com"
            className="group mt-12 inline-flex items-center gap-5"
          >
            <span className="text-xs uppercase tracking-[0.2em]">
              Request a charter
            </span>

            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 transition-all duration-500 group-hover:bg-white group-hover:text-black">
              <GoArrowUpRight size={20} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;