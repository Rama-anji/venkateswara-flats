import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-10 sm:py-10 bg-white"
      aria-label="Contact Venkateswara Flats"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-navy mb-3">
            Get in Touch
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Reach out directly for availability, pricing, or a site visit.
            We respond quickly via phone or WhatsApp.
          </p>
        </motion.div>

        {/* ACTION CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* CALL */}
          <motion.a
            whileHover={{ y: -6 }}
            href="tel:+919999999999"
            className="
              group
              border border-borderLight
              rounded-2xl
              p-6
              text-center
              shadow-sm
              hover:shadow-lg
              transition
              bg-white
            "
          >
            <div className="
              mx-auto mb-4
              w-14 h-14
              rounded-full
              bg-primary/10
              flex items-center justify-center
              text-primary
              group-hover:bg-primary
              group-hover:text-white
              transition
            ">
              <Phone className="w-6 h-6" />
            </div>
            <p className="font-semibold text-navy">Call Now</p>
            <p className="text-sm text-muted mt-1">
              Speak directly with owner
            </p>
          </motion.a>

          {/* WHATSAPP */}
          <motion.a
            whileHover={{ y: -6 }}
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              border border-borderLight
              rounded-2xl
              p-6
              text-center
              shadow-sm
              hover:shadow-lg
              transition
              bg-white
            "
          >
            <div className="
              mx-auto mb-4
              w-14 h-14
              rounded-full
              bg-green-500/10
              flex items-center justify-center
              text-green-600
              group-hover:bg-green-500
              group-hover:text-white
              transition
            ">
              <MessageCircle className="w-6 h-6" />
            </div>
            <p className="font-semibold text-navy">WhatsApp Chat</p>
            <p className="text-sm text-muted mt-1">
              Instant response
            </p>
          </motion.a>

          {/* LOCATION */}
          <motion.a
            whileHover={{ y: -6 }}
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              border border-borderLight
              rounded-2xl
              p-6
              text-center
              shadow-sm
              hover:shadow-lg
              transition
              bg-white
            "
          >
            <div className="
              mx-auto mb-4
              w-14 h-14
              rounded-full
              bg-primary/10
              flex items-center justify-center
              text-primary
              group-hover:bg-primary
              group-hover:text-white
              transition
            ">
              <MapPin className="w-6 h-6" />
            </div>
            <p className="font-semibold text-navy">View Location</p>
            <p className="text-sm text-muted mt-1">
              Madhapur, Hyderabad
            </p>
          </motion.a>

          {/* EMAIL */}
          <motion.a
            whileHover={{ y: -6 }}
            href="mailto:info@venkateswaraflats.com"
            className="
              group
              border border-borderLight
              rounded-2xl
              p-6
              text-center
              shadow-sm
              hover:shadow-lg
              transition
              bg-white
            "
          >
            <div className="
              mx-auto mb-4
              w-14 h-14
              rounded-full
              bg-primary/10
              flex items-center justify-center
              text-primary
              group-hover:bg-primary
              group-hover:text-white
              transition
            ">
              <Mail className="w-6 h-6" />
            </div>
            <p className="font-semibold text-navy">Email Us</p>
            <p className="text-sm text-muted mt-1">
              For detailed enquiries
            </p>
          </motion.a>

        </div>

        {/* TRUST NOTE */}
        <p className="text-center text-xs text-muted mt-10">
          No forms • No spam • Quick response guaranteed
        </p>
      </div>
    </section>
  );
}
