import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoCloseOutline } from "react-icons/io5";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Fleet", href: "#fleet" },
  { name: "Experience", href: "#experience" },
  { name: "Destinations", href: "#destinations" },
  { name: "About", href: "#about" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 z-50 w-full px-5 py-5 md:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between rounded-full border border-white/20 bg-black/15 px-5 py-3 backdrop-blur-md md:px-7">
          <a
            href="#home"
            className="text-[15px] font-medium tracking-[0.18em] text-white"
          >
            TENX
            <span className="ml-1 font-light tracking-[0.08em]">
              RESERVED JETS
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.16em] text-white/80 transition-colors duration-300 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-white px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.15em] text-black transition-transform duration-300 hover:scale-105 md:block"
          >
            Enquire
          </a>

          <button
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white md:hidden"
          >
            <HiOutlineMenuAlt3 size={20} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#111111] px-6 py-6 text-white"
          >
            <div className="flex items-center justify-between">
              <span className="text-[15px] tracking-[0.18em]">
                TENX RESERVED JETS
              </span>

              <button
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
              >
                <IoCloseOutline size={25} />
              </button>
            </div>

            <div className="mt-24 flex flex-col gap-7">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.5,
                  }}
                  className="text-4xl font-light tracking-tight"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="absolute bottom-10 left-6 right-6">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-white py-4 text-center text-xs uppercase tracking-[0.2em] text-black"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;