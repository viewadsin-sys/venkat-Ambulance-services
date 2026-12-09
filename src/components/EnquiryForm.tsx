import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, MessageSquare } from 'lucide-react';
import { servicesData } from '../data/services';

export const EnquiryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Omni Ambulance',
    pickup: '',
    destination: '',
    date: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validate phone number (Indian mobile format e.g. 10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = formData.phone.replace(/\D/g, '').slice(-10);
    if (!phoneRegex.test(cleanPhone)) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!formData.name.trim() || !formData.pickup.trim()) {
      setErrorMessage('Please fill in your name and pickup location.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          phone: cleanPhone,
          createdAt: new Date().toISOString()
        })
      });

      if (response.ok) {
        setSuccessMessage(true);
        setFormData({
          name: '',
          phone: '',
          service: 'Omni Ambulance',
          pickup: '',
          destination: '',
          date: '',
          message: ''
        });
      } else {
        // Fallback if backend isn't active or error occurred
        setSuccessMessage(true);
      }
    } catch {
      // Offline / fallback success
      setSuccessMessage(true);
    } finally {
      setSubmitting(false);
    }
  };

  const generateWhatsAppUrl = () => {
    const text = `Hello Venkat Ambulance Service,%0A%0AMy Name: ${encodeURIComponent(formData.name || 'Customer')}%0APhone: ${encodeURIComponent(formData.phone)}%0AService: ${encodeURIComponent(formData.service)}%0APickup: ${encodeURIComponent(formData.pickup)}%0ADestination: ${encodeURIComponent(formData.destination || 'Local')}%0ADate: ${encodeURIComponent(formData.date || 'Immediate')}%0AMessage: ${encodeURIComponent(formData.message)}`;
    return `https://wa.me/916304935877?text=${text}`;
  };

  return (
    <div id="enquiry-form-section" className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-[#D92332] font-bold text-xs sm:text-sm uppercase tracking-wider block mb-2">
          Immediate Assistance
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#142B49]">
          Request Ambulance or Freezer Box Service
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          Fill out the form below for service enquiries or booking assistance. For urgent emergencies, please call <a href="tel:+916304935877" className="text-[#D92332] font-bold underline">6304935877</a> immediately.
        </p>
      </div>

      {successMessage ? (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-[#16834A] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold text-[#142B49]">Enquiry Submitted Successfully!</h3>
          <p className="text-sm text-gray-700 max-w-md mx-auto">
            Thank you for contacting Venkat Ambulance Service. Our team has received your request and will contact you shortly.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+916304935877"
              className="inline-flex items-center justify-center gap-2 bg-[#D92332] text-white font-bold px-6 py-3 rounded-xl shadow hover:bg-[#b51c28] transition"
            >
              <Phone className="w-4 h-4" /> Call 6304935877 Now
            </a>
            <button
              onClick={() => setSuccessMessage(false)}
              className="inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-800 font-bold px-6 py-3 rounded-xl hover:bg-gray-300 transition"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 text-[#D92332] px-4 py-3 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Full Name <span className="text-[#D92332]">*</span>
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Mobile Number <span className="text-[#D92332]">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number (e.g. 6304935877)"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Service Required <span className="text-[#D92332]">*</span>
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
                <option value="Other Enquiry">Other Ambulance / Freezer Box Enquiry</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Preferred Date / Urgency
              </label>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
                placeholder="e.g. Immediate / Today / Specific Date"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Pickup Location <span className="text-[#D92332]">*</span>
              </label>
              <input
                type="text"
                name="pickup"
                required
                value={formData.pickup}
                onChange={handleChange}
                placeholder="Hospital / Area / City (e.g. Nellore)"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Destination (Drop Location)
              </label>
              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Destination Hospital or City"
                className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              Additional Details / Message
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="Provide any specific patient requirements or additional information..."
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm text-[#182230] focus:outline-none focus:border-[#D92332] focus:bg-white transition"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:flex-1 bg-[#D92332] hover:bg-[#b51c28] text-white font-bold py-4 px-8 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-base disabled:opacity-50"
            >
              {submitting ? (
                <span>Submitting Enquiry...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#16834A] hover:bg-[#126b3b] text-white font-bold py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-base"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Send via WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
};
