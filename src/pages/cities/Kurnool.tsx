import React from 'react';
import { CityPageTemplate } from './CityPageTemplate';

export const Kurnool: React.FC = () => {
  return (
    <CityPageTemplate
      cityName="Kurnool"
      district="Kurnool District"
      urlSlug="ambulance-service-in-kurnool"
      seoTitle="Ambulance Service in Kurnool | Venkat Ambulance Service"
      metaDescription="Looking for ambulance service in Kurnool? Contact Venkat Ambulance Service for 24/7 booking assistance, patient transport, and freezer box services. Call 6304935877."
      primaryKeyword="Ambulance Service in Kurnool"
      localContext="Kurnool is the major medical center of the Rayalaseema region in Andhra Pradesh, featuring Kurnool Government General Hospital, Viswabharathi Super Speciality Hospital, and other healthcare facilities. Venkat Ambulance Service assists patients and families in Kurnool by coordinating reliable ambulance booking and mortuary freezer box services 24/7."
      faqs={[
        {
          question: "How can I book an ambulance in Kurnool?",
          answer: "Call Venkat Ambulance Service at 6304935877 for booking assistance in Kurnool."
        },
        {
          question: "Do you provide freezer box rental in Kurnool?",
          answer: "Yes, we coordinate freezer box services for respectful dead body preservation and transportation from Kurnool."
        },
        {
          question: "Can you coordinate patient transfers from Kurnool to other districts?",
          answer: "Yes, we coordinate patient shifting connecting Kurnool with Nellore, Tirupati, Hyderabad, and Vijayawada."
        },
        {
          question: "What vehicle options are available in Kurnool?",
          answer: "Enquire about Omni, Eeco, Force Tempo, and Freezer Box ambulances."
        },
        {
          question: "Is 24/7 support available in Kurnool?",
          answer: "Yes, our booking helpline operates around the clock."
        }
      ]}
    />
  );
};
