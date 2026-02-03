import { PhoneCall, MessageCircle, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingCTA() {
  // State to control Scroll-To-Top button visibility
  const [showScroll, setShowScroll] = useState(false);

  /* -------------------------------------------------------
     Detect Page Scroll
     - Show scroll button only when user scrolls down 300px
  -------------------------------------------------------- */
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup event listener when component unmounts
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* -------------------------------------------------------
     Scroll To Top Function
     - Smoothly scrolls user back to the top of the page
  -------------------------------------------------------- */
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      {/* -------------------------------
          Call Button (Blue)
      -------------------------------- */}
      <a
        href="tel:+919999999999"
        className="w-14 h-14 flex items-center justify-center rounded-full
        bg-blue-600 border border-white/20
        shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300
        text-white"
      >
        <PhoneCall className="w-6 h-6" />
      </a>

      {/* -------------------------------
          WhatsApp Button (Green)
      -------------------------------- */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 flex items-center justify-center rounded-full
        bg-green-500 shadow-xl hover:shadow-2xl hover:scale-110
        transition-all duration-300 text-white"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* -------------------------------
          Scroll To Top Button (Visible on Scroll)
      -------------------------------- */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="w-14 h-14 flex items-center justify-center rounded-full
          bg-black/70 backdrop-blur-xl border border-white/20
          shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300
          text-white animate-pulse"
        >
          <ArrowUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}