import { motion } from "framer-motion";

const Intro = () => {
  return (
    <section className="bg-[#f3f1ec] px-6 py-28 md:px-10 md:py-40 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-16 lg:grid-cols-[0.35fr_1fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-black/50">
              01 — The Journey
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <h2 className="max-w-5xl text-5xl font-light leading-[0.95] tracking-[-0.05em] md:text-7xl lg:text-[7.5vw]">
              Your journey should feel as extraordinary as the destination.
            </h2>

            <p className="mt-12 max-w-xl text-sm leading-7 text-black/60 md:text-base">
              TenX Reserved Jets connects you with exceptional private aviation
              experiences built around comfort, flexibility and complete
              discretion.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Intro;