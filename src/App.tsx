import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBookingBar } from './components/MobileBookingBar';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { AmbulanceServices } from './pages/AmbulanceServices';
import { Contact } from './pages/Contact';
import { OmniAmbulance } from './pages/OmniAmbulance';
import { EecoAmbulance } from './pages/EecoAmbulance';
import { ForceTempoAmbulance } from './pages/ForceTempoAmbulance';
import { FreezerBoxAmbulance } from './pages/FreezerBoxAmbulance';
import { FreezerBoxServices } from './pages/FreezerBoxServices';
import { AmbulanceAndhraPradesh } from './pages/AmbulanceAndhraPradesh';
import { AdminEnquiries } from './pages/AdminEnquiries';

import { Tirupati } from './pages/cities/Tirupati';
import { Vijayawada } from './pages/cities/Vijayawada';
import { Guntur } from './pages/cities/Guntur';
import { Visakhapatnam } from './pages/cities/Visakhapatnam';
import { Kurnool } from './pages/cities/Kurnool';
import { Kadapa } from './pages/cities/Kadapa';
import { Ongole } from './pages/cities/Ongole';
import { Chittoor } from './pages/cities/Chittoor';
import { Rajahmundry } from './pages/cities/Rajahmundry';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us/" element={<AboutUs />} />
            <Route path="/ambulance-services/" element={<AmbulanceServices />} />
            <Route path="/contact-us/" element={<Contact />} />
            
            {/* Dedicated Service Landing Pages */}
            <Route path="/omni-ambulance-service-nellore/" element={<OmniAmbulance />} />
            <Route path="/eeco-ambulance-service-nellore/" element={<EecoAmbulance />} />
            <Route path="/force-tempo-ambulance-service-nellore/" element={<ForceTempoAmbulance />} />
            <Route path="/freezer-box-ambulance-service-nellore/" element={<FreezerBoxAmbulance />} />
            <Route path="/freezer-box-services-nellore/" element={<FreezerBoxServices />} />

            {/* Statewide & City Landing Pages */}
            <Route path="/ambulance-service-andhra-pradesh/" element={<AmbulanceAndhraPradesh />} />
            
            <Route path="/ambulance-service-in-tirupati/" element={<Tirupati />} />
            <Route path="/ambulance-service-in-vijayawada/" element={<Vijayawada />} />
            <Route path="/ambulance-service-in-guntur/" element={<Guntur />} />
            <Route path="/ambulance-service-in-visakhapatnam/" element={<Visakhapatnam />} />
            <Route path="/ambulance-service-in-kurnool/" element={<Kurnool />} />
            <Route path="/ambulance-service-in-kadapa/" element={<Kadapa />} />
            <Route path="/ambulance-service-in-ongole/" element={<Ongole />} />
            <Route path="/ambulance-service-in-chittoor/" element={<Chittoor />} />
            <Route path="/ambulance-service-in-rajahmundry/" element={<Rajahmundry />} />

            {/* Admin Enquiries Dashboard */}
            <Route path="/admin/enquiries" element={<AdminEnquiries />} />
          </Routes>
        </main>
        <Footer />
        <MobileBookingBar />
      </div>
    </Router>
  );
}
