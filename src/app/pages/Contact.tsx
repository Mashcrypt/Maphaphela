import { useState } from "react";
import { buildWhatsAppUrl, images, contact } from "../config/images";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsAppMessage = [
      "Hello Maphaphela Lounge,",
      "",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    window.open(buildWhatsAppUrl(whatsAppMessage), "_blank", "noopener,noreferrer");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-neutral-950">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={images.location.mapPhone}
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Visit <span className="text-amber-400">Us</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Come experience Maphaphela Lounge or get in touch with us
          </p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Get in Touch</h2>
              
              <div className="space-y-6 mb-8">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Address</h3>
                    <p className="text-gray-400">{contact.address}</p>
                    <p className="text-sm text-amber-400 mt-1">Google Maps: {contact.googleMapsCode}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Phone</h3>
                    <a 
                      href={`tel:${contact.phone}`}
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Email</h3>
                    <a 
                      href="mailto:info@maphaphelalounge.com"
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      info@maphaphelalounge.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-neutral-800 rounded-lg p-6 border border-amber-600/20 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-amber-400" />
                  <h3 className="text-xl font-bold text-white">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-neutral-700">
                    <span className="text-gray-400">Monday - Thursday</span>
                    <span className="text-white font-semibold">11:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-neutral-700">
                    <span className="text-gray-400">Friday - Sunday</span>
                    <span className="text-white font-semibold">11:00 AM - Late</span>
                  </div>
                  <p className="text-sm text-amber-400 mt-4">
                    Weekend events may extend hours. Call for special event times.
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={contact.whatsAppBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-600 hover:bg-green-500 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Booking
                </a>
                <a 
                  href={`tel:${contact.phone}`}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-black font-semibold py-3 px-6 rounded-lg text-center transition-colors"
                >
                  Call Now
                </a>
                <a 
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-neutral-800 hover:bg-neutral-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-neutral-800 rounded-lg p-8 border border-amber-600/20">
                <h2 className="text-2xl font-bold text-white mb-3">Send Us a WhatsApp Message</h2>
                <p className="mb-6 text-sm text-gray-400">
                  Fill in your details and we will open WhatsApp with your message pre-filled, ready to send.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Continue on WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Find Us on the <span className="text-amber-400">Map</span>
            </h2>
            <p className="text-gray-400">
              Located in Ga-Motle, Sekampaneng - easy to find and accessible
            </p>
          </div>

          {/* Google Maps Embed */}
          <div className="relative h-96 bg-neutral-900 rounded-lg overflow-hidden border border-amber-600/20">
            <iframe
              src="https://www.google.com/maps?q=J3VC+V8+Ga-Motle&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Maphaphela Lounge Location"
            />
          </div>

          <div className="mt-8 text-center">
            <a 
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors"
            >
              <MapPin className="w-5 h-5" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* Safety Message */}
      <section className="py-16 bg-gradient-to-r from-amber-600/20 to-amber-500/20 border-y border-amber-600/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            A Safe and Secure Place
          </h3>
          <p className="text-lg text-gray-300">
            To relax, eat, and enjoy your weekend. We look forward to welcoming you to Maphaphela Lounge.
          </p>
        </div>
      </section>
    </div>
  );
}
