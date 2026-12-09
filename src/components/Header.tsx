import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, ChevronDown, Ambulance, ShieldAlert } from 'lucide-react';
import { servicesData } from '../data/services';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-[#142B49] text-white shadow-md">
      {/* Top emergency announcement bar */}
      <div className="bg-[#D92332] text-white text-xs sm:text-sm py-1.5 px-4 font-medium flex justify-between items-center">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <ShieldAlert className="w-4 h-4 animate-pulse" />
          <span>24/7 Emergency Ambulance & Freezer Box Service in Nellore & Andhra Pradesh</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <a 
            href="tel:+916304935877" 
            className="flex items-center gap-1.5 bg-white text-[#D92332] px-3 py-0.5 rounded-full font-bold hover:bg-gray-100 transition"
          >
            <Phone className="w-3.5 h-3.5" /> 6304935877
          </a>
        </div>
      </div>

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-[#D92332] flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition">
              <Ambulance className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight block leading-none">
                VENKAT <span className="text-[#D92332]">AMBULANCE</span>
              </span>
              <span className="text-xs text-gray-300 font-medium tracking-wider uppercase">
                Nellore • 24/7 Service
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link to="/" className="text-sm font-semibold hover:text-[#D92332] transition">
              Home
            </Link>
            <Link to="/about-us/" className="text-sm font-semibold hover:text-[#D92332] transition">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <Link 
                to="/ambulance-services/" 
                className="flex items-center gap-1 text-sm font-semibold hover:text-[#D92332] transition"
              >
                Ambulance Services <ChevronDown className="w-4 h-4" />
              </Link>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white text-[#182230] rounded-xl shadow-xl py-2 border border-gray-100 z-50">
                  <Link 
                    to="/ambulance-services/"
                    className="block px-4 py-2.5 text-sm font-bold text-[#142B49] hover:bg-gray-50 border-b border-gray-100"
                  >
                    All Ambulance Services
                  </Link>
                  {servicesData.map((service) => (
                    <Link
                      key={service.id}
                      to={`/${service.slug}/`}
                      className="block px-4 py-2 text-sm hover:bg-red-50 hover:text-[#D92332] transition"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/freezer-box-services-nellore/" className="text-sm font-semibold hover:text-[#D92332] transition">
              Freezer Box
            </Link>

            <Link to="/ambulance-service-andhra-pradesh/" className="text-sm font-semibold hover:text-[#D92332] transition">
              AP Coverage
            </Link>

            <Link to="/contact-us/" className="text-sm font-semibold hover:text-[#D92332] transition">
              Contact Us
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20booking%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#16834A] hover:bg-[#126b3b] text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-md transition"
            >
              <MessageSquare className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="tel:+916304935877"
              className="flex items-center gap-2 bg-[#D92332] hover:bg-[#b51c28] text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-md transition animate-pulse"
            >
              <Phone className="w-4 h-4" /> 6304935877
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:+916304935877"
              className="bg-[#D92332] text-white p-2.5 rounded-xl flex items-center justify-center shadow"
              aria-label="Call Ambulance"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#142B49] border-t border-gray-700 px-4 pt-4 pb-8 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold border-b border-gray-800"
          >
            Home
          </Link>
          <Link
            to="/about-us/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold border-b border-gray-800"
          >
            About Us
          </Link>
          <Link
            to="/ambulance-services/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold border-b border-gray-800 text-[#D92332]"
          >
            All Ambulance Services
          </Link>
          <div className="pl-4 space-y-2 border-b border-gray-800 pb-2">
            {servicesData.map((service) => (
              <Link
                key={service.id}
                to={`/${service.slug}/`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm text-gray-300 hover:text-white"
              >
                • {service.title}
              </Link>
            ))}
          </div>
          <Link
            to="/freezer-box-services-nellore/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold border-b border-gray-800"
          >
            Freezer Box Services
          </Link>
          <Link
            to="/ambulance-service-andhra-pradesh/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold border-b border-gray-800"
          >
            Andhra Pradesh Coverage
          </Link>
          <Link
            to="/contact-us/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold"
          >
            Contact Us
          </Link>
          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/916304935877?text=Hello%20Venkat%20Ambulance%20Service,%20I%20need%20booking%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#16834A] text-white py-3 rounded-xl font-bold"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp Booking
            </a>
            <a
              href="tel:+916304935877"
              className="flex items-center justify-center gap-2 bg-[#D92332] text-white py-3 rounded-xl font-bold"
            >
              <Phone className="w-5 h-5" /> Call 6304935877
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
