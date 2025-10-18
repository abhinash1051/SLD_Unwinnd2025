import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Internships from './pages/Internships.jsx'
import Collaborations from './pages/Collaborations.jsx'
import Contact from './pages/Contact.jsx'
import Brands from './pages/Brands.jsx'
import Sponsorship from './pages/Sponsorship.jsx'
import FoodStalls from './pages/FoodStalls.jsx'
import BrandingPromotion from './pages/BrandingPromotion.jsx'
import GoogleServices from './pages/GoogleServices.jsx'
import ArtistProduction from './pages/ArtistProduction.jsx'
import TechEvents from './pages/TechEvents.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/collaborations" element={<Collaborations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/foodstalls" element={<FoodStalls />} />
          <Route path="/brandingpromotion" element={<BrandingPromotion />} />
          <Route path="/googleservices" element={<GoogleServices />} />
          <Route path="/artistproduction" element={<ArtistProduction />} />
          <Route path="/techevents" element={<TechEvents />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App