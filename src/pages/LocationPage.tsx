import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Clock, ShieldCheck, Ambulance, CheckCircle2, ArrowRight, Building2 } from 'lucide-react';
import { locationsData, LocationItem } from '../data/locations';
import { servicesData } from '../data/services';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';

export const LocationPage: React.FC = () => {
  const { city } = useParams<{ city: string }>();
  const fullSlug = city === 'andhra-pradesh' ? 'ambulance-service-andhra-pradesh' : `ambulance-service-${city}`;
  const locationItem = locationsData.find((l) => l.slug === fullSlug);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Omni Ambulance',
    pickup: locationItem ? locationItem.city : 'Nellore',
    destination: '',
    date: '',
    requirements: ''
  });

  useEffect(() => {
    if (locationItem) {
      document.title = locationItem.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', locationItem.seoDescription);
      }
      setFormData(prev => ({ ...prev, pickup: locationItem.city }));
    }
    window.scrollTo(0, 0);
  }, [locationItem]);

  if (!locationItem) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-3xl font-black text-[#142B49] mb-4">Location Not Found</h1>
        <p className="text-gray-600 mb-6">The requested location service page could not be found.</p>
        <Link to="/" className="bg-[#D92332] text-white font-bold px-6 py-3 rounded-xl">
          Back to Home
        </Link>
      </div>
    );
  }

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AService Required: ${encodeURIComponent(formData.service)}%0APickup Location: ${encodeURIComponent(formData.pickup)}%0ADestination: ${encodeURIComponent(formData.destination)}%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0ARequirements: ${encodeURIComponent(formData.requirements)}%0A%0A(Enquiry for ${locationItem.city})`;
    window.open(`https://wa.me/916304935877?text=${whatsappText}`, '_blank');
  };

  const locationFaqs = [
    {
      question: `How can I book an ambulance in ${locationItem.city}?`,
      answer: `You can instantly book an ambulance or freezer box service in ${locationItem.city} by calling our 24/7 hotline at 6304935877, messaging us on WhatsApp, or submitting our online enquiry form.`
    },
    {
      question: `Are your ambulance services available 24/7 in ${locationItem.city}?`,
      answer: `Yes, Venkat Ambulance Service operates 24 hours a day, 7 days a week for emergency patient shifting and freezer box transportation in ${locationItem.city} and across Andhra Pradesh.`
    },
    {
      question: `What types of ambulances are available for ${locationItem.city}?`,
      answer: `We offer Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance, and Freezer Box Ambulance services coordinated promptly for your transit requirements in ${locationItem.city}.`
    },
    {
      question: `Do you provide long-distance patient shifting from ${locationItem.city}?`,
      answer: `Yes, we coordinate long-distance patient transfer and mortuary transport connected with Nellore and all major districts of Andhra Pradesh originating from ${locationItem.city}.`
    },
    {
      question: `What is the contact number for booking in ${locationItem.city}?`,
      answer: `You can call our direct helpline anytime at 6304935877 for immediate assistance and booking confirmation in ${locationItem.city}.`
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": locationItem.title,
          "provider": {
            "@type": "LocalBusiness",
            "name": "Venkat Ambulance Service",
            "telephone": "+916304935877",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Nellore",
              "addressRegion": "Andhra Pradesh",
              "addressCountry": "IN"
            }
          },
          "areaServed": locationItem.city,
          "description": locationItem.seoDescription
        })}
      </script>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#142B49] via-[#1a385d] to-[#142B49] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt={locationItem.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/95 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg">
                <MapPin className="w-4 h-4" /> {locationItem.region}
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {locationItem.title} – <span className="text-[#D92332]">24/7 Booking Assistance</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                {locationItem.description} Venkat Ambulance Service provides 24/7 booking assistance for Omni, Eeco, Force Tempo Ambulances and Freezer Box services.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now – 6304935877</span>
                </a>
                <a
                  href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20urgent%20ambulance%20booking%20assistance%20in%20${encodeURIComponent(locationItem.city)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-700/60">
                {locationItem.highlights.map((high, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-gray-200 bg-white/5 p-3 rounded-xl border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-[#16834A] flex-shrink-0" />
                    <span>{high}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Enquiry Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <h3 className="text-xl font-black text-[#142B49] mb-2">
                  Service in {locationItem.city}
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  24/7 emergency coordination connected with Nellore headquarters.
                </p>
                <div className="space-y-4">
                  <a
                    href="tel:+916304935877"
                    className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <Phone className="w-5 h-5" /> Call 6304935877
                  </a>
                  <a
                    href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20ambulance%20in%20${encodeURIComponent(locationItem.city)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Local & Outstation Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Reliable Ambulance & Freezer Box Assistance for {locationItem.city}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              When emergencies arise or families require respectful freezer box transportation in {locationItem.city}, Venkat Ambulance Service is just a phone call away. We coordinate swift vehicle dispatch, patient shifting, and mortuary transit with transparent communication.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Contact our team at any hour of the day or night to discuss your pickup address in {locationItem.city}, destination hospital, and preferred vehicle category.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Available Fleet
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Ambulance Services Available for {locationItem.city}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Choose from our professional vehicle categories for transit to and from {locationItem.city}:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div key={service.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-4 h-48">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-xl font-bold text-[#142B49] mb-2">{service.title}</h3>
                  <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                    {service.shortDesc} Available for bookings in {locationItem.city} and surrounding areas.
                  </p>
                </div>
                <Link
                  to={`/${service.slug}/`}
                  className="inline-flex items-center justify-center gap-2 bg-[#142B49] hover:bg-[#1c395c] text-white font-bold py-3 px-6 rounded-xl text-xs transition"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section id="location-enquiry-form" className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F7FA] rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Instant Dispatch
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Book Ambulance in {locationItem.city}
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill in your details below and send your enquiry directly via WhatsApp to 6304935877.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter your full name"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Mobile Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="10-digit mobile number"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Service Required *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  >
                    {servicesData.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other Enquiry">Other Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Location ({locationItem.city}) *</label>
                  <input
                    type="text"
                    name="pickup"
                    required
                    value={formData.pickup}
                    onChange={handleFormChange}
                    placeholder={`Area / Hospital in ${locationItem.city}`}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Destination *</label>
                  <input
                    type="text"
                    name="destination"
                    required
                    value={formData.destination}
                    onChange={handleFormChange}
                    placeholder="Destination Hospital or City"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Preferred Travel Date</label>
                  <input
                    type="text"
                    name="date"
                    value={formData.date}
                    onChange={handleFormChange}
                    placeholder="e.g. Immediate / Today"
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Additional Requirements</label>
                <textarea
                  name="requirements"
                  rows={3}
                  value={formData.requirements}
                  onChange={handleFormChange}
                  placeholder="Provide any specific patient requirements or additional details..."
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" /> Send Enquiry on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <FAQSection faqs={locationFaqs} title={`Frequently Asked Questions About Ambulance Service in ${locationItem.city}`} />

      {/* OTHER LOCATIONS */}
      <section className="py-16 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black mb-8">Other Andhra Pradesh Service Locations</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {locationsData.filter((l) => l.slug !== locationItem.slug).map((loc) => (
              <Link
                key={loc.slug}
                to={`/${loc.slug}/`}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition"
              >
                {loc.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={`Need Ambulance or Freezer Box in ${locationItem.city}?`} description={`Contact Venkat Ambulance Service for 24/7 booking assistance in ${locationItem.city} and across Andhra Pradesh.`} />
    </div>
  );
};
