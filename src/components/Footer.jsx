import { Phone, MessageCircle, MapPin, Home } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white" aria-label="Footer – Venkateswara Flats">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* BRAND */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-primary" />
              <h3 className="text-sm text-white font-semibold tracking-wide">
                Venkateswara Flats
              </h3>
            </div>

            <p className="text-sm text-white/70 leading-relaxed">
              Premium fully furnished <span className="text-white">1BHK flats</span>{" "}
              for rent in Madhapur, designed for peaceful and modern living.
            </p>

            <p className="text-xs text-white/50">
              Established Residential Property
            </p>
          </div>

          {/* PROPERTY INFO */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
              Property Info
            </h4>

            <ul className="space-y-2 text-sm text-white/70">
              {[
                "1BHK Fully Furnished Homes",
                "Immediate Availability",
                "Family & Professionals Preferred",
                "Secure Residential Community",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-xs text-white/50">
              Transparent rental details
            </p>
          </div>

          {/* LOCATION */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
              Location
            </h4>

            <div className="flex gap-3 text-sm text-white/70 leading-relaxed">
              <MapPin className="w-4 h-4 mt-1 text-primary" />
              <span>
                Madhapur<br />
                Hyderabad, Telangana<br />
                India
              </span>
            </div>

            <p className="text-xs text-white/50">
              Prime residential locality
            </p>
          </div>

          {/* CONTACT */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white">
              Contact
            </h4>

            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>+91 99999 99999</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span>WhatsApp Available</span>
              </li>
            </ul>

            <p className="text-xs text-white/50">
              Call or message for details
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-8 h-px bg-white/10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Venkateswara Flats. All rights reserved.
          </p>
          <p className="text-white/50">
            Premium 1BHK Rental Homes • Madhapur
          </p>
        </div>
      </div>
    </footer>
  );
}
