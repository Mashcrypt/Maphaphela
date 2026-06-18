import { EventCard } from "../components/EventCard";
import { EventSubscriptionSection } from "../components/EventSubscriptionSection";
import { contact, images } from "../config/images";
import { featuredEvent, upcomingEvents } from "../config/events";
import { Calendar, MessageCircle, Phone } from "lucide-react";

export function Events() {
  return (
    <div className="bg-neutral-950">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={images.events.livePerformance}
            alt="Maphaphela Lounge events archive"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-12 h-12 text-amber-400" />
            <h1 className="text-5xl md:text-6xl font-bold text-white">
              Events <span className="text-amber-400">Archive</span>
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-2xl">
            A look back at the posters, artists, and event moments that helped shape the Maphaphela Lounge experience.
          </p>
        </div>
      </section>

      {/* Featured Event Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Featured Poster
            </h2>
            <p className="text-gray-400">A standout poster from our past event collection.</p>
          </div>
          
          <EventCard {...featuredEvent} featured />
        </div>
      </section>

      {/* Past Events Grid */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Past Events
            </h2>
            <p className="text-gray-400">A curated poster wall of crowd favorites, launch nights, birthday takeovers, and amapiano energy from previous events.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </div>
      </section>

      {/* Event Booking Info */}
      <section className="py-20 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Planning the Next Event?
          </h2>
          <p className="text-lg text-black/80 mb-8">
            Message us on WhatsApp for bookings, upcoming event info, and table reservations at Maphaphela Lounge.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={contact.whatsAppBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-neutral-900 text-white font-semibold py-4 px-8 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Book on WhatsApp
            </a>
            <a 
              href={`tel:${contact.phone}`}
              className="bg-black/15 hover:bg-black/25 text-black font-semibold py-4 px-8 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {contact.phone}
            </a>
          </div>
          <p className="text-sm text-black/70 mt-6">
            Weekend reservations are recommended when new events are announced
          </p>
        </div>
      </section>

      <EventSubscriptionSection />

      {/* Event Poster Upload Note */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-neutral-900 border border-amber-600/20 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              Event Organizers & Artists
            </h3>
            <p className="text-gray-400 mb-4">
              Want to perform at Maphaphela Lounge? We're always looking for talented artists to feature in our events.
            </p>
            <p className="text-amber-400 font-semibold">
              Contact us at 067 290 8013 to discuss bookings and event partnerships
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
