export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">

      {/* Call */}
      <a
        href="tel:+919999999999"
        className="bg-navy text-white px-4 py-3 rounded-full shadow-lg text-sm"
      >
        📞 Call
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white px-4 py-3 rounded-full shadow-lg text-sm"
      >
        💬 WhatsApp
      </a>

    </div>
  );
}
