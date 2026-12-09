import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, CheckCircle2, Clock, MapPin, Ambulance, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import { FAQSection } from '../../components/FAQSection';
import { CTASection } from '../../components/CTASection';
import { servicesData } from '../../data/services';

interface FAQ {
  question: string;
  answer: string;
}

interface CityPageTemplateProps {
  cityName: string;
  district: string;
  urlSlug: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  localContext: string;
  faqs: FAQ[];
}

export const CityPageTemplate: React.FC<CityPageTemplateProps> = ({
  cityName,
  district,
  urlSlug,
  seoTitle,
  metaDescription,
  primaryKeyword,
  localContext,
  faqs
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupCity: cityName,
    pickupLocation: '',
    destination: '',
    service: 'Omni Ambulance Service',
    date: '',
    time: '',
    requirements: ''
  });

  useEffect(() => {
    document.title = seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', metaDescription);
    }
    window.scrollTo(0, 0);
  }, [seoTitle, metaDescription]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappText = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name)}%0APhone: ${encodeURIComponent(formData.phone)}%0AService Required: ${encodeURIComponent(formData.service)}%0APickup City: ${encodeURIComponent(formData.pickupCity)}%0APickup Location: ${encodeURIComponent(formData.pickupLocation)}%0ADestination: ${encodeURIComponent(formData.destination)}%0APreferred Date: ${encodeURIComponent(formData.date || 'Immediate')}%0APreferred Time: ${encodeURIComponent(formData.time || 'Anytime')}%0ARequirements: ${encodeURIComponent(formData.requirements)}%0A%0A(Enquiry for ${cityName} - Subject to availability confirmation)`;
    window.open(`https://wa.me/916304935877?text=${whatsappText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": primaryKeyword,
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
          "areaServed": cityName,
          "description": metaDescription
        })}
      </script>

      {/* SECTION 1: HERO */}
      <section className="bg-gradient-to-r from-[#142B49] via-[#1a385d] to-[#142B49] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt={primaryKeyword}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/95 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="bg-[#D92332] text-white px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider inline-block shadow">
                {district} • 24/7 Booking Assistance
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                {primaryKeyword} – <span className="text-[#D92332]">24/7 Booking Assistance</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Looking for reliable ambulance transportation or freezer box services in {cityName}? Venkat Ambulance Service provides booking assistance for patients and families across {cityName} and surrounding areas. Contact our team to discuss your pickup location, destination, and vehicle availability.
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
                  href={`https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20want%20to%20enquire%20about%20ambulance%20booking%20in%20${encodeURIComponent(cityName)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="#city-enquiry-form"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#142B49] hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition"
                >
                  <FileText className="w-5 h-5 text-[#D92332]" />
                  <span>Enquire Now</span>
                </a>
              </div>

              <div className="pt-4 text-xs text-gray-300 italic">
                * Note: Bookings and service arrangements are subject to vehicle and route availability confirmation.
              </div>
            </div>

            {/* Hero Quick Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80"
                    alt={`Ambulance in ${cityName}`}
                    className="w-full h-56 object-cover"
                  />
                </div>
                <h3 className="font-black text-lg text-[#142B49] mb-2">{cityName} Dispatch Helpline</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Available 24/7 for patient shifting and freezer box service enquiries in {cityName} & AP.
                </p>
                <a
                  href="tel:+916304935877"
                  className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                >
                  <Phone className="w-5 h-5" /> 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
              Reliable Support in {cityName}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
              Ambulance Booking and Enquiries in {cityName}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Venkat Ambulance Service assists patients, hospitals, and grieving families in {cityName} by coordinating responsive ambulance transportation and freezer box services. Although our headquarters are located in Nellore, we routinely accept service enquiries from {cityName} and surrounding localities across Andhra Pradesh.
            </p>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Whether you need to transfer a patient from home to a hospital in {cityName}, arrange an intercity journey, or enquire about mortuary freezer box transportation, our team is available around the clock to help coordinate your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: AMBULANCE SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Services in {cityName}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Available Ambulance & Freezer Box Services
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our confirmed service categories available for booking enquiries in {cityName}:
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
                    {service.shortDesc} Available for enquiries and booking coordination in {cityName}.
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

      {/* SECTION 4: CITY-SPECIFIC LOCATION INFORMATION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Local Context
              </span>
              <h2 className="text-3xl font-black text-[#142B49]">
                Coordinating Transport for {cityName} ({district})
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                {localContext}
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                When you contact Venkat Ambulance Service for {cityName}, please share your precise pickup locality, destination hospital or address, and preferred timing so our dispatch team can verify vehicle availability promptly.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="bg-[#142B49] text-white p-8 rounded-3xl shadow-xl space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#D92332] flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{cityName} Service Hub</h4>
                    <p className="text-xs text-gray-300">{district}</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm text-gray-200 pt-2 border-t border-gray-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16834A]" />
                    <span>24/7 Telephone & WhatsApp Enquiries</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16834A]" />
                    <span>Omni, Eeco, Force Tempo & Freezer Box Options</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16834A]" />
                    <span>Connected with Nellore Headquarters</span>
                  </div>
                </div>
                <a
                  href="tel:+916304935877"
                  className="w-full flex items-center justify-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold py-3.5 px-6 rounded-xl transition shadow"
                >
                  <Phone className="w-4 h-4" /> Call 6304935877
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CONTACT VENKAT AMBULANCE SERVICE? */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Verified Commitments
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Why Contact Venkat Ambulance Service in {cityName}?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Direct Booking Assistance', desc: 'Speak directly with our team for honest guidance and support.' },
              { title: 'Multiple Contact Options', desc: 'Connect easily via phone call, WhatsApp, or our online enquiry form.' },
              { title: 'Available Ambulance Types', desc: 'Enquire about Omni, Eeco, Force Tempo, and Freezer Box options.' },
              { title: 'Andhra Pradesh Coverage', desc: 'Accepting service enquiries connecting {cityName} across AP.' },
              { title: 'Clear Confirmation', desc: 'Transparent confirmation of vehicle availability before proceeding.' },
              { title: '24/7 Helpline', desc: 'Operational around the clock for urgent enquiries in {cityName}.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#142B49] text-white flex items-center justify-center font-bold mb-4">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW TO BOOK */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Booking Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Book an Ambulance in {cityName}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { step: '01', title: 'Call or WhatsApp', desc: 'Contact Venkat Ambulance Service at 6304935877.' },
              { step: '02', title: 'Share Pickup & Destination', desc: `Provide your exact pickup location in ${cityName} and drop destination.` },
              { step: '03', title: 'Select Service & Date', desc: 'Choose the required vehicle type and travel schedule.' },
              { step: '04', title: 'Confirm & Proceed', desc: 'Confirm vehicle availability and charges before booking.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-[#D92332] uppercase tracking-wider block mb-2">Step {item.step}</span>
                  <h3 className="text-base font-bold text-[#142B49] mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
      <FAQSection 
        faqs={faqs} 
        title={`Frequently Asked Questions About Ambulance Service in ${cityName}`} 
        subtitle={`Original and honest answers regarding ambulance and freezer box service enquiries in ${cityName}.`} 
      />

      {/* SECTION 8: ENQUIRY FORM */}
      <section id="city-enquiry-form" className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-200 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-[#D92332] font-bold text-xs uppercase tracking-wider block mb-1">
                Website Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
                Enquire About Ambulance Service in {cityName}
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill out the form below and submit your enquiry to connect instantly over WhatsApp.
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
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  >
                    {servicesData.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Other Enquiry">Other Enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Pickup Location ({cityName}) *</label>
                  <input
                    type="text"
                    name="pickupLocation"
                    required
                    value={formData.pickupLocation}
                    onChange={handleFormChange}
                    placeholder={`Area / Hospital in ${cityName}`}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Travel Date</label>
                    <input
                      type="text"
                      name="date"
                      value={formData.date}
                      onChange={handleFormChange}
                      placeholder="Immediate / Today"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-2">Travel Time</label>
                    <input
                      type="text"
                      name="time"
                      value={formData.time}
                      onChange={handleFormChange}
                      placeholder="Anytime / Specific"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
                    />
                  </div>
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
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D92332]"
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

      {/* SECTION 9: RELATED SERVICES & OTHER CITIES */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div>
            <h2 className="text-2xl font-black text-[#142B49] mb-4">Explore Our Ambulance Services</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {servicesData.map(s => (
                <Link key={s.id} to={`/${s.slug}/`} className="bg-gray-100 hover:bg-gray-200 text-[#142B49] font-bold px-4 py-2 rounded-xl text-xs transition">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#142B49] mb-4">Other Andhra Pradesh Service Locations</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: 'Tirupati', slug: 'ambulance-service-in-tirupati' },
                { name: 'Vijayawada', slug: 'ambulance-service-in-vijayawada' },
                { name: 'Guntur', slug: 'ambulance-service-in-guntur' },
                { name: 'Visakhapatnam', slug: 'ambulance-service-in-visakhapatnam' },
                { name: 'Kurnool', slug: 'ambulance-service-in-kurnool' },
                { name: 'Kadapa', slug: 'ambulance-service-in-kadapa' },
                { name: 'Ongole', slug: 'ambulance-service-in-ongole' },
                { name: 'Chittoor', slug: 'ambulance-service-in-chittoor' },
                { name: 'Rajahmundry', slug: 'ambulance-service-in-rajahmundry' }
              ].filter(c => c.slug !== urlSlug).map((c, idx) => (
                <Link key={idx} to={`/${c.slug}/`} className="bg-[#142B49]/5 hover:bg-[#142B49]/10 text-[#142B49] font-bold px-4 py-2 rounded-xl text-xs transition">
                  {c.name} Ambulance
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <CTASection 
        title={`Need Ambulance Booking Assistance in ${cityName}?`} 
        description={`Contact Venkat Ambulance Service to enquire about available ambulance options and booking arrangements in ${cityName} and across Andhra Pradesh.`} 
      />
    </div>
  );
};
