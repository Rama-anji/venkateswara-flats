import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Homes", id: "flats" },        // 1BHK section
  { label: "Amenities", id: "amenities" },
  { label: "Gallery", id: "gallery" },
  { label: "Location", id: "location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  /* Scroll spy + shrink effect */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      NAV_LINKS.forEach((link) => {
        const section = document.getElementById(link.id);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(link.id);
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <motion.header
      className="
        fixed top-0 w-full z-50
        bg-white border-b border-borderLight
        transition-all duration-300
      "
      animate={{ height: scrolled ? 65 : 76 }}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between"
        aria-label="Primary Navigation"
      >
        {/* LOGO */}
        <div
          onClick={() => scrollToSection("home")}
          className="cursor-pointer text-[1.05rem] font-semibold tracking-wide text-navy"
        >
          Venkateswara Flats
        </div>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;

            return (
              <li
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`
                  relative cursor-pointer text-sm font-medium transition
                  ${isActive ? "text-navy" : "text-muted hover:text-navy"}
                `}
              >
                {link.label}

                {/* Active underline */}
                <span
                  className={`
                    absolute left-0 -bottom-1 h-[2px] bg-primary rounded-full
                    transition-all duration-300
                    ${isActive ? "w-full" : "w-0"}
                  `}
                />
              </li>
            );
          })}

          {/* CTA */}
          <button
            onClick={() => scrollToSection("contact")}
            className="
              ml-2 px-6 py-2
              rounded-xl text-sm font-medium
              bg-primary text-white
              shadow-sm hover:shadow-md
              transition
            "
          >
            Enquire Now
          </button>
        </ul>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-navy text-2xl"
          aria-label={menuOpen ? "Close Menu" : "Open Menu"}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="
              lg:hidden
              bg-white
              border-t border-borderLight
              shadow-lg
            "
          >
            <ul className="flex flex-col px-6 py-6 gap-5">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`
                    text-base font-medium cursor-pointer
                    ${active === link.id ? "text-primary" : "text-navy"}
                  `}
                >
                  {link.label}
                </li>
              ))}

              {/* MOBILE CTA */}
              <button
                onClick={() => scrollToSection("contact")}
                className="
                  mt-4 py-3
                  rounded-xl text-sm font-medium
                  bg-primary text-white
                "
              >
                Enquire Now
              </button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
