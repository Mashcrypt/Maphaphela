# Quick Reference Guide - Maphaphela Lounge Website

This guide shows you where to make common updates to your website.

## 📸 Replacing Images

**File:** `/src/app/config/images.ts`

Just replace the URLs with your own image URLs. Every image is clearly labeled with a `// REPLACE:` comment.

```typescript
hero: {
  // REPLACE: Main exterior photo of your venue
  venueExterior: "YOUR_IMAGE_URL_HERE",
}
```

##  Adding/Updating Events

**File:** `/src/app/config/events.ts`

### Update the Featured Event:
```typescript
export const featuredEvent: Event = {
  image: images.events.eventPoster1,
  artist: "Artist Name",           // Change this
  title: "Event Title",             // Change this
  date: "Saturday, May 10, 2026",   // Change this
  time: "8:00 PM - Late",           // Change this
  description: "Event description"  // Change this
};
```

### Add More Events:
Just add a new object to the `upcomingEvents` array:
```typescript
export const upcomingEvents: Event[] = [
  // Existing events...
  {
    image: images.events.eventPoster1,
    artist: "New Artist",
    title: "New Event",
    date: "Date",
    time: "Time",
    description: "Description"
  },
];
```

## Updating Menu Prices

**File:** `/src/app/pages/Menu.tsx`

Find the section you want to update (drinks, food, or butchery) and modify:

```typescript
const drinks = {
  beers: [
    { name: "Heineken", price: "R30", description: "Premium lager" },
    // Add or edit items here
  ],
};
```

## 📞 Updating Contact Information

**File:** `/src/app/config/images.ts`

Scroll to the bottom:
```typescript
export const contact = {
  phone: "067 290 8013",          // Change phone
  address: "Your Address",         // Change address
  googleMapsCode: "J3VC+V8",      // Change map code
  googleMapsUrl: "https://...",    // Change map URL
};
```

## 🎨 Color Scheme Reference

The website uses these main colors:
- **Black/Dark:** `bg-black`, `bg-neutral-950`, `bg-neutral-900`
- **Amber/Gold:** `text-amber-400`, `bg-amber-500`, `border-amber-600`
- **Text:** `text-white`, `text-gray-400`

## 📄 Where Everything Is

```
/src/app/
├── config/
│   ├── images.ts       ← Replace all images here
│   ├── events.ts       ← Update events here
│   └── navigation.ts   ← Navigation menu items
├── pages/
│   ├── Home.tsx        ← Homepage content
│   ├── About.tsx       ← About page content
│   ├── Events.tsx      ← Events page (uses events.ts)
│   ├── Menu.tsx        ← Menu prices and items
│   ├── Services.tsx    ← Services content
│   └── Contact.tsx     ← Contact form and info
└── components/
    ├── Header.tsx      ← Top navigation
    ├── Footer.tsx      ← Footer content
    └── EventCard.tsx   ← Event card design
```

## 💡 Pro Tips

1. **Upload images to a cloud service** (like Imgur, Cloudinary, or Google Drive with public links) for faster loading
2. **Use high-quality images** (at least 1920x1080 for hero images)
3. **Keep event posters vertical** (portrait orientation) for best display
4. **Update events regularly** to keep visitors coming back
5. **Test on mobile** after making changes

## 🚀 Common Tasks

### Add a New Event
1. Upload event poster image, get URL
2. Open `/src/app/config/events.ts`
3. Add event object to `upcomingEvents` array
4. Save!

### Change Hero Image
1. Open `/src/app/config/images.ts`
2. Find `hero.venueExterior`
3. Replace URL
4. Save!

### Update Menu Price
1. Open `/src/app/pages/Menu.tsx`
2. Find the item in the appropriate section
3. Change the `price` value
4. Save!

### Change Phone Number
1. Open `/src/app/config/images.ts`
2. Update `contact.phone`
3. Save!

---

**Need help?** All files have helpful comments to guide you!
