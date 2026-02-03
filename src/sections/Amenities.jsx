import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Building2,
  Car,
  Baby,
  Droplets,
} from "lucide-react";

const amenities = [
  {
    icon: ShieldCheck,
    title: "24/7 Security",
    desc: "Round-the-clock surveillance & controlled access",
  },
  {
    icon: Zap,
    title: "Power Backup",
    desc: "Uninterrupted electricity for essential needs",
  },
  {
    icon: Building2,
    title: "Lift Facility",
    desc: "Smooth and reliable access to all floors",
  },
  {
    icon: Car,
    title: "Parking Area",
    desc: "Dedicated & well-organized parking spaces",
  },
  {
    icon: Baby,
    title: "Children’s Play Area",
    desc: "Safe outdoor space for kids to enjoy",
  },
  {
    icon: Droplets,
    title: "Water Supply",
    desc: "Continuous and well-managed water system",
  },
];

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="py-10 sm:py-10 bg-grayBg"
      aria-label="Amenities at Venkateswara Flats"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        {/* CENTER HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 sm:mb-20 text-center"
        >
          <h2
            className="
              font-bold text-navy mb-4
              text-[clamp(1.8rem,4vw,3rem)]
              sm:whitespace-nowrap
            "
          >
            Thoughtfully Curated Amenities
          </h2>

          <p className="text-muted max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
            Every amenity at Venkateswara Flats is designed to enhance
            everyday living—bringing safety, convenience, and peace of mind
            into your home.
          </p>
        </motion.div>

        {/* AMENITIES GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {amenities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -8 }}
              className="
                group
                relative
                pt-12 sm:pt-14
                pb-8 sm:pb-10
                px-6 sm:px-8
                rounded-3xl
                bg-white/80 backdrop-blur
                border border-borderLight
                shadow-[0_12px_36px_rgba(0,0,0,0.06)]
                hover:shadow-[0_22px_60px_rgba(0,0,0,0.12)]
                transition-all
                text-center
              "
            >
              {/* ICON FLOATING CIRCLE */}
              <div
                className="
                  absolute
                  -top-6 sm:-top-8
                  left-1/2 -translate-x-1/2
                  w-14 h-14 sm:w-16 sm:h-16
                  rounded-full
                  bg-white
                  border border-borderLight
                  shadow-lg
                  flex items-center justify-center
                  text-primary
                  group-hover:bg-primary
                  group-hover:text-white
                  transition-colors
                "
              >
                <item.icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>

              {/* CONTENT */}
              <h4 className="font-semibold text-navy text-base sm:text-lg mb-2">
                {item.title}
              </h4>

              <p className="text-sm text-muted leading-relaxed">
                {item.desc}
              </p>

              {/* SOFT HOVER GLOW */}
              <div
                className="
                  absolute inset-0 rounded-3xl
                  opacity-0 group-hover:opacity-100
                  transition
                  bg-gradient-to-b
                  from-primary/6 to-transparent
                  pointer-events-none
                "
              />
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
