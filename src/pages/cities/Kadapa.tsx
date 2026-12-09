import React from 'react';
import { CityPageTemplate } from './CityPageTemplate';

export const Kadapa: React.FC = () => {
  return (
    <CityPageTemplate
      cityName="Kadapa"
      district="YSR Kadapa District"
      urlSlug="ambulance-service-in-kadapa"
      seoTitle="Ambulance Service in Kadapa | Venkat Ambulance Service"
      metaDescription="Looking for ambulance service in Kadapa? Contact Venkat Ambulance Service for 24/7 booking assistance, patient transport, and freezer box services. Call 6304935877."
      primaryKeyword="Ambulance Service in Kadapa"
      localContext="Kadapa (YSR District) is an important healthcare center in Rayalaseema, home to RIMS (Rajiv Gandhi Institute of Medical Sciences) and numerous private hospitals. Venkat Ambulance Service coordinates emergency patient transport, routine hospital shifting, and freezer box services for families across Kadapa and surrounding areas."
      faqs={[
        {
          question: "How do I book an ambulance in Kadapa?",
          answer: "Call our 24/7 helpline at 6304935877 to enquire about ambulance availability in Kadapa."
        },
        {
          question: "Are freezer box services available in Kadapa?",
          answer: "Yes, we coordinate mortuary freezer box services for respectful transportation from Kadapa."
        },
        {
          question: "Can you assist with intercity patient transfers from Kadapa?",
          answer: "Yes, we coordinate transfers connecting Kadapa with Tirupati, Nellore, Kurnool, and Bangalore."
        },
        {
          question: "What vehicle models can I book in Kadapa?",
          answer: "You can enquire about Omni, Eeco, Force Tempo, and Freezer Box ambulances."
        },
        {
          question: "Is your service available 24/7 in Kadapa?",
          answer: "Yes, our booking assistance is active around the clock."
        }
      ]}
    />
  );
};
