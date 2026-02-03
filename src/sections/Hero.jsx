import { useRef } from "react";
import { Sofa, ShieldCheck, MapPin } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform
} from "framer-motion";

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

export default function Hero() {
  /* Scroll reveal setup */
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const clipReveal = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(100% 0 0 0)", "inset(0% 0 0 0)"]
  );

  return (
    <section
      id="home"
      className="pt-32 pb-24 bg-grayBg overflow-hidden"
      aria-label="Venkateswara Flats Hero Section"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          {/* Trust badge */}
          <motion.div
            variants={fadeUp}
            custom={1}
            whileHover={{ scale: 1.04 }}
            className="inline-block mb-5 px-4 py-2 rounded-full bg-white border border-borderLight text-sm font-medium text-navMuted shadow-sm"
          >
            Premium • 1BHK • Fully Furnished
          </motion.div>

          {/* H1 */}
          <motion.h1
            variants={fadeUp}
            custom={2}
            className="text-3xl lg:text-5xl font-bold leading-tight mb-6 text-navy"
          >
            Premium 1BHK Flats <br />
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
              for Modern Living
            </motion.span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            variants={fadeUp}
            custom={3}
            className="text-lg text-muted mb-6 max-w-xl"
          >
            Discover <strong>fully furnished 1BHK apartments</strong> at
            Venkateswara Flats—designed for professionals and families seeking
            comfort, safety, and excellent connectivity.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            custom={4}
            className="flex flex-wrap gap-4"
          >
            <button className="bg-primary text-white px-7 py-3 rounded-xl text-sm font-medium shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-[2px]">
              Schedule a Visit
            </button>

            <button className="bg-white text-navy px-7 py-3 rounded-xl text-sm font-medium border border-borderLight transition-all duration-300 hover:bg-grayBg hover:-translate-y-[2px]">
              View 1BHK Details
            </button>
          </motion.div>

          {/* Trust Points */}
          <motion.div
            variants={fadeUp}
            custom={5}
            className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl"
          >
            {[
              { Icon: Sofa, title: "100% Furnished", text: "Ready to move-in homes" },
              { Icon: ShieldCheck, title: "24/7 Security", text: "CCTV & gated access" },
              { Icon: MapPin, title: "Prime Location", text: "Well-connected area" },
            ].map(({ Icon, title, text }, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="bg-white border border-borderLight rounded-xl px-4 py-4 shadow-sm flex gap-3 hover:shadow-md"
              >
                <Icon className="text-primary w-6 h-6 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-navy mb-1">
                    {title}
                  </p>
                  <p className="text-xs text-muted leading-tight">
                    {text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

{/* RIGHT IMAGE WITH OVERLAY CARD */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay: 0.2 }}
  className="relative h-full flex items-center"
>
  {/* Image */}
  <img
    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80"
    alt="Modern premium apartment interior"
    loading="lazy"
    className="
      w-full
      h-full
      min-h-[480px]
      object-cover
      rounded-[26px]
      border border-borderLight
      shadow-md
    "
  />

  {/* Overlay Card */}
  <motion.div
    whileHover={{ y: -6 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="
      absolute
      bottom-6
      left-6
      max-w-[320px]
      bg-white/95
      backdrop-blur
      border border-borderLight
      rounded-2xl
      p-6
      shadow-xl
    "
  >
    {/* Accent line */}
    <div className="absolute left-0 top-6 h-10 w-[3px] bg-primary rounded-full" />

    <p className="text-xs uppercase tracking-wide text-muted mb-2">
      Premium Living
    </p>

    <h3 className="text-lg font-semibold text-navy mb-2">
      Thoughtfully Designed Homes
    </h3>

    <p className="text-sm text-muted leading-relaxed">
      Spacious interiors, natural light, and peaceful surroundings
      crafted for everyday comfort.
    </p>
  </motion.div>
</motion.div>


      </div>
    </section>
  );
}
