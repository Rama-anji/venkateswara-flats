import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-10 sm:py-10 bg-grayBg"
      aria-label="Resident Testimonials"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-navy mb-3">
            What Residents Say
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            A few words from people who already call Venkateswara Flats home.
          </p>
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {[
            {
              name: "Ramesh K",
              role: "Software Engineer, Hitec City",
              text:
                "The flat is well-maintained and fully furnished exactly as shown. Peaceful surroundings and very convenient for daily commute.",
            },
            {
              name: "Sowmya R",
              role: "IT Professional",
              text:
                "I liked the cleanliness, security, and quick response from the owner. Perfect place for working professionals.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="
                relative
                bg-white
                border border-borderLight
                rounded-2xl
                p-6
                shadow-sm
                hover:shadow-md
                transition
              "
            >
              <Quote className="w-6 h-6 text-primary/30 mb-4" />

              <p className="text-sm text-muted leading-relaxed mb-5">
                “{item.text}”
              </p>

              <div>
                <p className="font-semibold text-navy text-sm">
                  {item.name}
                </p>
                <p className="text-xs text-muted">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
