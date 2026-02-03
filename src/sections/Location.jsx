import { motion } from "framer-motion";
import { MapPin, School, Hospital, Bus } from "lucide-react";

export default function Location() {
  return (
    <section
      id="location"
      className="py-10 sm:py-10 bg-grayBg"
      aria-label="Location of Venkateswara Flats in Madhapur"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-12 items-stretch">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="h-full flex flex-col justify-center"
        >
          {/* Section label */}
          <p className="uppercase tracking-widest text-xs text-primary mb-4">
            Connectivity & Convenience
          </p>

          {/* HEADING (3xl ONLY) */}
          <h2 className="text-3xl font-bold text-navy mb-3">
            Prime Location in Madhapur
          </h2>

          {/* SEO paragraph */}
          <p className="text-muted text-base max-w-xl mb-6 leading-relaxed">
            <strong>Venkateswara Flats</strong> is located in
            <strong> Madhapur</strong>, offering easy access to IT hubs,
            educational institutions, healthcare facilities, and public
            transport for effortless everyday living.
          </p>

          {/* LOCATION HIGHLIGHTS */}
          <div className="space-y-4 max-w-xl">
            {[
              {
                icon: MapPin,
                title: "Close to Main Road",
                text: "Quick access to major junctions",
              },
              {
                icon: School,
                title: "Schools & Colleges Nearby",
                text: "Reputed institutions within reach",
              },
              {
                icon: Hospital,
                title: "Hospitals Within 5 Minutes",
                text: "Multi-specialty healthcare close by",
              },
              {
                icon: Bus,
                title: "Easy Public Transport",
                text: "Metro, buses & cabs available",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.25 }}
                className="
                  flex items-start gap-3
                  bg-white/70 backdrop-blur
                  border border-borderLight
                  rounded-xl
                  px-4 py-3
                  shadow-sm
                  hover:shadow-md
                  transition
                "
              >
                <div className="
                  w-9 h-9
                  rounded-lg
                  flex items-center justify-center
                  bg-primary/10
                  text-primary
                ">
                  <item.icon className="w-4 h-4" />
                </div>

                <div>
                  <p className="font-semibold text-navy text-sm mb-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted leading-snug">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT MAP / VISUAL */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="relative h-full min-h-[260px] sm:min-h-[340px]"
        >
          <div
            className="
              absolute inset-0
              rounded-3xl
              bg-white
              border border-borderLight
              shadow-md
              overflow-hidden
            "
          >
            {/* Placeholder */}
            <div className="
              w-full h-full
              bg-gradient-to-br
              from-gray-100 to-gray-200
              flex items-center justify-center
              text-xs text-muted
            ">
              Map / Location Preview
            </div>

            {/* Overlay badge */}
            <div className="
              absolute bottom-4 left-4
              bg-white/95 backdrop-blur
              border border-borderLight
              rounded-xl
              px-4 py-2
              shadow
            ">
              <p className="text-sm font-semibold text-navy">
                Madhapur
              </p>
              <p className="text-xs text-muted">
                Prime residential area
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
