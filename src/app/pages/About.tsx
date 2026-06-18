import { images } from "../config/images";
import { Shield, Users, Heart, Award } from "lucide-react";

export function About() {
  return (
    <div className="bg-neutral-950">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={images.hero.loungeInterior}
            alt="Maphaphela Lounge security"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            About <span className="text-amber-400">Maphaphela Lounge</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Your community lifestyle destination in Ga-Motle, Sekampaneng
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Where the <span className="text-amber-400">Community Comes Together</span>
              </h2>
              <div className="space-y-4 text-gray-400">
                <p className="text-lg">
                  Maphaphela Lounge is more than just a venue - it is a community lifestyle destination where people come together to celebrate life, enjoy great entertainment, and share memorable moments.
                </p>
                <p>
                  Located in the heart of Ga-Motle, Sekampaneng, we've built a reputation as the go-to spot for live events, delicious food, affordable drinks, and a safe, welcoming atmosphere.
                </p>
                <p>
                  Whether you're here to enjoy live artist performances, savor authentic chisanyama, buy quality meats from our affordable butchery, or simply relax with friends and family, Maphaphela Lounge offers an experience that brings people together.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src={images.hero.loungeSocializing}
                alt="Community gathering"
                className="w-full h-64 object-cover rounded-lg"
              />
              <img 
                src={images.events.livePerformance}
                alt="Live entertainment"
                className="w-full h-64 object-cover rounded-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              What Makes Us <span className="text-amber-400">Special</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We offer a complete entertainment and lifestyle experience all in one convenient location
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-neutral-900 p-8 rounded-lg border border-amber-600/20">
              <div className="mb-6 relative h-48 rounded-lg overflow-hidden">
                <img 
                  src={images.events.livePerformance}
                  alt="Live performances"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Live Performances</h3>
              <p className="text-gray-400">
                Every weekend, we host talented local artists who bring energy, excitement, and unforgettable performances to our stage.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-lg border border-amber-600/20">
              <div className="mb-6 relative h-48 rounded-lg overflow-hidden">
                <img 
                  src={images.food.braaiGrilling}
                  alt="Chisanyama experience"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Chisanyama Experience</h3>
              <p className="text-gray-400">
                Enjoy an authentic braai experience where people can grill premium quality meats in a social, lively atmosphere.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-lg border border-amber-600/20">
              <div className="mb-6 relative h-48 rounded-lg overflow-hidden">
                <img 
                  src={images.butchery.meatDisplay}
                  alt="Affordable butchery"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Affordable Butchery</h3>
              <p className="text-gray-400">
                Our butchery offers a variety of fresh, quality meats at prices that work for everyone in the community.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-lg border border-amber-600/20">
              <div className="mb-6 relative h-48 rounded-lg overflow-hidden">
                <img 
                  src={images.drinks.beerBottles}
                  alt="Food and drinks"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Food & Alcohol</h3>
              <p className="text-gray-400">
                Delicious meals and a wide selection of alcoholic beverages including Heineken, Savanna, Castle Lite, and Black Label.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-lg border border-amber-600/20">
              <div className="mb-6 relative h-48 rounded-lg overflow-hidden">
                <img 
                  src={images.services.carWash}
                  alt="Car wash services"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Car Wash</h3>
              <p className="text-gray-400">
                Professional car wash services on site, so you can keep your vehicle clean while you enjoy your time at the lounge.
              </p>
            </div>

            <div className="bg-neutral-900 p-8 rounded-lg border border-amber-600/20">
              <div className="mb-6 relative h-48 rounded-lg overflow-hidden">
                <img 
                  src={images.hero.loungeInterior}
                  alt="Safe environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Safe & Secure</h3>
              <p className="text-gray-400">
                We prioritize safety and security, creating a trusted environment where families can relax during the day and friends can enjoy weekends.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Our <span className="text-amber-400">Values</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              What drives us every day at Maphaphela Lounge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Community First</h3>
              <p className="text-gray-400">
                We're deeply rooted in our local community and committed to bringing people together.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Welcoming Atmosphere</h3>
              <p className="text-gray-400">
                Everyone is welcome here. We create a warm, inviting space for all.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Quality & Value</h3>
              <p className="text-gray-400">
                We believe in offering high-quality food, drinks, and entertainment at affordable prices.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Safety & Security</h3>
              <p className="text-gray-400">
                Your safety is our priority. We maintain a secure environment for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-amber-600/20 to-amber-500/20 rounded-2xl p-12 border border-amber-600/30">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Convenience at Your Fingertips
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                In addition to our lounge services, we're located near a pharmacy and dental spot for added convenience.
              </p>
              <p className="text-amber-400 text-xl font-semibold">
                Everything you need, all in one location
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
