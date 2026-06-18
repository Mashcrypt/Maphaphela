import { Link } from "react-router";
import { Facebook, Instagram, Music2, Phone, MapPin, Mail, Clock } from "lucide-react";
import { contact, images } from "../config/images";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[linear-gradient(180deg,#060606_0%,#0b0b0b_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-14 w-14 overflow-hidden rounded-full border border-amber-500/40 bg-white/5 shadow-[0_0_30px_rgba(245,158,11,0.12)]">
                <img
                  src={images.brand.logo}
                  alt="Maphaphela Lounge logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-amber-400">Maphaphela</span>
                <span className="text-xs tracking-[0.35em] text-amber-500">LOUNGE</span>
              </div>
            </div>
            <p className="mb-4 text-sm text-gray-400">
              Your destination for live events, quality food, chilled drinks, and safe weekend energy.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/p/Maphaphela-Lounge-61565652420249/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 hover:border-amber-400/30 hover:text-amber-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/maphaphela_lounge/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 hover:border-amber-400/30 hover:text-amber-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@maphaphela_lounge"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/5 p-2.5 text-gray-400 hover:border-amber-400/30 hover:text-amber-300"
                aria-label="TikTok"
              >
                <Music2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-400 hover:text-amber-400">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-amber-400">About Us</Link></li>
              <li><Link to="/events" className="text-gray-400 hover:text-amber-400">Upcoming Events</Link></li>
              <li><Link to="/menu" className="text-gray-400 hover:text-amber-400">Menu</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-amber-400">Services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-amber-400" />
                <a href={`tel:${contact.phone}`} className="text-gray-400 hover:text-amber-400">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-amber-400" />
                <a href="mailto:info@maphaphelalounge.com" className="text-gray-400 hover:text-amber-400">
                  info@maphaphelalounge.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Opening Hours</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">Mon - Thu</p>
                  <p>11:00 AM - 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">Fri - Sun</p>
                  <p>11:00 AM - Late</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row">
            <p>&copy; {new Date().getFullYear()} Maphaphela Lounge. All rights reserved.</p>
            <p className="text-amber-300">A safe, vibrant place to eat, relax, and enjoy the weekend.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
