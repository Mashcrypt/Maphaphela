import { Link } from "react-router";
import { ArrowRight, Calendar, UtensilsCrossed, ShoppingBag, Music, Shield, Droplets, MapPin, MessageCircle } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";
import { images, contact } from "../config/images";

export function Home() {
  const highlights = [
    {
      icon: Music,
      title: "Live Weekend Events",
      description: "Enjoy performances from top local artists every weekend",
      link: "/events"
    },
    {
      icon: UtensilsCrossed,
      title: "Chisanyama / Braai Spot",
      description: "Experience authentic braai with premium quality meats",
      link: "/services"
    },
    {
      icon: ShoppingBag,
      title: "Affordable Butchery",
      description: "Fresh, quality meats at prices that work for you",
      link: "/menu"
    },
    {
      icon: UtensilsCrossed,
      title: "Food & Drinks",
      description: "Delicious food and refreshing drinks at affordable prices",
      link: "/menu"
    },
    {
      icon: Droplets,
      title: "Car Wash",
      description: "Professional car wash services while you relax",
      link: "/services"
    },
    {
      icon: Shield,
      title: "Safe & Secure Venue",
      description: "A trusted, family-friendly environment",
      link: "/about"
    },
  ];

  const testimonials = [
    {
      quote:
        "The crowd energy at Maphaphela is special. You can feel that people come here for real vibes, good music, and a proper township experience.",
      name: "Guest Artist Feedback",
      role: "Weekend Headliner",
      accent: "from-amber-500/30 via-amber-400/10 to-transparent",
    },
    {
      quote:
        "We booked a table for the weekend event and everything was smooth. The place felt lively, safe, and the service made us want to come back.",
      name: "Lebo M.",
      role: "Regular Guest",
      accent: "from-white/15 via-white/5 to-transparent",
    },
    {
      quote:
        "What stands out is how the venue blends music, food, and community. Even as a performer, you feel welcomed and looked after from arrival to set time.",
      name: "Artist Management Team",
      role: "Event Partner",
      accent: "from-red-500/20 via-amber-400/10 to-transparent",
    },
    {
      quote:
        "Our group came for an event and ended up staying longer because the atmosphere felt warm, stylish, and genuinely well managed from the door to the dance floor.",
      name: "Naledi P.",
      role: "Birthday Celebration Guest",
      accent: "from-amber-500/20 via-white/5 to-transparent",
    },
    {
      quote:
        "Maphaphela gives artists proper love. The setup, the audience response, and the hospitality all feel like a venue that understands live entertainment.",
      name: "Touring DJ Feedback",
      role: "Live Performer",
      accent: "from-red-400/20 via-white/5 to-transparent",
    },
    {
      quote:
        "Even on a busy weekend, the service stayed friendly and the whole space still felt organised. That balance is rare and it really shows.",
      name: "Thabo & Friends",
      role: "Weekend Table Booking",
      accent: "from-white/15 via-amber-400/10 to-transparent",
    },
  ];

  return (
    <div className="bg-neutral-950">
      {/* Hero Section */}
      <section className="relative flex min-h-[720px] items-start sm:h-[90vh] sm:min-h-[600px] sm:items-center">
        <div className="absolute inset-0">
          <img 
            src={images.hero.venueExterior}
            alt="Maphaphela Lounge"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.74)_45%,rgba(0,0,0,0.56)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_24%)]" />
        </div>

        <div className="pointer-events-none absolute right-8 top-10 hidden lg:block">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-full border border-white/10 bg-black/35 p-3 backdrop-blur-md">
              <img
                src={images.brand.logo}
                alt="Maphaphela Lounge mark"
                className="h-32 w-32 rounded-full object-cover opacity-90"
              />
            </div>
          </div>
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-0 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-[1.4rem] border border-amber-500/30 bg-black/35 px-3 py-2 backdrop-blur-sm sm:mb-6 sm:gap-3 sm:rounded-full sm:px-4">
              <img
                src={images.brand.logo}
                alt="Maphaphela Lounge emblem"
                className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
              />
              <div className="text-left">
                <p className="text-[0.62rem] uppercase tracking-[0.22em] text-amber-300 sm:text-xs sm:tracking-[0.3em]">Official Venue Mark</p>
                <p className="text-sm text-white/80 sm:text-sm">Maphaphela Lounge, Ga-Motle</p>
              </div>
            </div>
            <h1 className="mb-5 text-[3.2rem] font-bold leading-[0.95] text-white sm:mb-6 sm:text-5xl sm:leading-tight md:text-7xl">
              Good Music, Great Food,{" "}
              <span className="text-amber-400">Safe Vibes</span>
            </h1>
            <p className="mb-7 max-w-[22rem] text-lg leading-9 text-gray-300 sm:mb-8 sm:max-w-2xl sm:text-xl md:text-2xl">
              Welcome to Maphaphela Lounge - your go-to destination for live events, tasty food, affordable drinks, and safe weekend vibes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/events" 
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-8 py-4 text-center font-semibold text-black transition-colors hover:bg-amber-600 sm:w-auto sm:rounded-lg"
              >
                View Events Archive
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href={contact.whatsAppBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-8 py-4 text-center font-semibold text-white transition-colors hover:bg-white/20 sm:w-auto sm:rounded-lg"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
            <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 text-sm text-white/78 sm:mt-10 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-sm">
                Live weekend events
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-sm">
                Safe, family-friendly daytime atmosphere
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-sm">
                Food, drinks, braai, and butchery in one place
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Experience the Best of <span className="text-amber-400">Township Entertainment</span>
            </h2>
            <p className="text-lg text-gray-400">
              From live artist performances to car wash convenience, Maphaphela Lounge brings people together. 
              Enjoy great music, delicious braai, quality meats from our butchery, and more - all in one place.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <Link
                  key={highlight.title}
                  to={highlight.link}
                  className="group bg-neutral-800 p-8 rounded-lg border border-amber-600/20 hover:border-amber-600/40 transition-all hover:transform hover:scale-105"
                >
                  <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500/10 text-amber-400 group-hover:bg-amber-500/20 transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{highlight.title}</h3>
                  <p className="text-gray-400 mb-4">{highlight.description}</p>
                  <span className="text-amber-400 text-sm font-semibold inline-flex items-center gap-1">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Drinks & Food Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Premium Drinks & <span className="text-amber-400">Delicious Food</span>
            </h2>
            <p className="text-lg text-gray-400">Affordable prices, unbeatable taste</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative h-80 rounded-lg overflow-hidden">
              <img 
                src={images.drinks.beerBottles}
                alt="Premium Beers"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Premium Beers</h3>
                <p className="text-sm text-gray-300">Heineken, Castle Lite, Black Label & more</p>
              </div>
            </div>

            <div className="group relative h-80 rounded-lg overflow-hidden">
              <img 
                src={images.drinks.cocktails}
                alt="Ciders & Cocktails"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Ciders & More</h3>
                <p className="text-sm text-gray-300">Savanna and other refreshing drinks</p>
              </div>
            </div>

            <div className="group relative h-80 rounded-lg overflow-hidden">
              <img 
                src={images.food.braaiGrilling}
                alt="Braai & Chisanyama"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Chisanyama</h3>
                <p className="text-sm text-gray-300">Fresh grilled meat, authentic braai experience</p>
              </div>
            </div>

            <div className="group relative h-80 rounded-lg overflow-hidden">
              <img 
                src={images.food.meatPlatter}
                alt="Food Platters"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Food Platters</h3>
                <p className="text-sm text-gray-300">Delicious meals with pap and sides</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/menu" 
              className="bg-amber-500 hover:bg-amber-600 text-black font-semibold py-3 px-8 rounded-lg inline-flex items-center gap-2 transition-colors"
            >
              Explore Full Menu
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Social Atmosphere Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                A Place Where <span className="text-amber-400">Community Gathers</span>
              </h2>
              <p className="text-lg text-gray-400 mb-6">
                Maphaphela Lounge is more than just a venue - it is a lifestyle destination where people come together to enjoy life. Whether you are here for the music, the food, or just to relax with friends, you will find a welcoming atmosphere that feels like home.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Safe & Secure</h4>
                    <p className="text-gray-400 text-sm">Family-friendly during the day, vibrant on weekends</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Music className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Live Entertainment</h4>
                    <p className="text-gray-400 text-sm">Top artists and DJs performing every weekend</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <UtensilsCrossed className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Affordable Prices</h4>
                    <p className="text-gray-400 text-sm">Quality food and drinks that don't break the bank</p>
                  </div>
                </div>
              </div>
              <Link 
                to="/about" 
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold py-3 px-8 rounded-lg inline-flex items-center gap-2 transition-colors"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src={images.hero.loungeSocializing}
                  alt="Social atmosphere"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <img 
                  src={images.events.livePerformance}
                  alt="Live performance"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src={images.hero.loungeInterior}
                  alt="Venue security"
                  className="w-full h-48 object-cover rounded-lg"
                />
                <img 
                  src={images.events.djPerforming}
                  alt="DJ performing"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews / Testimonials Section */}
      <section className="bg-black py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
                Reviews & Testimonials
              </p>
              <h2 className="text-4xl font-bold text-white md:text-5xl">
                What Guests and <span className="text-amber-400">Artists Say</span>
              </h2>
              <p className="mt-4 text-lg text-gray-400">
                From live performances to chilled weekends, Maphaphela Lounge keeps building a name through good hospitality, strong crowd energy, and memorable nights.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-5 py-4 text-sm text-amber-100">
              Feedback reflects the lounge atmosphere, service, music experience, and overall guest comfort.
            </div>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-0">
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.name} className="pl-0 md:basis-1/2 xl:basis-1/3">
                  <article className="group relative mx-3 h-full overflow-hidden rounded-[1.75rem] border border-amber-600/20 bg-neutral-900 p-8">
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.accent} opacity-80`} />
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-3xl transition-transform duration-500 group-hover:scale-125" />
                    <div className="relative z-10 flex h-full min-h-[340px] flex-col">
                      <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/30 bg-black/30 text-3xl font-bold text-amber-400">
                          "
                        </div>
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">Verified Voice</p>
                          <p className="text-xs text-gray-500">Maphaphela Lounge Experience</p>
                        </div>
                      </div>

                      <p className="text-lg leading-8 text-gray-100">
                        {testimonial.quote}
                      </p>

                      <div className="mt-auto pt-8">
                        <div className="h-px w-full bg-gradient-to-r from-amber-500/60 via-white/10 to-transparent" />
                        <div className="mt-5">
                          <p className="text-lg font-bold text-white">{testimonial.name}</p>
                          <p className="text-sm text-amber-300">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex items-center justify-end gap-3 pr-3">
              <CarouselPrevious className="static translate-y-0 rounded-full border-amber-500/30 bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-40" />
              <CarouselNext className="static translate-y-0 rounded-full border-amber-500/30 bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-40" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Ready to Experience Maphaphela?
          </h2>
          <p className="text-xl text-black/80 mb-8">
            Explore our event archive, browse the menu, or visit us today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/events" 
              className="bg-black hover:bg-neutral-900 text-white font-semibold py-4 px-8 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              View Events Archive
            </Link>
            <a 
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/20 hover:bg-black/30 backdrop-blur-sm text-black font-semibold py-4 px-8 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
