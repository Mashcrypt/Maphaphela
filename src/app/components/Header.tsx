import { Link, useLocation } from "react-router";
import { navigation } from "../config/navigation";
import { Menu, X, Phone, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { contact, images } from "../config/images";

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-black/75 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between sm:h-20">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-amber-500/40 bg-white/5 shadow-[0_0_30px_rgba(245,158,11,0.15)] sm:h-12 sm:w-12">
              <img
                src={images.brand.logo}
                alt="Maphaphela Lounge logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[1.15rem] font-bold text-amber-300 sm:text-[1.7rem]">Maphaphela</span>
              <span className="text-[0.5rem] tracking-[0.34em] text-white/55 sm:text-[0.68rem] sm:tracking-[0.42em]">LOUNGE</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-amber-500/14 text-amber-300 ring-1 ring-amber-400/30"
                      : "text-white/78 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <a
              href={contact.whatsAppBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black shadow-[0_10px_30px_rgba(245,158,11,0.18)] hover:bg-amber-400"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Booking
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-full border border-white/10 bg-white/5 p-2 text-white md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/8 bg-black/95 md:hidden">
          <nav className="space-y-3 px-4 py-6">
            {navigation.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium ${
                    isActive
                      ? "bg-amber-500/12 text-amber-300 ring-1 ring-amber-400/25"
                      : "text-white hover:bg-white/6 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
            <div className="space-y-3 border-t border-white/8 pt-4">
              <a
                href={contact.whatsAppBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-amber-300"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Booking
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3 text-sm text-amber-300"
              >
                <Phone className="h-4 w-4" />
                {contact.phone}
              </a>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-amber-300"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
