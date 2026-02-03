import { motion } from "framer-motion";
import { BedDouble, Sofa, Ruler, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function OneBHKAlt() {
  return (
    <section
      id="flats"
      className="py-10 bg-white"
      aria-label="1BHK Flats at Venkateswara Flats"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-16"
        >
          <img
            src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1800&q=80"
            alt="Premium 1BHK fully furnished apartment interior"
            loading="lazy"
            className="
              w-full
              h-[420px] sm:h-[520px]
              object-cover
              rounded-[28px]
              border border-borderLight
              shadow-lg
            "
          />

          {/* Overlay label */}
          <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur px-6 py-4 rounded-2xl shadow-lg">
            <p className="text-sm font-semibold text-navy">
              Premium 1BHK Flats
            </p>
            <p className="text-xs text-muted mt-1">
              Fully Furnished & Ready to Move
            </p>
          </div>
        </motion.div>

<section
  className="w-full overflow-x"
  aria-labelledby="onebhk-heading"
>
  <div
    className="
      grid
      grid-cols-1
      lg:grid-cols-[1.2fr_1fr]
      gap-10 lg:gap-20
      items-stretch
    "
  >
    {/* LEFT — PREMIUM CONTENT PANEL */}
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className="
        relative
        h-auto lg:h-[27rem]
        rounded-[24px] lg:rounded-[28px]
        bg-gradient-to-br from-white to-slate-50
        border border-borderLight
        shadow-[0_30px_80px_rgba(0,0,0,0.06)]
        p-7 sm:p-8 lg:p-10
        flex flex-col justify-between
        overflow-hidden
      "
      aria-describedby="onebhk-description"
    >
      {/* Decorative background (hidden from SEO) */}
      <div
        aria-hidden="true"
        className="
          absolute -top-24 -right-24
          w-64 h-64
          rounded-full
          bg-primary/5
          blur-3xl
        "
      />

      {/* Content */}
      <header className="relative z-10">
        <p className="uppercase tracking-widest text-xs text-primary mb-4">
          Premium Living
        </p>

        <h2
          id="onebhk-heading"
          className="text-3xl font-bold leading-tight mb-6 text-navy"
        >
          Thoughtfully Designed <br /> 1BHK Homes
        </h2>

        <p
          id="onebhk-description"
          className="text-lg text-muted max-w-xl leading-relaxed mb-5"
        >
          Our <strong>1BHK residences</strong> blend modern design with everyday
          comfort—crafted for those who value privacy, functionality, and
          understated luxury.
        </p>

        <p className="text-muted max-w-xl leading-relaxed">
          Intelligent layouts, premium furnishings, and generous ventilation
          ensure every home feels open, bright, and refined.
        </p>
      </header>

      {/* Divider */}
      <div className="relative z-10 mt-8">
        <span className="block h-[3px] w-24 bg-primary rounded-full" />
      </div>
    </motion.article>

    {/* RIGHT — FEATURE RAIL */}
    <div
      className="
        h-auto lg:h-[27rem]
        flex flex-col
        justify-between
        gap-2 lg:gap-3
      "
      role="list"
      aria-label="1BHK home features"
    >
      {[
        {
          icon: BedDouble,
          title: "Spacious Bedroom",
          text: "Calm, airy spaces designed for comfort and natural light",
        },
        {
          icon: Sofa,
          title: "Fully Furnished",
          text: "Modern interiors with ready-to-move-in convenience",
        },
        {
          icon: Ruler,
          title: "Smart Planning",
          text: "Optimized layouts with zero space wastage",
        },
        {
          icon: Users,
          title: "Family Friendly",
          text: "Ideal for couples and small families",
        },
      ].map((item, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="
            relative
            rounded-2xl
            bg-white/80 backdrop-blur
            border border-borderLight
            px-5 lg:px-6
            py-5
            shadow-[0_14px_40px_rgba(0,0,0,0.05)]
            hover:shadow-[0_22px_60px_rgba(0,0,0,0.1)]
            transition-all
            flex items-start gap-4 lg:gap-5
          "
          role="listitem"
        >
          {/* Icon */}
          <div
            className="
              flex items-center justify-center
              w-12 h-12
              rounded-xl
              bg-primary/10
              text-primary
            "
            aria-hidden="true"
          >
            <item.icon className="w-6 h-6" />
          </div>

          {/* Text */}
          <div>
            <h3 className="font-semibold text-navy mb-1 text-base">
              {item.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {item.text}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>



      </div>
    </section>
  );
}
