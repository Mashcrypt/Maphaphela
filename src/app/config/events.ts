import { images } from "../config/images";

/**
 * Event Data Configuration
 * 
 * This file makes it easy to update events without editing the Events page component.
 * Simply update the arrays below with your event information.
 * 
 * IMPORTANT: Update event posters in /src/app/config/images.ts first!
 */

export interface Event {
  image: string;
  artist: string;
  title: string;
  date: string;
  time: string;
  description: string;
  badge?: string;
}

/**
 * FEATURED EVENT
 * This event appears at the top of the Events page in a large format
 */
export const featuredEvent: Event = {
  image: images.events.eventPoster20,
  artist: "Babalwa M",
  title: "All Black July",
  date: "Saturday, 11 July",
  time: "From 12:00 PM",
  description: "A high-impact all-black event poster featuring Babalwa M with host Sino, early-bird and VIP ticket tiers, and a polished headline-night look.",
  badge: "Featured"
};

/**
 * UPCOMING EVENTS
 * These events appear in a grid below the featured event
 * Add or remove events as needed
 */
export const upcomingEvents: Event[] = [
  {
    image: images.events.eventPoster1,
    artist: "Focalistic",
    title: "Maphaphela Presents: Headliner Night",
    date: "Friday, 12 December",
    time: "8:00 PM - Late",
    description: "A bold marquee night built around a high-energy headline set, VIP energy, and a full Maphaphela weekend crowd.",
    badge: "Headliner"
  },
  {
    image: images.events.eventPoster2,
    artist: "MC Lovinz Future",
    title: "Saturday Night Affair",
    date: "Saturday, 8 March",
    time: "12:00 PM - Late",
    description: "An all-day-to-late groove session with guest DJ energy, layered visuals, and a packed weekend atmosphere.",
    badge: "Night After"
  },
  {
    image: images.events.eventPoster3,
    artist: "Dongo x Shiphonde",
    title: "Men in Black Birthday Celebration",
    date: "Thursday, 1 May",
    time: "12:00 PM - Late",
    description: "A birthday celebration flyer with a sharper black-and-gold feel, built for a stylish crowd and big singalong moments.",
    badge: "Birthday"
  },
  {
    image: images.events.eventPoster4,
    artist: "Gebalation",
    title: "Birthday Celebration",
    date: "Saturday, 9 November",
    time: "12:00 PM - Late",
    description: "A community-style celebration poster with multiple hosts on the bill and a warm neighborhood event energy.",
    badge: "Celebration"
  },
  {
    image: images.events.eventPoster5,
    artist: "DJ Maphorisa",
    title: "So Much Piano",
    date: "Sunday, 26 October",
    time: "12:00 PM - Late",
    description: "An amapiano-led day party with warm sunset tones, stacked lineups, and a big headliner pull.",
    badge: "Amapiano"
  },
  {
    image: images.events.eventPoster8,
    artist: "DJ Maphorisa",
    title: "So Much Piano Encore",
    date: "Sunday, 26 October",
    time: "12:00 PM - Late",
    description: "A mirrored poster drop that works nicely as a repeat-promo slot for the same amapiano headline experience.",
    badge: "Encore"
  },
  {
    image: images.events.eventPoster6,
    artist: "Late Worth",
    title: "A Night With Late Worth",
    date: "Saturday, 31 May 2025",
    time: "12:00 PM - Late",
    description: "A red-and-gold late-night concept poster with a stronger club mood and a tighter, more intimate lineup feel.",
    badge: "Late Night"
  },
  {
    image: images.events.eventPoster7,
    artist: "Spacey Ray x DJ Awakening",
    title: "Skhava To The Nation Launch",
    date: "Friday, 28 March",
    time: "12:00 PM - Late",
    description: "An album-launch style event poster with a fuller cast, earthy tones, and a strong local movement identity.",
    badge: "Album Launch"
  },
  {
    image: images.events.eventPoster9,
    artist: "DJ Coco x Jelly Babie",
    title: "Love The Rocks",
    date: "Saturday, 14 February 2026",
    time: "Till Late",
    description: "A romantic Valentine-weekend concept with a softer pink palette, roses, and a playful dual-headliner setup.",
    badge: "Valentines"
  },
  {
    image: images.events.eventPoster10,
    artist: "DJ Whyte x SweetSoul",
    title: "Soulful Valentine's",
    date: "Sunday, 15 February",
    time: "From 12:00 PM",
    description: "A soulful follow-up to the love-weekend mood, designed around group energy, warm reds, and all-day social vibes.",
    badge: "Soulful"
  },
  {
    image: images.events.eventPoster11,
    artist: "Thulani Ntuli Deejay",
    title: "Sunday Soul Session",
    date: "Sunday, 22 February",
    time: "12:00 PM - Late",
    description: "A bright Sunday flyer with a softer floral frame and an easygoing daytime session feel.",
    badge: "Sunday Session"
  },
  {
    image: images.events.eventPoster12,
    artist: "Madam Zee x Donald Mashele",
    title: "Soulful Session",
    date: "Sunday, 1 March",
    time: "Till Late",
    description: "A more intimate soulful concept with earthy tones, greenery, and a polished two-headliner composition.",
    badge: "Live Session"
  },
  {
    image: images.events.eventPoster13,
    artist: "Deejay Mosa x Peter Penn",
    title: "Soul & Chill Sundays",
    date: "Sunday, 8 March 2026",
    time: "12:00 PM - Late",
    description: "A lavender-toned Sunday chill poster that leans into relaxed daytime energy and a broad supporting lineup.",
    badge: "Chill Sundays"
  },
  {
    image: images.events.eventPoster14,
    artist: "DJ Janie Boy",
    title: "Birthday Celebration",
    date: "Sunday, 15 March",
    time: "From 12:00 PM",
    description: "A gold-and-balloon birthday design with a celebratory feel and a strong central headliner moment.",
    badge: "Birthday Bash"
  },
  {
    image: images.events.eventPoster15,
    artist: "Moh Daeejay",
    title: "Rocha Fela Saturday",
    date: "Saturday, 14 March",
    time: "From 12:00 PM",
    description: "A lively Saturday poster with bottle-led visuals, a bold gold palette, and a sharper nightlife tone.",
    badge: "Saturday Hype"
  },
  {
    image: images.events.eventPoster16,
    artist: "Moh Daeejay",
    title: "Macci Saturdays Residency",
    date: "March Residency",
    time: "7 March, 14 March, 21 March, 28 March",
    description: "A residency-style poster that works well as a recurring series slot and gives the wall a repeatable campaign feel.",
    badge: "Residency"
  },
  {
    image: images.events.eventPoster17,
    artist: "Moh Daeejay",
    title: "Macci Saturdays Residency Encore",
    date: "March Residency",
    time: "7 March, 14 March, 21 March, 28 March",
    description: "An alternate repeat of the residency artwork, useful as a second promo drop while preserving the original design quality.",
    badge: "Encore"
  },
  {
    image: images.events.eventPoster18,
    artist: "Peter Penn x Sam Salter",
    title: "Soul & Chill Sundays",
    date: "Sunday, 29 March 2026",
    time: "12:00 PM - Late",
    description: "A greener, palm-lit variation of the Sunday concept that adds variety while staying in the same event family.",
    badge: "Sunday Chill"
  },
];
