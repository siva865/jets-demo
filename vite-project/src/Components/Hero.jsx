import { motion } from "framer-motion";
import { GoArrowDownRight, GoArrowUpRight } from "react-icons/go";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=2400&q=90"
          alt="Private Jet"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] flex-col justify-end px-6 pb-10 md:px-10 md:pb-14 lg:px-14">
        <div className="max-w-6xl">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/70 md:text-xs"
          >
            Private Aviation • Elevated
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5,
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-5xl text-[15vw] font-light leading-[0.78] tracking-[-0.07em] md:text-[11vw] lg:text-[9.5vw]"
          >
            Beyond
            <br />
            <span className="ml-[8vw]">ordinary.</span>
          </motion.h1>
        </div>

        <div className="mt-10 flex items-end justify-between gap-5 md:mt-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="max-w-xs text-xs font-light leading-6 text-white/75 md:text-sm"
          >
            Private jet travel designed around your time, your destination and
            your way of travelling.
          </motion.p>

          <motion.a
            href="#fleet"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="group flex items-center gap-3"
          >
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/80 sm:block">
              Explore our fleet
            </span>

            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 transition-all duration-500 group-hover:bg-white group-hover:text-black">
              <GoArrowDownRight
                size={20}
                className="transition-transform duration-500 group-hover:rotate-[-45deg]"
              />
            </span>
          </motion.a>
        </div>
      </div>

      {/* Top Right Label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute right-7 top-32 z-10 hidden md:block"
      >
        <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/60">
          <span className="h-px w-8 bg-white/40" />
          Global Private Aviation
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;