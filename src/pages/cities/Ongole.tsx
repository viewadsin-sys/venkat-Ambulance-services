import React from 'react';
import { CityPageTemplate } from './CityPageTemplate';

export const Ongole: React.FC = () => {
  return (
    <CityPageTemplate
      cityName="Ongole"
      district="Prakasam District"
      urlSlug="ambulance-service-in-ongole"
      seoTitle="Ambulance Service in Ongole | Venkat Ambulance Service"
      metaDescription="Looking for ambulance service in Ongole? Contact Venkat Ambulance Service for 24/7 booking assistance, patient transport, and freezer box services. Call 6304935877."
      primaryKeyword="Ambulance Service in Ongole"
      localContext="Ongole, the headquarters of Prakasam district, is a rapidly growing urban center with key hospitals and medical clinics. Venkat Ambulance Service assists families in Ongole by coordinating prompt patient transportation, hospital transfers, and mortuary freezer box rental services 24/7."
      faqs={[
        {
          question: "How to book an ambulance in Ongole?",
          answer: "Call Venkat Ambulance Service at 6304935877 for booking assistance in Ongole."
        },
        {
          question: "Can I rent a freezer box in Ongole?",
          answer: "Yes, we coordinate freezer box services and mortuary transport connecting Ongole across Andhra Pradesh."
        },
        {
          question: "Do you provide patient shifting from Ongole to Chennai or Vijayawada?",
          answer: "Yes, we coordinate long-distance patient transfers connecting Ongole with major medical destinations."
        },
        {
          question: "What vehicle options are available in Ongole?",
          answer: "Enquire about Omni, Eeco, Force Tempo, and Freezer Box ambulances."
        },
        {
          question: "Are helplines open 24/7 in Ongole?",
          answer: "Yes, our support team operates around the clock."
        }
      ]}
    />
  );
};
