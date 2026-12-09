import React from 'react';
import { CityPageTemplate } from './CityPageTemplate';

export const Guntur: React.FC = () => {
  return (
    <CityPageTemplate
      cityName="Guntur"
      district="Guntur District"
      urlSlug="ambulance-service-in-guntur"
      seoTitle="Ambulance Service in Guntur | Venkat Ambulance Service"
      metaDescription="Looking for ambulance service in Guntur? Contact Venkat Ambulance Service for 24/7 booking assistance, patient transport, and freezer box services. Call 6304935877."
      primaryKeyword="Ambulance Service in Guntur"
      localContext="Guntur is renowned for its advanced medical facilities, including Guntur General Hospital (GGH), NRI General Hospital, and various multi-specialty clinics. Venkat Ambulance Service assists patients and families in Guntur by coordinating prompt ambulance transportation, patient shifting, and mortuary freezer box services. Our 24/7 helpline is ready to assist with your transportation requirements."
      faqs={[
        {
          question: "How can I contact an ambulance service in Guntur?",
          answer: "Call Venkat Ambulance Service at 6304935877 for round-the-clock booking coordination in Guntur."
        },
        {
          question: "Can I arrange a freezer box in Guntur for deceased transport?",
          answer: "Yes, we coordinate freezer box rentals and mortuary transport services from Guntur to any location."
        },
        {
          question: "Do you provide emergency patient shifting from Guntur?",
          answer: "We coordinate patient transportation and hospital transfers based on vehicle and driver availability."
        },
        {
          question: "What types of vehicles can be requested in Guntur?",
          answer: "You can enquire about Omni, Eeco, Force Tempo, and Freezer Box ambulances."
        },
        {
          question: "Is advance booking required for ambulance service in Guntur?",
          answer: "Immediate dispatch is coordinated when available, and advance bookings are also welcomed."
        }
      ]}
    />
  );
};
