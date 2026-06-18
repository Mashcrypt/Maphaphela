import { Link } from "react-router";
import { Calendar, Clock, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../config/images";

interface EventCardProps {
  image: string;
  artist: string;
  title: string;
  date: string;
  time: string;
  description: string;
  badge?: string;
  featured?: boolean;
}

export function EventCard({
  image,
  artist,
  title,
  date,
  time,
  description,
  badge,
  featured = false,
}: EventCardProps) {
  const whatsAppBookingUrl = buildWhatsAppUrl(
    `Hello Maphaphela Lounge, I saw your ${title} poster from ${date}. Please share upcoming event dates and table booking options.`,
  );

  return (
    <div
      className={`group relative overflow-hidden rounded-[1.75rem] border border-white/8 bg-[linear-gradient(180deg,rgba(23,23,23,0.98)_0%,rgba(12,12,12,0.98)_100%)] shadow-[0_18px_60px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/30 ${featured ? "lg:col-span-2" : ""}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.12),transparent_42%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className={`relative overflow-hidden bg-neutral-950 ${featured ? "h-[28rem]" : "h-80"}`}>
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain px-3 pb-3 pt-3 transition-transform duration-300 group-hover:scale-[1.015]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/18 to-transparent" />
        {featured && (
          <div className="absolute left-5 top-5 rounded-full bg-amber-500 px-4 py-1 text-sm font-semibold text-black shadow-[0_10px_24px_rgba(245,158,11,0.28)]">
            Featured Poster
          </div>
        )}
        {badge && (
          <div className="absolute right-5 top-5 rounded-full border border-white/12 bg-black/55 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-amber-300 backdrop-blur-sm">
            {badge}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/95 to-transparent" />
      </div>

      <div className="relative p-7">
        <div className="mb-3">
          <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-amber-300">
            Headliner
          </p>
          <h3 className="text-2xl font-bold text-white md:text-[2rem]">{artist}</h3>
        </div>

        <h4 className="mb-4 text-lg text-gray-300">{title}</h4>
        <div className="mb-5 h-px w-full bg-gradient-to-r from-amber-500/70 via-amber-400/20 to-transparent" />

        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm text-gray-300">
            <Calendar className="h-4 w-4 text-amber-400" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm text-gray-300">
            <Clock className="h-4 w-4 text-amber-400" />
            <span>{time}</span>
          </div>
        </div>

        <p className="mb-7 text-sm leading-7 text-gray-400">{description}</p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsAppBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl bg-amber-500 px-4 py-3 text-center font-semibold text-black hover:bg-amber-400"
          >
            <MessageCircle className="mr-2 inline h-4 w-4" />
            Ask on WhatsApp
          </a>
          <Link
            to="/contact"
            className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center font-semibold text-white hover:bg-white/[0.08]"
          >
            <MapPin className="mr-2 inline h-4 w-4" />
            Get Directions
          </Link>
        </div>
      </div>
    </div>
  );
}
