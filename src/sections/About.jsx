import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-10 bg-white "
      aria-label="About Venkateswara Flats"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-stretch">

        {/* IMAGE BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative h-full min-h-[420px] flex items-center"
        >
          <motion.img
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80"
            alt="Modern 1BHK fully furnished apartment interior"
            loading="lazy"
            width={1600}
            height={900}
            className="
              w-full
              h-full
              object-cover
              rounded-[28px]
              border border-borderLight
              shadow-lg
            "
          />

          {/* Overlay card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="
              absolute bottom-6 left-6
              bg-white/95 backdrop-blur
              border border-borderLight
              rounded-2xl
              px-6 py-4
              shadow-xl
              max-w-[260px]
            "
          >
            <p className="text-sm font-semibold text-navy">
              Peaceful Community Living
            </p>
            <p className="text-xs text-muted mt-1">
              Designed for comfort & privacy
            </p>
          </motion.div>
        </motion.div>

        {/* CONTENT BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="h-full flex flex-col justify-center"
        >
<h2
  className="
    font-bold leading-tight mb-6 text-navy
    text-[clamp(1.75rem,4vw,3rem)]
    lg:whitespace-nowrap
  "
>
  About{" "}
  <motion.span
    className="
      inline-block
      bg-gradient-to-r
      from-[#B71C1C]
      via-[#F44336]
      to-[#D32F2F]
      bg-[length:220%_100%]
      bg-clip-text text-transparent
    "
    animate={{ backgroundPositionX: ["0%", "220%"] }}
    transition={{
      duration: 4,
      ease: "easeInOut",
      repeat: Infinity,
    }}
  >
    Venkateswara Flats
  </motion.span>
</h2>


          {/* SEO Paragraphs */}
          <p className="text-lg text-muted mb-6 max-w-xl">
            <strong>Venkateswara Flats</strong> offers
            <strong> premium 1BHK fully furnished flats for rent</strong>,
            thoughtfully designed for professionals, couples, and small families
            seeking a comfortable and secure lifestyle.
          </p>

          <p className="text-muted mb-8 max-w-xl">
            Every home features modern interiors, excellent ventilation, and
            quality finishes—ensuring natural light, privacy, and long-term
            value. Located in a well-connected neighborhood, daily essentials,
            workplaces, and transport are always within easy reach.
          </p>

          {/* Trust Highlights */}
          <div className="grid sm:grid-cols-3 gap-6 max-w-xl">
            {[
              { title: "1BHK", text: "Spacious Layouts" },
              { title: "100%", text: "Fully Furnished" },
              { title: "24/7", text: "Safe & Secure" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 240, damping: 18 }}
                className="
                  border border-borderLight
                  rounded-2xl
                  p-5
                  bg-white
                  shadow-sm
                  hover:shadow-md
                "
              >
                <p className="text-xl font-bold text-navy">
                  {item.title}
                </p>
                <p className="text-sm text-muted mt-1">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
