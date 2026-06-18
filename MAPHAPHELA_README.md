# Maphaphela Lounge Website

A modern, welcoming website for Maphaphela Lounge — a lively and safe entertainment venue in Ga-Motle, Sekampaneng, South Africa.

## Features

- **Multi-page Navigation**: Home, About, Events, Menu, Services, and Contact pages
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Event Showcase**: Easy-to-update event cards with support for event posters
- **Menu Display**: Complete drinks and food menu with pricing
- **Service Highlights**: Showcase of all venue services including chisanyama, butchery, and car wash
- **Contact Form**: Easy-to-use contact form with Google Maps integration
- **Modern Design**: Black, amber, and warm color palette with professional styling

## How to Replace Images

All images are centralized in one configuration file for easy updates. To replace placeholder images with your actual venue photos:

1. Open `/src/app/config/images.ts`
2. Replace the URLs in the `images` object with your actual image URLs
3. Save the file — all components will automatically use the new images!

### Image Categories to Replace

The configuration file organizes images into these categories:

- **Hero & Main Images**: Venue exterior, lounge interior, socializing scenes
- **Event Images**: Live performances, DJ performances, event posters (3 placeholders)
- **Food & Braai Images**: Grilling scenes, meat platters, chisanyama
- **Butchery Images**: Meat displays, raw cuts
- **Drinks Images**: Beer bottles, cocktails, ciders
- **Services Images**: Car wash
- **Location Images**: Map/navigation images

### Example of Updating Images

```typescript
// In /src/app/config/images.ts
export const images = {
  hero: {
    venueExterior: "YOUR_VENUE_PHOTO_URL_HERE",  // Replace this
    loungeSocializing: "YOUR_INTERIOR_PHOTO_URL_HERE",
    // ... etc
  },
  events: {
    eventPoster1: "YOUR_EVENT_POSTER_URL_HERE",  // Easy to add more!
    eventPoster2: "YOUR_EVENT_POSTER_URL_HERE",
    // ... etc
  }
};
```

## Updating Event Information

To update events:

1. Open `/src/app/pages/Events.tsx`
2. Edit the `featuredEvent` and `upcomingEvents` arrays
3. Each event has: image, artist, title, date, time, description

## Updating Menu Prices

To update menu prices:

1. Open `/src/app/pages/Menu.tsx`
2. Edit the `drinks`, `food`, and `butchery` objects
3. Update names, prices, and descriptions as needed

## Color Scheme

The website uses a warm, premium color palette:
- **Primary**: Black/Charcoal backgrounds
- **Accent**: Amber/Gold (#f59e0b, #d97706, #b45309)
- **Text**: White and various gray shades
- **Highlights**: Burnt orange and warm tones

## Technology Stack

- **React** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for building

## Contact Information

Current contact details can be updated in `/src/app/config/images.ts`:

```typescript
export const contact = {
  phone: "067 290 8013",
  address: "M35, Ga-Motle, Southpan Road, Sekampaneng",
  googleMapsCode: "J3VC+V8 Ga-Motle",
  googleMapsUrl: "https://maps.google.com/?q=J3VC+V8+Ga-Motle",
};
```

## Pages Overview

1. **Home**: Hero section with venue highlights and featured content
2. **About**: Story, values, and what makes Maphaphela special
3. **Upcoming Events**: Featured events and event calendar with poster support
4. **Menu**: Drinks, food, and butchery pricing
5. **Services**: Detailed service offerings (events, chisanyama, butchery, car wash, etc.)
6. **Contact**: Contact form, location map, and business hours

## Making the Site Live

Once you've replaced all images with your actual photos:
1. All placeholder images will be automatically replaced
2. Update event information with real upcoming events
3. Verify menu prices are current
4. Test the contact form
5. Deploy!

---

**Built for Maphaphela Lounge** — Good Music, Great Food, Safe Vibes
