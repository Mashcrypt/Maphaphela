import { contact, images } from "../config/images";
import {
  Check,
  Droplets,
  Handshake,
  Music,
  Pill,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Target,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Music,
      title: "Live Artist Performances",
      description:
        "Every weekend, we host talented local and national artists who bring unforgettable performances to our stage.",
      image: images.events.livePerformance,
      features: [
        "Top local and national artists",
        "Weekend events with DJs and live bands",
        "State-of-the-art sound system",
        "Vibrant nightlife atmosphere",
        "Special event bookings available",
      ],
    },
    {
      icon: UtensilsCrossed,
      title: "Chisanyama Braai Experience",
      description:
        "Experience authentic South African braai culture at our chisanyama where you can grill your own meat or order from our expert chefs.",
      image: images.food.braaiGrilling,
      features: [
        "Open-flame grilling stations",
        "Buy meat from our butchery or bring your own",
        "Traditional braai experience",
        "Pap, chakalaka, and sides available",
        "Perfect for groups and families",
      ],
    },
    {
      icon: ShoppingBag,
      title: "Affordable Butchery",
      description:
        "Our on-site butchery offers fresh, quality meats at prices that work for everyone in the community.",
      image: images.butchery.meatDisplay,
      features: [
        "Fresh meat delivered daily",
        "Wide variety of cuts available",
        "Beef, chicken, pork, lamb, and more",
        "Competitive community prices",
        "Special cuts on request",
      ],
    },
    {
      icon: Droplets,
      title: "Professional Car Wash",
      description:
        "Keep your vehicle looking its best with our professional car wash service while you enjoy your time at the lounge.",
      image: images.services.carWash,
      features: [
        "Exterior wash and dry",
        "Interior cleaning available",
        "Quick and professional service",
        "Affordable rates",
        "Convenient on-site location",
      ],
    },
    {
      icon: Shield,
      title: "Safe & Secure Venue",
      description:
        "Your safety is our priority. We maintain a secure, family-friendly environment where everyone can relax and enjoy.",
      image: images.hero.loungeInterior,
      features: [
        "Professional security team",
        "Well-lit parking area",
        "Family-friendly during the day",
        "Responsible alcohol service",
        "Community-focused atmosphere",
      ],
    },
    {
      icon: Pill,
      title: "Nearby Convenience Services",
      description:
        "Located near essential services including a pharmacy and dental spot for added convenience.",
      image: images.hero.venueExterior,
      features: [
        "Pharmacy nearby",
        "Dental services available",
        "Easy access to essentials",
        "One-stop location",
        "Community hub",
      ],
    },
  ];

  const reasons = [
    {
      icon: Target,
      title: "All-in-One",
      description: "Entertainment, dining, shopping, and services under one roof",
    },
    {
      icon: Wallet,
      title: "Affordable",
      description: "Quality services and products at prices that work for you",
    },
    {
      icon: Handshake,
      title: "Community",
      description: "A local business serving our community with pride",
    },
    {
      icon: ShieldCheck,
      title: "Safe",
      description: "Secure environment where everyone feels welcome",
    },
  ];

  return (
    <div className="bg-neutral-950">
      <section className="relative flex h-[60vh] min-h-[400px] items-center">
        <div className="absolute inset-0">
          <img
            src={images.hero.loungeSocializing}
            alt="Our Services"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-5xl font-bold text-white md:text-6xl">
            Our <span className="text-amber-400">Services</span>
          </h1>
          <p className="max-w-2xl text-xl text-gray-300">
            Everything you need for entertainment, dining, and convenience - all in one place
          </p>
        </div>
      </section>

      <section className="bg-neutral-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.title}
                  className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 ${
                    isEven ? "" : "lg:grid-flow-dense"
                  }`}
                >
                  <div className={isEven ? "" : "lg:col-start-2"}>
                    <div className="group relative h-96 overflow-hidden rounded-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                  </div>

                  <div className={isEven ? "" : "lg:col-start-1 lg:row-start-1"}>
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10">
                        <Icon className="h-7 w-7 text-amber-400" />
                      </div>
                      <h2 className="text-3xl font-bold text-white md:text-4xl">
                        {service.title}
                      </h2>
                    </div>

                    <p className="mb-6 text-lg text-gray-400">{service.description}</p>

                    <div className="rounded-lg border border-amber-600/20 bg-neutral-800 p-6">
                      <h3 className="mb-4 font-semibold text-white">What We Offer:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-gray-400">
                            <Check className="mt-1 h-4 w-4 flex-shrink-0 text-amber-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-black py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white">
              Why Choose <span className="text-amber-400">Maphaphela Lounge</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-400">
              We bring everything together in one convenient location
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.title} className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 ring-1 ring-amber-400/20">
                    <Icon className="h-7 w-7 text-amber-400" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white">{reason.title}</h3>
                  <p className="text-sm text-gray-400">{reason.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-black md:text-4xl">
            Ready to Experience Our Services?
          </h2>
          <p className="mb-8 text-lg text-black/80">
            Visit us today or message us on WhatsApp to learn more about what we offer
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={contact.whatsAppBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-black px-8 py-4 font-semibold text-white transition-colors hover:bg-neutral-900"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
