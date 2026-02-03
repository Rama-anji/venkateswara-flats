import { motion } from "framer-motion";

const images = [
  {
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    alt: "Premium living room interior",
  },
  {
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern bedroom with natural light",
  },
  {
    src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",
    alt: "Stylish furnished apartment interior",
  },
  {
    src: "https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=1200&q=80",
    alt: "Minimalist dining and living space",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury apartment interiors",
  },
  {
    src: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
    alt: "Well-lit modern apartment",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-10 bg-white"
      aria-label="Gallery of Venkateswara Flats"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2
            className="
              font-bold text-navy mb-4
              text-[clamp(2rem,4vw,3rem)]
              whitespace-nowrap
            "
          >
            Gallery
          </h2>

          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            A glimpse into thoughtfully designed interiors and premium
            living spaces at Venkateswara Flats.
          </p>
        </motion.div>

        {/* IMAGE GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border border-borderLight
                shadow-[0_12px_40px_rgba(0,0,0,0.08)]
                hover:shadow-[0_22px_60px_rgba(0,0,0,0.15)]
                transition-all
              "
            >
              {/* IMAGE */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="
                  w-full h-[260px]
                  object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-110
                "
              />

              {/* OVERLAY */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/40 via-black/10 to-transparent
                  opacity-0 group-hover:opacity-100
                  transition
                "
              />

              {/* CAPTION */}
              <div
                className="
                  absolute bottom-4 left-4 right-4
                  opacity-0 group-hover:opacity-100
                  transition
                "
              >
                <p className="text-white text-sm font-medium">
                  Premium Apartment Interior
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
