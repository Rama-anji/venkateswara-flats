import { motion } from "framer-motion";
import { Home, Users, Clock } from "lucide-react";

export default function Availability() {
  return (
    <section
      id="availability"
      className="py-10 sm:py-14 bg-White"
      aria-label="Flat Availability at Venkateswara Flats"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h2 className="text-3xl font-bold text-navy mb-2">
            Availability Overview
          </h2>
          <p className="text-muted max-w-xl mx-auto text-sm sm:text-base">
            Current status of 1BHK flats at Venkateswara Flats.
          </p>
        </motion.div>

        {/* AVAILABILITY PANEL */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 items-stretch">

          {/* LEFT – INVENTORY SUMMARY */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="
              group
              relative
              border border-borderLight
              rounded-3xl
              p-6 sm:p-8
              bg-white
              flex flex-col justify-center
              shadow-sm
              hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
              transition-all
            "
          >
            {/* Soft hover glow */}
            <div className="
              absolute inset-0 rounded-3xl
              opacity-0 group-hover:opacity-100
              transition
              bg-gradient-to-br
              from-primary/6 via-transparent to-transparent
              pointer-events-none
            " />

            <p className="relative z-10 text-sm uppercase tracking-wide text-muted mb-4">
              Property Inventory
            </p>

            <div className="relative z-10 flex items-end gap-6">
              <div>
                <p className="text-4xl sm:text-5xl font-bold text-navy">
                  30
                </p>
                <p className="text-sm text-muted mt-1">
                  Total 1BHK Flats
                </p>
              </div>

              <div className="h-12 w-px bg-borderLight" />

              <div>
                <p className="text-4xl sm:text-5xl font-bold text-primary">
                  2
                </p>
                <p className="text-sm text-primary mt-1 font-medium">
                  Available Now
                </p>
              </div>
            </div>

            <p className="relative z-10 text-xs text-muted mt-6">
              Availability updated regularly
            </p>
          </motion.div>

          {/* RIGHT – STATUS DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="
              group
              relative
              border border-borderLight
              rounded-3xl
              p-6 sm:p-8
              bg-white
              flex flex-col justify-center
              gap-5
              shadow-sm
              hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
              transition-all
            "
          >
            {/* Soft hover glow */}
            <div className="
              absolute inset-0 rounded-3xl
              opacity-0 group-hover:opacity-100
              transition
              bg-gradient-to-br
              from-primary/6 via-transparent to-transparent
              pointer-events-none
            " />

            {[
              {
                icon: Home,
                label: "Flat Type",
                value: "1BHK • Fully Furnished",
              },
              {
                icon: Clock,
                label: "Availability",
                value: "Immediate Occupancy",
              },
              {
                icon: Users,
                label: "Preferred Tenants",
                value: "Family / Working Professionals",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative z-10 flex items-center gap-4"
              >
                <div className="
                  w-11 h-11
                  rounded-xl
                  bg-primary/10
                  text-primary
                  flex items-center justify-center
                  transition
                  group-hover:bg-primary
                  group-hover:text-white
                ">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted">
                    {item.label}
                  </p>
                  <p className="font-semibold text-navy text-sm sm:text-base">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
