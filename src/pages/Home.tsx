import React, { useEffect } from 'react';
import { Phone, MessageSquare, ShieldCheck, Clock, MapPin, CheckCircle2, Ambulance, ArrowRight, HeartPulse, Sparkles } from 'lucide-react';
import { servicesData } from '../data/services';
import { generalFaqs } from '../data/faqs';
import { ServiceCard } from '../components/ServiceCard';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQSection } from '../components/FAQSection';
import { CTASection } from '../components/CTASection';

export const Home: React.FC = () => {
  useEffect(() => {
    document.title = "Venkat Ambulance Service Nellore | 24/7 Ambulance & Freezer Box";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Looking for ambulance service in Nellore? Venkat Ambulance Service offers 24/7 Omni, Eeco, Force Tempo Ambulance and Freezer Box Services across Andhra Pradesh. Call 6304935877.');
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230]">
      {/* SECTION 1 – HERO */}
      <section className="relative bg-[#142B49] text-white overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=1920&q=80"
            alt="Ambulance Service in Nellore"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B49] via-[#142B49]/90 to-transparent z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#D92332] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg">
                <Clock className="w-4 h-4 animate-spin" /> 24/7 Emergency Dispatch Available
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                24/7 Ambulance & Freezer Box Services in <span className="text-[#D92332]">Nellore</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
                Venkat Ambulance Service provides 24/7 ambulance transportation and freezer box services in Nellore and across Andhra Pradesh. Choose from Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance and Freezer Box Services. Contact our team for service availability and booking assistance.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="tel:+916304935877"
                  className="inline-flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105 animate-pulse"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call 6304935877</span>
                </a>
                <a
                  href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20booking%20assistance."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/20 text-[#D92332] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">24/7</span>
                    <span className="text-xs text-gray-300">Available</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                    <Ambulance className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">Multiple</span>
                    <span className="text-xs text-gray-300">Vehicles</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 text-[#16834A] flex items-center justify-center font-bold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block font-black text-white text-base">Nellore</span>
                    <span className="text-xs text-gray-300">& AP Coverage</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Quick Enquiry Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-[#182230] shadow-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-[#D92332] flex items-center justify-center font-bold">
                    <HeartPulse className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-[#142B49]">Emergency Booking</h3>
                    <p className="text-xs text-gray-500">Instant response & direct dispatch</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-6">
                  Call our emergency helpline now or submit your requirements for immediate transport coordination.
                </p>
                <div className="space-y-4">
                  <a
                    href="tel:+916304935877"
                    className="w-full flex items-center justify-center gap-3 bg-[#D92332] hover:bg-[#b51c28] text-white font-black py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <Phone className="w-5 h-5" /> Call 6304935877
                  </a>
                  <a
                    href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20urgent%20ambulance%20booking."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition text-base"
                  >
                    <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
                  </a>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
                  Reliable patient shifting & freezer box services in Nellore.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – INTRODUCTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Trusted Local Provider
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] leading-tight">
                Trusted Ambulance Services in Nellore
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venkat Ambulance Service provides ambulance transportation and freezer box services for customers in Nellore and throughout Andhra Pradesh. We offer multiple ambulance vehicle options, including Omni, Eeco and Force Tempo Ambulance Services, along with dedicated freezer box services.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Customers can contact our team at any time to enquire about vehicle availability, transportation requirements and booking assistance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#142B49] text-sm">24/7 Availability</h4>
                    <p className="text-xs text-gray-600">Round-the-clock emergency support</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <CheckCircle2 className="w-5 h-5 text-[#16834A] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#142B49] text-sm">Multiple Options</h4>
                    <p className="text-xs text-gray-600">Omni, Eeco & Force Tempo</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80"
                  alt="Ambulance vehicle exterior"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#142B49] text-white p-6 rounded-3xl shadow-xl max-w-xs hidden sm:block border border-gray-700">
                <div className="text-2xl font-black text-[#D92332] mb-1">6304935877</div>
                <p className="text-xs text-gray-300">Call anytime for immediate booking & transit assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – OUR AMBULANCE SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Our Fleet & Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Our Ambulance Services
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Explore our range of professional ambulance and freezer box transportation services designed for safe and dignified patient or mortuary transit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 – WHY CHOOSE US */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Why Venkat Ambulance
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              Why Choose Venkat Ambulance Service in Nellore?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We are committed to providing responsive, respectful, and reliable transportation assistance whenever you need it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-[#D92332] text-white flex items-center justify-center font-bold mb-6 shadow-lg">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-3">24/7 Availability</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Available round-the-clock every day of the year for immediate emergency response and booking coordination.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-[#142B49] text-white flex items-center justify-center font-bold mb-6 shadow-lg">
                <Ambulance className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-3">Multiple Vehicle Options</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Choose from Omni, Eeco, and Force Tempo ambulances tailored to your specific patient transportation needs.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-[#16834A] text-white flex items-center justify-center font-bold mb-6 shadow-lg">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-3">Freezer Box Services</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Dedicated dead body freezer box ambulance transport and standalone rental services handled with utmost respect.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold mb-6 shadow-lg">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-3">Statewide AP Coverage</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Serving Nellore and coordinating safe outstation patient shifting across all major districts of Andhra Pradesh.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center font-bold mb-6 shadow-lg">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-3">Convenient Enquiries</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Easy booking through direct phone calls, instant WhatsApp messaging, and our online enquiry form.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold mb-6 shadow-lg">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#142B49] mb-3">Direct Assistance</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Transparent communication regarding vehicle availability, pickup coordination, and straightforward guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – SERVICE COVERAGE */}
      <section className="py-16 sm:py-24 bg-[#142B49] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Service Coverage Area
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Ambulance Services Across Nellore and Andhra Pradesh
              </h2>
              <p className="text-base text-gray-300 leading-relaxed">
                Based in Nellore, Venkat Ambulance Service provides prompt emergency ambulance transportation and freezer box services locally across all Nellore neighborhoods as well as statewide across Andhra Pradesh.
              </p>
              <p className="text-base text-gray-300 leading-relaxed">
                Whether you need patient shifting from home to hospital in Nellore or outstation mortuary transit to neighboring cities, our team coordinates prompt and reliable service.
              </p>
              <div className="pt-2">
                <a
                  href="/ambulance-service-andhra-pradesh/"
                  className="inline-flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3.5 rounded-xl transition shadow-lg"
                >
                  <span>Explore Statewide Coverage</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white/10 border border-white/20 p-8 rounded-3xl backdrop-blur-md">
              <h3 className="text-2xl font-bold mb-6 text-white">Service Locations</h3>
              <div className="grid grid-cols-2 gap-4">
                {['Nellore (HQ)', 'Tirupati', 'Ongole', 'Guntur', 'Vijayawada', 'Kadapa', 'Chittoor', 'All AP Districts'].map((city, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <MapPin className="w-4 h-4 text-[#D92332] flex-shrink-0" />
                    <span className="text-sm font-semibold text-gray-200">{city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 – BOOKING PROCESS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
              Simple 5-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B49] mb-4">
              How to Book an Ambulance
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We've made booking quick and straightforward so you can arrange transportation without delay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { step: '01', title: 'Call 6304935877', desc: 'Call our 24/7 hotline for immediate assistance.' },
              { step: '02', title: 'Share Requirements', desc: 'Explain your patient or freezer box transport needs.' },
              { step: '03', title: 'Provide Locations', desc: 'Share pickup address and destination hospital.' },
              { step: '04', title: 'Confirm & Dispatch', desc: 'Confirm vehicle availability and service charges.' },
              { step: '05', title: 'Arrange Transit', desc: 'Our vehicle arrives promptly for secure transfer.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between relative">
                <div>
                  <span className="text-4xl font-black text-[#D92332]/30 block mb-3">{item.step}</span>
                  <h3 className="text-lg font-bold text-[#142B49] mb-2">{item.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – FREEZER BOX SERVICES */}
      <section className="py-16 sm:py-24 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block">
                Mortuary Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B49]">
                Freezer Box Services in Nellore
              </h2>
              <p className="text-base text-gray-600 leading-relaxed">
                Venkat Ambulance Service provides respectful and dignified freezer box ambulance transportation and standalone dead body freezer box rental services in Nellore.
              </p>
              <p className="text-base text-gray-600 leading-relaxed">
                Whether you need a freezer box ambulance for transporting mortal remains across districts or a portable freezer box set up at your residence, our team offers compassionate 24/7 assistance.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="/freezer-box-ambulance-service-nellore/"
                  className="bg-[#142B49] hover:bg-[#1a385d] text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow"
                >
                  Freezer Box Ambulance
                </a>
                <a
                  href="/freezer-box-services-nellore/"
                  className="bg-[#D92332] hover:bg-[#b51c28] text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow"
                >
                  Standalone Freezer Box
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80"
                alt="Freezer box services"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 – ENQUIRY FORM */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      {/* SECTION 9 – FAQ */}
      <FAQSection faqs={generalFaqs} />

      {/* SECTION 10 – FINAL CTA */}
      <CTASection />
    </div>
  );
};
