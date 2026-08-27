import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="bg-white px-6 py-28 md:px-10 md:py-40 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-20 lg:grid-cols-[0.4fr_1fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
              05 — TenX
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <h2 className="text-5xl font-light leading-[0.9] tracking-[-0.05em] md:text-7xl lg:text-[7vw]">
              Private aviation,
              <br />
              <span className="text-black/30">reimagined.</span>
            </h2>

            <div className="mt-16 grid gap-10 md:grid-cols-2">
              <p className="text-sm leading-7 text-black/55 md:text-base">
                At TenX Reserved Jets, we believe private aviation is more
                than simply getting from one place to another. It is freedom,
                time and an experience designed entirely around you.
              </p>

              <p className="text-sm leading-7 text-black/55 md:text-base">
                Our approach combines personalised service, exceptional
                aircraft and access to a global network of destinations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;