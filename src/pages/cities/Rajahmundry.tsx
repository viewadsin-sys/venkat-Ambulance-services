import React from 'react';
import { CityPageTemplate } from './CityPageTemplate';

export const Rajahmundry: React.FC = () => {
  return (
    <CityPageTemplate
      cityName="Rajahmundry"
      district="East Godavari District"
      urlSlug="ambulance-service-in-rajahmundry"
      seoTitle="Ambulance Service in Rajahmundry | Venkat Ambulance Service"
      metaDescription="Looking for ambulance service in Rajahmundry? Contact Venkat Ambulance Service for 24/7 booking assistance, patient transport, and freezer box services. Call 6304935877."
      primaryKeyword="Ambulance Service in Rajahmundry"
      localContext="Rajahmundry (Rajamahendravaram) is a major cultural and medical center along the Godavari River, featuring prominent hospitals and healthcare providers. Venkat Ambulance Service assists families in Rajahmundry by coordinating responsive ambulance transportation and mortuary freezer box rental services 24/7."
      faqs={[
        {
          question: "How to book an ambulance in Rajahmundry?",
          answer: "Call Venkat Ambulance Service at 6304935877 for booking coordination in Rajahmundry."
        },
        {
          question: "Do you provide freezer box services in Rajahmundry?",
          answer: "Yes, we coordinate freezer box rentals for respectful conveyance from Rajahmundry to any location."
        },
        {
          question: "Can you coordinate patient transfers from Rajahmundry to Kakinada, Visakhapatnam, or Vijayawada?",
          answer: "Yes, we coordinate intercity patient transfers connecting Rajahmundry across Andhra Pradesh."
        },
        {
          question: "What vehicle options are available in Rajahmundry?",
          answer: "You can enquire about Omni, Eeco, Force Tempo, and Freezer Box ambulances."
        },
        {
          question: "Are helplines active 24/7 in Rajahmundry?",
          answer: "Yes, our booking assistance operates around the clock."
        }
      ]}
    />
  );
};
