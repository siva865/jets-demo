const Footer = () => {
  return (
    <footer className="bg-[#111] px-6 py-12 text-white md:px-10 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-light tracking-[-0.04em]">
              TENX RESERVED JETS
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-6 text-white/40">
              Exceptional private aviation experiences, wherever your journey
              takes you.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/30">
              Explore
            </p>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <a href="#fleet" className="hover:text-white">
                Our Fleet
              </a>
              <a href="#experience" className="hover:text-white">
                Experience
              </a>
              <a href="#destinations" className="hover:text-white">
                Destinations
              </a>
              <a href="#about" className="hover:text-white">
                About
              </a>
            </div>
          </div>

          <div>
            <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/30">
              Contact
            </p>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <a href="mailto:charter@tenxreservedjets.com">
                charter@tenxreservedjets.com
              </a>
              <a href="tel:+10000000000">+1 000 000 0000</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-[9px] uppercase tracking-[0.18em] text-white/30 md:flex-row">
          <p>© 2026 TenX Reserved Jets</p>

          <p>Private Aviation Worldwide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;