import React from 'react';
import { CityPageTemplate } from './CityPageTemplate';

export const Tirupati: React.FC = () => {
  return (
    <CityPageTemplate
      cityName="Tirupati"
      district="Tirupati District"
      urlSlug="ambulance-service-in-tirupati"
      seoTitle="Ambulance Service in Tirupati | Venkat Ambulance Service"
      metaDescription="Looking for ambulance service in Tirupati? Contact Venkat Ambulance Service for 24/7 booking assistance, patient transport, and freezer box services. Call 6304935877."
      primaryKeyword="Ambulance Service in Tirupati"
      localContext="Tirupati is a major spiritual and healthcare hub in Andhra Pradesh, home to Sri Venkateswara Institute of Medical Sciences (SVIMS), BIRRD Trust, Ruia Hospital, and numerous multi-specialty healthcare facilities. Venkat Ambulance Service coordinates emergency patient transport and freezer box services connecting Tirupati hospitals, residential localities, and neighboring districts. Whether you require local hospital transfer or long-distance patient shifting, our team provides 24/7 booking assistance."
      faqs={[
        {
          question: "How can I book an ambulance in Tirupati with Venkat Ambulance Service?",
          answer: "You can book or enquire by calling our 24/7 helpline at 6304935877 or by sending a direct message via WhatsApp or our website enquiry form."
        },
        {
          question: "What types of ambulances are available for booking in Tirupati?",
          answer: "We coordinate enquiries for Omni Ambulance, Eeco Ambulance, Force Tempo Ambulance, and Mortuary Freezer Box services."
        },
        {
          question: "Does Venkat Ambulance Service operate 24 hours in Tirupati?",
          answer: "Yes, our booking assistance helpline is active 24/7 to coordinate emergency and non-emergency transport enquiries in Tirupati."
        },
        {
          question: "Can freezer box services be arranged for transporting a deceased loved one from Tirupati?",
          answer: "Yes, we coordinate freezer box rentals and mortuary transport services from Tirupati to any location across Andhra Pradesh."
        },
        {
          question: "Are your ambulance charges fixed or distance-based?",
          answer: "Charges depend on the pickup point in Tirupati, destination hospital, vehicle type, and distance. Contact us directly for a transparent quote."
        }
      ]}
    />
  );
};
