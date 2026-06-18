/**
 * Image Configuration for Maphaphela Lounge
 * 
 * This file centralizes all placeholder images used throughout the website.
 * To replace with actual venue photos:
 * 1. Replace the URLs in this file with your actual image URLs
 * 2. All components will automatically use the new images
 * 
 * TIP: Keep your image URLs organized in a cloud storage service (like
 * Cloudinary, AWS S3, or Google Cloud Storage) for best performance.
 * 
 * EASY REPLACEMENT GUIDE:
 * - Find the section below (hero, events, food, etc.)
 * - Replace the URL with your actual image URL
 * - Save this file
 * - Done! The image will update everywhere it's used
 */

export const images = {
  brand: {
    logo: "/images/branding/maphaphela-logo.jpg",
  },

  // Hero & Main Images
  // These appear on the homepage and main sections
  hero: {
    // REPLACE: Main exterior photo of your venue (nighttime looks best)
    venueExterior: "https://images.unsplash.com/photo-1758165532022-a68f291317ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb3VuZ2UlMjBiYXIlMjBleHRlcmlvciUyMG5pZ2h0fGVufDF8fHx8MTc3NDk0MzQ0NHww&ixlib=rb-4.1.0&q=80&w=1080",
    
    // REPLACE: People enjoying the lounge, socializing
    loungeSocializing: "https://images.unsplash.com/photo-1768466587161-55db9ed1baa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBzb2NpYWxpemluZyUyMGxvdW5nZSUyMGJhcnxlbnwxfHx8fDE3NzQ5NDM0NDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    
    // Security-focused venue image used wherever the old couch/interior photo appeared
    loungeInterior: "/images/content/security.jpg",
  },
  
  // Event & Performance Images
  // Used on Events page and homepage
  events: {
    // REPLACE: Live artist/band performing on stage
    livePerformance: "/images/events/live-artist-performances.jpg",
    
    // REPLACE: DJ performing (if applicable)
    djPerforming: "/images/events/dj-performing.jpg",
    
    // REPLACE: Your actual event posters (these are VERY IMPORTANT!)
    // Upload your event posters and paste the URLs here
    eventPoster1: "/images/events/focalistic.jpg",
    eventPoster2: "/images/events/saturdays-night-affair.jpg",
    eventPoster3: "/images/events/men-in-black.jpg",
    eventPoster4: "/images/events/birthday-celebration.jpg",
    eventPoster5: "/images/events/so-much-piano.jpg",
    eventPoster6: "/images/events/late-worth.jpg",
    eventPoster7: "/images/events/skhava-to-the-nation.jpg",
    eventPoster8: "/images/events/so-much-piano-2.jpg",
    eventPoster9: "/images/events/love-the-rocks.jpg",
    eventPoster10: "/images/events/soulful-valentines.jpg",
    eventPoster11: "/images/events/sunday-soul-session.jpg",
    eventPoster12: "/images/events/soulful-session-march.jpg",
    eventPoster13: "/images/events/soul-and-chill-sundays-march.jpg",
    eventPoster14: "/images/events/dj-janie-boy-birthday-celebration.jpg",
    eventPoster15: "/images/events/rocha-fela-saturday.jpg",
    eventPoster16: "/images/events/moh-daeejay-residency.jpg",
    eventPoster17: "/images/events/moh-daeejay-residency-alt.jpg",
    eventPoster18: "/images/events/soul-and-chill-sundays-june.jpg",
    eventPoster19: "/images/events/classy-and-sassy-affair.jpg",
    eventPoster20: "/images/events/all-black-july.jpg",
  },
  
  // Food & Braai Images
  // Used on Menu page and homepage
  food: {
    // REPLACE: Meat grilling on the braai with flames
    braaiGrilling: "/images/content/chisanyama-grill.jpg",
    
    // REPLACE: Plated meat dishes/platters
    meatPlatter: "https://images.unsplash.com/photo-1570263495075-b8258671743f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGxhdHRlciUyMG1lYXQlMjByZXN0YXVyYW50fGVufDF8fHx8MTc3NDk0MzQ0Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    
    // REPLACE: Traditional African food platter with pap and sides
    africanPlatter: "/images/food/south-african-braai-plate.webp",
    
    // REPLACE: Boerewors/sausages on the grill
    grilledSausage: "/images/food/kota-king-kutlwano.webp",
  },
  
  // Butchery Images
  // Used on Menu and Services pages
  butchery: {
    // REPLACE: Your butchery meat display case
    meatDisplay: "/images/content/premium-drinks-fridge.jpg",
    
    // REPLACE: Raw quality meat cuts
    rawBeef: "/images/butchery/butchery-raw-beef.jpg",
  },
  
  // Drinks Images
  // Used on Menu page and homepage
  drinks: {
    // REPLACE: Beer bottles (Heineken, Castle Lite, Black Label, etc.)
    beerBottles: "/images/content/butchery-display.jpg",
    
    // REPLACE: Savanna ciders, cocktails, or other drinks
    cocktails: "https://images.unsplash.com/photo-1766232696473-e1dc3add124f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NrdGFpbCUyMGRyaW5rcyUyMGJhciUyMG5pZ2h0bGlmZXxlbnwxfHx8fDE3NzQ5NDM0NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  
  // Services Images
  // Used on Services page
  services: {
    // REPLACE: Your car wash in action
    carWash: "/images/services/car-wash.webp",
  },
  
  // Location Images
  // Used on Contact page
  location: {
    // REPLACE: Map or location-related image (optional - map is embedded)
    mapPhone: "https://images.unsplash.com/photo-1731082154898-2e63df0f2a42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhdGlvbiUyMG1hcCUyMG1vYmlsZSUyMHBob25lfGVufDF8fHx8MTc3NDk0MzQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
};

/**
 * Business Contact Information
 * Update these details if your contact information changes
 */
const whatsAppNumber = "27672908013";

export function buildWhatsAppUrl(message?: string) {
  const baseUrl = `https://wa.me/${whatsAppNumber}`;
  if (!message) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export const contact = {
  phone: "067 290 8013",
  address: "M35, Ga-Motle, Southpan Road, Sekampaneng",
  googleMapsCode: "J3VC+V8 Ga-Motle",
  googleMapsUrl: "https://maps.google.com/?q=J3VC+V8+Ga-Motle",
  whatsAppNumber,
  whatsAppUrl: buildWhatsAppUrl(),
  whatsAppBookingUrl: buildWhatsAppUrl(
    "Hello Maphaphela Lounge, I would like to book a table. Please share availability.",
  ),
};
